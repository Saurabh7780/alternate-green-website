<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\AppConfig;
use App\Config\Database;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Services\ActivityLogger;
use App\Utils\Paginator;
use App\Validators\FileValidator;
use PDO;

class AdminMediaController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List media items with pagination.
     */
    public function index(Request $request): Response
    {
        $page = (int)$request->query('page', 1);
        $perPage = (int)$request->query('per_page', 24);
        $disk = $request->query('disk');

        $where = [];
        $params = [];

        if (!empty($disk)) {
            $where[] = "disk = :disk";
            $params['disk'] = $disk;
        }

        $whereClause = !empty($where) ? 'WHERE ' . implode(' AND ', $where) : '';

        $countStmt = $this->pdo->prepare("SELECT COUNT(*) FROM media {$whereClause}");
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        $paginator = new Paginator($page, $perPage, $total);

        $sql = "SELECT id, uuid, disk, path, filename, mime_type, file_size, dimensions, alt_text, caption, is_private, created_at
            FROM media
            {$whereClause}
            ORDER BY created_at DESC
            LIMIT :limit OFFSET :offset";

        $stmt = $this->pdo->prepare($sql);
        foreach ($params as $k => $v) {
            $stmt->bindValue($k, $v);
        }
        $stmt->bindValue('limit', $paginator->getPerPage(), PDO::PARAM_INT);
        $stmt->bindValue('offset', $paginator->getOffset(), PDO::PARAM_INT);
        $stmt->execute();

        return Response::jsonSuccess($stmt->fetchAll(), 200, ['pagination' => $paginator->toArray()]);
    }

    /**
     * Show single media item by ID.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM media WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $item = $stmt->fetch();

        if (!$item) {
            throw new NotFoundException("Media item with ID {$id} not found.");
        }

        return Response::jsonSuccess($item);
    }

    /**
     * Upload new media asset with signature verification, safe naming, and thumbnail generation.
     */
    public function upload(Request $request): Response
    {
        $file = $_FILES['file'] ?? $_FILES['media'] ?? null;
        if (!$file) {
            throw new ValidationException(['file' => ['No file was uploaded.']]);
        }

        // Validate MIME type, file signature/magic bytes, size, and extension
        $allowed = array_merge(FileValidator::IMAGE_ALLOWED_MIMES, FileValidator::RESUME_ALLOWED_MIMES);
        $validated = FileValidator::validate($file, $allowed, FileValidator::IMAGE_MAX_SIZE);

        $isPrivate = (bool)($request->body('is_private') ?? false);
        $disk = $isPrivate ? 'private' : 'public';
        $subDir = $isPrivate ? '/private_uploads' : '/public/media';

        $targetDir = AppConfig::storagePath() . $subDir;
        if (!is_dir($targetDir)) {
            @mkdir($targetDir, 0755, true);
        }

        $destinationPath = $targetDir . '/' . $validated['storage_name'];
        if (!@move_uploaded_file($validated['tmp_path'], $destinationPath) && !@copy($validated['tmp_path'], $destinationPath)) {
            throw new ValidationException(['file' => ['Failed to store uploaded file on the server.']]);
        }

        $uuid = bin2hex(random_bytes(16));
        $user = $request->user();

        // Dimensions and thumbnail generation if image
        $dimensions = null;
        $thumbPath = null;
        if (str_starts_with($validated['mime_type'], 'image/')) {
            $imgInfo = @getimagesize($destinationPath);
            if ($imgInfo) {
                $dimensions = $imgInfo[0] . 'x' . $imgInfo[1];
            }

            // Generate thumbnail if GD is available and not SVG
            if ($validated['mime_type'] !== 'image/svg+xml') {
                $thumbDir = $targetDir . '/thumbs';
                if (!is_dir($thumbDir)) {
                    @mkdir($thumbDir, 0755, true);
                }
                $thumbDest = $thumbDir . '/' . $validated['storage_name'];
                if ($this->generateThumbnail($destinationPath, $validated['mime_type'], $thumbDest, 320, 320)) {
                    $thumbPath = '/storage' . $subDir . '/thumbs/' . $validated['storage_name'];
                }
            }
        }

        $relativePath = '/storage' . $subDir . '/' . $validated['storage_name'];

        $stmt = $this->pdo->prepare("INSERT INTO media (
            uuid, disk, path, filename, mime_type, file_size, dimensions,
            alt_text, caption, is_private, uploaded_by
        ) VALUES (
            :uuid, :disk, :path, :filename, :mime_type, :file_size, :dimensions,
            :alt_text, :caption, :is_private, :uploaded_by
        )");

        $stmt->execute([
            'uuid'        => $uuid,
            'disk'        => $disk,
            'path'        => $relativePath,
            'filename'    => $validated['original_name'],
            'mime_type'   => $validated['mime_type'],
            'file_size'   => $validated['size_bytes'],
            'dimensions'  => $dimensions,
            'alt_text'    => $request->body('alt_text') ?? null,
            'caption'     => $request->body('caption') ?? null,
            'is_private'  => $isPrivate ? 1 : 0,
            'uploaded_by' => $user['id'] ?? null,
        ]);

        $mediaId = (int)$this->pdo->lastInsertId();

        ActivityLogger::log('media.uploaded', 'Media', $mediaId, [
            'filename'  => $validated['original_name'],
            'mime_type' => $validated['mime_type'],
        ], $user['id'] ?? null, $request->getIp());

        return Response::jsonSuccess([
            'id'        => $mediaId,
            'uuid'      => $uuid,
            'file_path' => $relativePath,
            'url'       => $relativePath,
            'thumbnail' => $thumbPath,
            'filename'  => $validated['original_name'],
            'mime_type' => $validated['mime_type'],
            'file_size' => $validated['size_bytes'],
            'message'   => 'Media uploaded successfully.',
        ], 201);
    }

    /**
     * Update media metadata.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM media WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $existing = $stmt->fetch();

        if (!$existing) {
            throw new NotFoundException("Media item with ID {$id} not found.");
        }

        $body = $request->body();
        $update = $this->pdo->prepare("UPDATE media SET
            alt_text = :alt_text,
            caption = :caption,
            is_private = :is_private,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

        $update->execute([
            'alt_text'   => $body['alt_text'] ?? $existing['alt_text'],
            'caption'    => $body['caption'] ?? $existing['caption'],
            'is_private' => isset($body['is_private']) ? (int)$body['is_private'] : (int)$existing['is_private'],
            'id'         => $id,
        ]);

        ActivityLogger::log('media.updated', 'Media', $id, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Media metadata updated successfully.']);
    }

    /**
     * Delete media item with reference check to prevent breaking published content.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM media WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $media = $stmt->fetch();

        if (!$media) {
            throw new NotFoundException("Media item with ID {$id} not found.");
        }

        $path = (string)$media['path'];
        $force = ($request->query('force') === 'true' || (bool)$request->body('force') === true);

        // Reference Check: Ensure deletion does not break published content without warning
        if (!$force) {
            $references = $this->findReferences($path, (int)$media['id']);
            if (!empty($references)) {
                return Response::jsonError(
                    'This media asset is currently in use across published site content.',
                    'MEDIA_IN_USE',
                    409,
                    [
                        'references' => $references,
                        'warning'    => 'Deleting this asset will result in broken media links on active pages. Pass force=true to override and delete permanently.',
                    ]
                );
            }
        }

        // Delete physical files
        $fullPath = dirname(AppConfig::storagePath()) . '/' . ltrim($path, '/');
        if (file_exists($fullPath)) {
            @unlink($fullPath);
        }

        // Delete thumbnail if exists
        $thumbPath = dirname($fullPath) . '/thumbs/' . basename($fullPath);
        if (file_exists($thumbPath)) {
            @unlink($thumbPath);
        }

        $this->pdo->prepare("DELETE FROM media WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('media.deleted', 'Media', $id, ['filename' => $media['filename']], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Media item deleted successfully.']);
    }

    /**
     * Scan database tables to identify published records referencing this media path.
     */
    private function findReferences(string $mediaPath, int $mediaId): array
    {
        $references = [];
        $like = '%' . $mediaPath . '%';

        // 1. Articles
        try {
            $artStmt = $this->pdo->prepare("SELECT id, title, slug FROM articles WHERE featured_image = :p OR content LIKE :like LIMIT 5");
            $artStmt->execute(['p' => $mediaPath, 'like' => $like]);
            foreach ($artStmt->fetchAll() as $row) {
                $references[] = ['entity' => 'Article', 'id' => $row['id'], 'title' => $row['title']];
            }
        } catch (\Throwable) {}

        // 2. Projects
        try {
            $projStmt = $this->pdo->prepare("SELECT id, title, slug FROM projects WHERE featured_image = :p OR content LIKE :like LIMIT 5");
            $projStmt->execute(['p' => $mediaPath, 'like' => $like]);
            foreach ($projStmt->fetchAll() as $row) {
                $references[] = ['entity' => 'Project', 'id' => $row['id'], 'title' => $row['title']];
            }
        } catch (\Throwable) {}

        // 3. Team Members
        try {
            $teamStmt = $this->pdo->prepare("SELECT id, name FROM team_members WHERE photo_url = :p LIMIT 5");
            $teamStmt->execute(['p' => $mediaPath]);
            foreach ($teamStmt->fetchAll() as $row) {
                $references[] = ['entity' => 'Team Member', 'id' => $row['id'], 'title' => $row['name']];
            }
        } catch (\Throwable) {}

        // 4. Page Blocks
        try {
            $blockStmt = $this->pdo->prepare("SELECT id, page_id, block_key FROM page_blocks WHERE content LIKE :like LIMIT 5");
            $blockStmt->execute(['like' => $like]);
            foreach ($blockStmt->fetchAll() as $row) {
                $references[] = ['entity' => 'Page Block', 'id' => $row['id'], 'title' => "Block: {$row['block_key']} (Page #{$row['page_id']})"];
            }
        } catch (\Throwable) {}

        return $references;
    }

    /**
     * Resizes and saves a thumbnail using PHP GD.
     */
    private function generateThumbnail(string $sourcePath, string $mimeType, string $destPath, int $maxW = 320, int $maxH = 320): bool
    {
        if (!extension_loaded('gd') || !function_exists('imagecreatetruecolor')) {
            return false;
        }

        $srcImg = match ($mimeType) {
            'image/jpeg' => @imagecreatefromjpeg($sourcePath),
            'image/png'  => @imagecreatefrompng($sourcePath),
            'image/webp' => function_exists('imagecreatefromwebp') ? @imagecreatefromwebp($sourcePath) : false,
            'image/gif'  => @imagecreatefromgif($sourcePath),
            default      => false,
        };

        if (!$srcImg) {
            return false;
        }

        $origW = imagesx($srcImg);
        $origH = imagesy($srcImg);

        if ($origW <= 0 || $origH <= 0) {
            imagedestroy($srcImg);
            return false;
        }

        // Compute aspect ratio
        $ratio = min($maxW / $origW, $maxH / $origH);
        if ($ratio >= 1.0) {
            // Already smaller than thumbnail
            imagedestroy($srcImg);
            return @copy($sourcePath, $destPath);
        }

        $newW = (int)round($origW * $ratio);
        $newH = (int)round($origH * $ratio);

        $thumb = imagecreatetruecolor($newW, $newH);
        if (!$thumb) {
            imagedestroy($srcImg);
            return false;
        }

        // Preserve alpha transparency for PNG, WebP, GIF
        if (in_array($mimeType, ['image/png', 'image/webp', 'image/gif'], true)) {
            imagecolortransparent($thumb, imagecolorallocatealpha($thumb, 0, 0, 0, 127));
            imagealphablending($thumb, false);
            imagesavealpha($thumb, true);
        }

        imagecopyresampled($thumb, $srcImg, 0, 0, 0, 0, $newW, $newH, $origW, $origH);

        $saved = match ($mimeType) {
            'image/jpeg' => imagejpeg($thumb, $destPath, 85),
            'image/png'  => imagepng($thumb, $destPath, 6),
            'image/webp' => function_exists('imagewebp') ? imagewebp($thumb, $destPath, 85) : false,
            'image/gif'  => imagegif($thumb, $destPath),
            default      => false,
        };

        imagedestroy($srcImg);
        imagedestroy($thumb);

        return $saved;
    }
}
