<?php

declare(strict_types=1);

namespace App\Validators;

use App\Exceptions\ValidationException;

/**
 * Server-Side File Upload Validator
 * Strict MIME type verification via finfo, file signature/magic-byte checks,
 * size enforcement, extension whitelisting, SVG sanitization, and path traversal protection.
 */
class FileValidator
{
    public const DEFAULT_MAX_SIZE = 5242880; // 5 MB
    public const IMAGE_MAX_SIZE   = 10485760; // 10 MB

    public const RESUME_ALLOWED_MIMES = [
        'application/pdf' => 'pdf',
        'application/msword' => 'doc',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document' => 'docx',
    ];

    public const IMAGE_ALLOWED_MIMES = [
        'image/jpeg'      => 'jpg',
        'image/png'       => 'png',
        'image/webp'      => 'webp',
        'image/gif'       => 'gif',
        'image/svg+xml'   => 'svg',
    ];

    public const BLOCKED_EXTENSIONS = [
        'php', 'phtml', 'php3', 'php4', 'php5', 'php7', 'phps', 'phar',
        'exe', 'sh', 'bat', 'cmd', 'js', 'vbs', 'pl', 'py', 'cgi', 'jar',
        'htaccess', 'htpasswd', 'env', 'config'
    ];

    /**
     * Validate an uploaded file structure from $_FILES.
     *
     * @param array $file Array matching PHP $_FILES['key']
     * @param array<string, string> $allowedMimes Mapping of MIME type => extension
     * @param int $maxBytes Maximum permissible file size in bytes
     * @return array Sanitized metadata including safe storage filename
     * @throws ValidationException
     */
    public static function validate(
        array $file,
        array $allowedMimes = self::RESUME_ALLOWED_MIMES,
        int $maxBytes = self::DEFAULT_MAX_SIZE
    ): array {
        $errors = [];

        // 1. Check upload error code
        $errorCode = (int)($file['error'] ?? UPLOAD_ERR_NO_FILE);
        if ($errorCode !== UPLOAD_ERR_OK) {
            $msg = match ($errorCode) {
                UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE => 'The uploaded file exceeds the permissible file size limit.',
                UPLOAD_ERR_PARTIAL   => 'The file upload was incomplete. Please try again.',
                UPLOAD_ERR_NO_FILE   => 'No file was uploaded.',
                UPLOAD_ERR_NO_TMP_DIR => 'Server temporary directory is missing.',
                UPLOAD_ERR_CANT_WRITE => 'Failed to write uploaded file to disk.',
                default              => 'File upload failed due to a server error.',
            };
            $errors['file'] = [$msg];
            throw new ValidationException($errors);
        }

        $tmpPath = (string)($file['tmp_name'] ?? '');
        $origName = (string)($file['name'] ?? '');
        $fileSize = (int)($file['size'] ?? 0);

        // 2. Validate file existence
        if (empty($tmpPath) || !file_exists($tmpPath)) {
            $errors['file'] = ['Uploaded file is missing on the server.'];
            throw new ValidationException($errors);
        }

        // 3. Reject blocked/executable extensions (Double extension prevention e.g. avatar.php.jpg)
        $cleanBaseName = strtolower(basename($origName));
        foreach (self::BLOCKED_EXTENSIONS as $badExt) {
            if (str_contains($cleanBaseName, '.' . $badExt)) {
                $errors['file'] = ["Executable or script files are strictly prohibited."];
                throw new ValidationException($errors);
            }
        }

        // 4. Validate maximum file size
        if ($fileSize <= 0 || $fileSize > $maxBytes) {
            $maxMb = round($maxBytes / 1048576, 1);
            $errors['file'] = ["File size cannot exceed {$maxMb} MB."];
            throw new ValidationException($errors);
        }

        // 5. Verify actual MIME type using libmagic / finfo
        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $realMime = $finfo ? finfo_file($finfo, $tmpPath) : false;
        if ($finfo) {
            finfo_close($finfo);
        }

        // Fallback for SVG if finfo returns text/plain or text/xml
        $origExt = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
        if ($origExt === 'svg' && ($realMime === 'text/plain' || $realMime === 'text/xml' || $realMime === 'image/svg+xml')) {
            $realMime = 'image/svg+xml';
        }

        if (!$realMime || !array_key_exists($realMime, $allowedMimes)) {
            $allowedExtensions = implode(', ', array_unique(array_values($allowedMimes)));
            $errors['file'] = ["Invalid file format. Allowed formats: {$allowedExtensions}."];
            throw new ValidationException($errors);
        }

        // 6. Verify file signature / magic bytes directly from file header
        if (!self::verifySignature($tmpPath, $realMime)) {
            $errors['file'] = ["File content signature does not match its expected format."];
            throw new ValidationException($errors);
        }

        // 7. Verify extension matches validated MIME type
        $expectedExt = $allowedMimes[$realMime];
        $isDocxSpecialCase = ($realMime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' && $origExt === 'docx');
        $isDocSpecialCase = ($realMime === 'application/msword' && $origExt === 'doc');
        $isJpgSpecialCase = ($realMime === 'image/jpeg' && in_array($origExt, ['jpg', 'jpeg'], true));

        if ($origExt !== $expectedExt && !$isDocxSpecialCase && !$isDocSpecialCase && !$isJpgSpecialCase) {
            $errors['file'] = ["The file extension '.{$origExt}' does not match its detected content type."];
            throw new ValidationException($errors);
        }

        // 8. Generate safe, cryptographic storage name avoiding directory traversal
        $safeExt = $isJpgSpecialCase ? 'jpg' : ($isDocxSpecialCase ? 'docx' : ($isDocSpecialCase ? 'doc' : $expectedExt));
        $safeStorageName = bin2hex(random_bytes(16)) . '.' . $safeExt;

        return [
            'original_name' => basename($origName),
            'mime_type'     => $realMime,
            'extension'     => $safeExt,
            'size_bytes'    => $fileSize,
            'storage_name'  => $safeStorageName,
            'tmp_path'      => $tmpPath,
        ];
    }

    /**
     * Inspect file header magic bytes to verify authenticity.
     */
    public static function verifySignature(string $tmpPath, string $mimeType): bool
    {
        $handle = @fopen($tmpPath, 'rb');
        if (!$handle) {
            return false;
        }

        $header = (string)fread($handle, 32);
        fclose($handle);

        return match ($mimeType) {
            'image/jpeg' => str_starts_with($header, "\xFF\xD8\xFF"),
            'image/png'  => str_starts_with($header, "\x89PNG\x0D\x0A\x1A\x0A"),
            'image/gif'  => str_starts_with($header, "GIF87a") || str_starts_with($header, "GIF89a"),
            'image/webp' => str_starts_with($header, "RIFF") && substr($header, 8, 4) === "WEBP",
            'application/pdf' => str_starts_with($header, "%PDF-"),
            'application/msword' => str_starts_with($header, "\xD0\xCF\x11\xE0\xA1\xB1\x1A\xE1"),
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document' => str_starts_with($header, "PK\x03\x04"),
            'image/svg+xml' => self::verifySvgContent($tmpPath),
            default => true,
        };
    }

    /**
     * Scan SVG file content to prevent embedded malicious scripts or XML external entities.
     */
    private static function verifySvgContent(string $tmpPath): bool
    {
        $content = @file_get_contents($tmpPath);
        if ($content === false || empty($content)) {
            return false;
        }

        // Must contain svg tag
        if (!preg_match('/<svg[^>]*>/i', $content)) {
            return false;
        }

        // Disallow dangerous tags, event handlers, and external entity injections
        $dangerousPatterns = [
            '/<script[^>]*>/i',
            '/<\/script>/i',
            '/<!ENTITY/i',
            '/<!DOCTYPE[^>]*\[/i',
            '/javascript\s*:/i',
            '/onload\s*=/i',
            '/onerror\s*=/i',
            '/onclick\s*=/i',
            '/onmouseover\s*=/i',
            '/eval\s*\(/i',
            '/data\s*:\s*text\/html/i',
        ];

        foreach ($dangerousPatterns as $pattern) {
            if (preg_match($pattern, $content)) {
                return false;
            }
        }

        return true;
    }
}
