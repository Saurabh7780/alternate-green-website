<?php

declare(strict_types=1);

use App\Http\Request;

/**
 * Alternate Green REST API Front Controller
 * Central entrypoint routing all HTTP requests through the middleware pipeline.
 */

if (php_sapi_name() === 'cli-server') {
    $path = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
    if ($path !== '/' && file_exists(__DIR__ . $path)) {
        return false;
    }
}

// Serve CMS-uploaded public media (/storage/public/...) straight from backend/storage/public.
// Only that folder is exposed; private uploads, logs etc. stay unreachable.
$requestPath = rawurldecode((string)parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH));
if (str_starts_with($requestPath, '/storage/public/')) {
    $publicRoot = realpath(dirname(__DIR__) . '/storage/public');
    $file = realpath(dirname(__DIR__) . $requestPath);
    $allowed = ['jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png', 'gif' => 'image/gif',
                'webp' => 'image/webp', 'svg' => 'image/svg+xml', 'pdf' => 'application/pdf', 'mp4' => 'video/mp4'];
    $ext = strtolower(pathinfo((string)$file, PATHINFO_EXTENSION));
    if ($publicRoot && $file && str_starts_with($file, $publicRoot . DIRECTORY_SEPARATOR) && is_file($file) && isset($allowed[$ext])) {
        header('Content-Type: ' . $allowed[$ext]);
        header('Content-Length: ' . filesize($file));
        header('Cache-Control: public, max-age=2592000');
        header('X-Content-Type-Options: nosniff');
        if ($ext === 'svg') {
            header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'");
        }
        readfile($file);
        exit;
    }
    http_response_code(404);
    exit;
}

/** @var \App\Http\Router $router */
$router = require dirname(__DIR__) . '/bootstrap.php';

$request = Request::capture();
$response = $router->dispatch($request);
$response->send();
