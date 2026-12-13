<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Exceptions\ApiException;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Services\ActivityLogger;
use App\Utils\SlugHelper;
use PDO;

class AdminPageController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all pages with block count.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT p.id, p.title, p.slug, p.template, p.status, p.published_at, p.created_at, p.updated_at,
               COUNT(b.id) AS blocks_count
            FROM pages p
            LEFT JOIN page_blocks b ON b.page_id = p.id
            GROUP BY p.id
            ORDER BY p.id ASC");
        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * Show single page with all page blocks.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM pages WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $page = $stmt->fetch();

        if (!$page) {
            throw new NotFoundException("Page with ID {$id} not found.");
        }

        $page['metadata'] = is_string($page['metadata']) ? json_decode($page['metadata'], true) : ($page['metadata'] ?? []);

        // Fetch page blocks
        $blocksStmt = $this->pdo->prepare("SELECT * FROM page_blocks WHERE page_id = :page_id ORDER BY sort_order ASC, id ASC");
        $blocksStmt->execute(['page_id' => $id]);
        $blocks = $blocksStmt->fetchAll();

        $page['blocks'] = array_map(function ($b) {
            $b['content'] = is_string($b['content']) ? json_decode($b['content'], true) : ($b['content'] ?? []);
            return $b;
        }, $blocks);

        return Response::jsonSuccess($page);
    }

    /**
     * Create page.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();
        $title = trim((string)($body['title'] ?? ''));
        $rawSlug = trim((string)($body['slug'] ?? ''));

        if (empty($title)) {
            throw new ValidationException(['title' => ['Page title is required.']]);
        }

        $slug = !empty($rawSlug) ? SlugHelper::slugify($rawSlug) : SlugHelper::slugify($title);
        if (!SlugHelper::isUnique($this->pdo, 'pages', $slug)) {
            throw new ApiException("Slug '{$slug}' is already taken.", 409, 'SLUG_EXISTS');
        }

        $template = trim((string)($body['template'] ?? 'default'));
        $status = in_array($body['status'] ?? '', ['draft', 'published', 'archived'], true) ? $body['status'] : 'draft';
        $publishedAt = ($status === 'published') ? date('Y-m-d H:i:s') : null;
        $user = $request->user();

        $stmt = $this->pdo->prepare("INSERT INTO pages (
            title, slug, template, seo_title, seo_description, status, published_at, metadata, created_by
        ) VALUES (
            :title, :slug, :template, :seo_title, :seo_description, :status, :published_at, :metadata, :created_by
        )");

        $stmt->execute([
            'title'           => $title,
            'slug'            => $slug,
            'template'        => $template,
            'seo_title'       => $body['seo_title'] ?? null,
            'seo_description' => $body['seo_description'] ?? null,
            'status'          => $status,
            'published_at'    => $publishedAt,
            'metadata'        => isset($body['metadata']) ? json_encode($body['metadata']) : null,
            'created_by'      => $user['id'] ?? null,
        ]);

        $pageId = (int)$this->pdo->lastInsertId();

        if (!empty($body['blocks']) && is_array($body['blocks'])) {
            $insertBlockStmt = $this->pdo->prepare("INSERT INTO page_blocks (
                page_id, block_type, block_title, content, sort_order, is_active, created_at, updated_at
            ) VALUES (
                :page_id, :block_type, :block_title, :content, :sort_order, :is_active, NOW(), NOW()
            )");
            foreach ($body['blocks'] as $idx => $b) {
                $bType = trim((string)($b['block_type'] ?? 'custom'));
                $bTitle = trim((string)($b['block_title'] ?? $bType));
                $rawContent = $b['content'] ?? [];
                $bContent = is_string($rawContent) ? $rawContent : json_encode($rawContent, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
                $insertBlockStmt->execute([
                    'page_id'     => $pageId,
                    'block_type'  => $bType,
                    'block_title' => $bTitle,
                    'content'     => $bContent,
                    'sort_order'  => isset($b['sort_order']) ? (int)$b['sort_order'] : ($idx + 1),
                    'is_active'   => isset($b['is_active']) ? (int)$b['is_active'] : 1
                ]);
            }
        }

        ActivityLogger::log('page.created', 'Page', $pageId, [
            'slug'   => $slug,
            'title'  => $title,
            'status' => $status,
        ], $user['id'] ?? null, $request->getIp());

        return Response::jsonSuccess([
            'id'      => $pageId,
            'slug'    => $slug,
            'message' => 'Page created successfully.',
        ], 201);
    }

    /**
     * Update page.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM pages WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $existing = $stmt->fetch();

        if (!$existing) {
            throw new NotFoundException("Page with ID {$id} not found.");
        }

        $body = $request->body();
        $title = trim((string)($body['title'] ?? $existing['title']));
        $rawSlug = trim((string)($body['slug'] ?? $existing['slug']));
        $slug = SlugHelper::slugify($rawSlug);

        if (!SlugHelper::isUnique($this->pdo, 'pages', $slug, $id)) {
            throw new ApiException("Slug '{$slug}' is already taken.", 409, 'SLUG_EXISTS');
        }

        $status = in_array($body['status'] ?? '', ['draft', 'published', 'archived'], true) ? $body['status'] : $existing['status'];
        $publishedAt = $existing['published_at'];
        if ($status === 'published' && empty($publishedAt)) {
            $publishedAt = date('Y-m-d H:i:s');
        }

        $update = $this->pdo->prepare("UPDATE pages SET
            title = :title,
            slug = :slug,
            template = :template,
            seo_title = :seo_title,
            seo_description = :seo_description,
            status = :status,
            published_at = :published_at,
            metadata = :metadata,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

        $update->execute([
            'title'           => $title,
            'slug'            => $slug,
            'template'        => $body['template'] ?? $existing['template'],
            'seo_title'       => $body['seo_title'] ?? $existing['seo_title'],
            'seo_description' => $body['seo_description'] ?? $existing['seo_description'],
            'status'          => $status,
            'published_at'    => $publishedAt,
            'metadata'        => isset($body['metadata']) ? json_encode($body['metadata']) : $existing['metadata'],
            'id'              => $id,
        ]);

        // Synchronize blocks atomically if provided
        if (isset($body['blocks']) && is_array($body['blocks'])) {
            $this->pdo->beginTransaction();
            try {
                $keptBlockIds = [];
                $updateBlockStmt = $this->pdo->prepare("UPDATE page_blocks SET
                    block_type = :block_type,
                    block_title = :block_title,
                    content = :content,
                    sort_order = :sort_order,
                    is_active = :is_active,
                    updated_at = CURRENT_TIMESTAMP
                    WHERE id = :id AND page_id = :page_id");

                $insertBlockStmt = $this->pdo->prepare("INSERT INTO page_blocks (
                    page_id, block_type, block_title, content, sort_order, is_active, created_at, updated_at
                ) VALUES (
                    :page_id, :block_type, :block_title, :content, :sort_order, :is_active, NOW(), NOW()
                )");

                foreach ($body['blocks'] as $idx => $b) {
                    $bId = !empty($b['id']) ? (int)$b['id'] : null;
                    $bType = trim((string)($b['block_type'] ?? 'custom'));
                    $bTitle = trim((string)($b['block_title'] ?? $bType));
                    $rawContent = $b['content'] ?? [];
                    $bContent = is_string($rawContent) ? $rawContent : json_encode($rawContent, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
                    $bSort = isset($b['sort_order']) ? (int)$b['sort_order'] : ($idx + 1);
                    $bActive = isset($b['is_active']) ? (int)$b['is_active'] : 1;

                    if ($bId && $bId > 0) {
                        $updateBlockStmt->execute([
                            'block_type'  => $bType,
                            'block_title' => $bTitle,
                            'content'     => $bContent,
                            'sort_order'  => $bSort,
                            'is_active'   => $bActive,
                            'id'          => $bId,
                            'page_id'     => $id
                        ]);
                        $keptBlockIds[] = $bId;
                    } else {
                        $insertBlockStmt->execute([
                            'page_id'     => $id,
                            'block_type'  => $bType,
                            'block_title' => $bTitle,
                            'content'     => $bContent,
                            'sort_order'  => $bSort,
                            'is_active'   => $bActive
                        ]);
                        $keptBlockIds[] = (int)$this->pdo->lastInsertId();
                    }
                }

                // Delete any blocks belonging to this page that were removed from the array
                if (!empty($keptBlockIds)) {
                    $inPlaceholders = implode(',', array_fill(0, count($keptBlockIds), '?'));
                    $deleteStmt = $this->pdo->prepare("DELETE FROM page_blocks WHERE page_id = ? AND id NOT IN ({$inPlaceholders})");
                    $deleteStmt->execute(array_merge([$id], $keptBlockIds));
                } else {
                    $this->pdo->prepare("DELETE FROM page_blocks WHERE page_id = ?")->execute([$id]);
                }

                $this->pdo->commit();
            } catch (\Throwable $e) {
                $this->pdo->rollBack();
                throw $e;
            }
        }

        ActivityLogger::log('page.updated', 'Page', $id, [
            'slug'   => $slug,
            'status' => $status,
        ], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess([
            'message' => 'Page and all sections updated successfully.',
            'id' => $id,
            'slug' => $slug
        ]);
    }

    /**
     * Delete page (cascades page_blocks).
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT id, slug, title FROM pages WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $page = $stmt->fetch();

        if (!$page) {
            throw new NotFoundException("Page with ID {$id} not found.");
        }

        $this->pdo->prepare("DELETE FROM pages WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('page.deleted', 'Page', $id, [
            'slug' => $page['slug'],
        ], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Page deleted successfully.']);
    }

    /**
     * Publish or unpublish page.
     */
    public function publish(Request $request): Response
    {
        $id = (int)$request->param('id');
        $body = $request->body();
        $targetStatus = ($body['status'] ?? 'published') === 'published' ? 'published' : 'draft';

        $stmt = $this->pdo->prepare("SELECT id, slug, status FROM pages WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $page = $stmt->fetch();

        if (!$page) {
            throw new NotFoundException("Page with ID {$id} not found.");
        }

        $publishedAt = ($targetStatus === 'published') ? date('Y-m-d H:i:s') : null;
        $this->pdo->prepare("UPDATE pages SET status = :status, published_at = :pub, updated_at = CURRENT_TIMESTAMP WHERE id = :id")
            ->execute(['status' => $targetStatus, 'pub' => $publishedAt, 'id' => $id]);

        ActivityLogger::log("page.{$targetStatus}", 'Page', $id, ['previous' => $page['status']], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => "Page marked as {$targetStatus}.", 'status' => $targetStatus]);
    }

    /**
     * Add block to page.
     */
    public function addBlock(Request $request): Response
    {
        $pageId = (int)$request->param('id');
        $body = $request->body();

        $blockType = trim((string)($body['block_type'] ?? ''));
        if (empty($blockType)) {
            throw new ValidationException(['block_type' => ['Block type is required.']]);
        }

        $stmt = $this->pdo->prepare("INSERT INTO page_blocks (
            page_id, block_type, block_title, content, sort_order, is_active
        ) VALUES (
            :page_id, :block_type, :block_title, :content, :sort_order, :is_active
        )");

        $stmt->execute([
            'page_id'     => $pageId,
            'block_type'  => $blockType,
            'block_title' => $body['block_title'] ?? null,
            'content'     => json_encode($body['content'] ?? []),
            'sort_order'  => (int)($body['sort_order'] ?? 0),
            'is_active'   => (int)($body['is_active'] ?? 1),
        ]);

        $blockId = (int)$this->pdo->lastInsertId();

        ActivityLogger::log('page_block.added', 'PageBlock', $blockId, ['page_id' => $pageId, 'type' => $blockType], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['id' => $blockId, 'message' => 'Page block added successfully.'], 201);
    }

    /**
     * Update page block.
     */
    public function updateBlock(Request $request): Response
    {
        $blockId = (int)$request->param('blockId');
        $stmt = $this->pdo->prepare("SELECT * FROM page_blocks WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $blockId]);
        $existing = $stmt->fetch();

        if (!$existing) {
            throw new NotFoundException("Page block with ID {$blockId} not found.");
        }

        $body = $request->body();
        $update = $this->pdo->prepare("UPDATE page_blocks SET
            block_type = :block_type,
            block_title = :block_title,
            content = :content,
            sort_order = :sort_order,
            is_active = :is_active,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

        $update->execute([
            'block_type'  => $body['block_type'] ?? $existing['block_type'],
            'block_title' => $body['block_title'] ?? $existing['block_title'],
            'content'     => isset($body['content']) ? json_encode($body['content']) : $existing['content'],
            'sort_order'  => isset($body['sort_order']) ? (int)$body['sort_order'] : (int)$existing['sort_order'],
            'is_active'   => isset($body['is_active']) ? (int)$body['is_active'] : (int)$existing['is_active'],
            'id'          => $blockId,
        ]);

        ActivityLogger::log('page_block.updated', 'PageBlock', $blockId, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Page block updated successfully.']);
    }

    /**
     * Delete page block.
     */
    public function deleteBlock(Request $request): Response
    {
        $blockId = (int)$request->param('blockId');
        $this->pdo->prepare("DELETE FROM page_blocks WHERE id = :id")->execute(['id' => $blockId]);

        ActivityLogger::log('page_block.deleted', 'PageBlock', $blockId, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Page block deleted successfully.']);
    }
}
