<?php

declare(strict_types=1);

/**
 * Alternate Green — Public API Entrypoint Bridge
 *
 * This file is placed in public_html/api/index.php.
 * It delegates all inbound /api/* requests to the protected backend outside the document root.
 */

// 1. Find the backend folder: walk up from this file and use the first parent folder that
//    contains backend/public/index.php, skipping any backend that sits inside a public_html
//    (web-accessible) folder. Works for both Hostinger layouts:
//      domains/example.com/public_html/api/api/index.php      -> domains/example.com/backend
//      domains/api.example.com/public_html/api/index.php      -> domains/api.example.com/backend
$backendEntrypoint = null;
$dir = __DIR__;
for ($i = 0; $i < 6; $i++) {
    $candidate = $dir . '/backend/public/index.php';
    $insideWebRoot = str_contains(str_replace('\\', '/', $dir) . '/', '/public_html/');
    if (!$insideWebRoot && file_exists($candidate)) {
        $backendEntrypoint = $candidate;
        break;
    }
    $parent = dirname($dir);
    if ($parent === $dir) {
        break;
    }
    $dir = $parent;
}

if ($backendEntrypoint === null) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'success' => false,
        'error'   => 'Backend API entrypoint not found. Ensure the backend directory is uploaded to the root hosting directory outside public_html.',
    ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    exit;
}

// 2. Delegate execution to the secure backend front controller
require $backendEntrypoint;
