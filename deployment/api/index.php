<?php

declare(strict_types=1);

/**
 * Alternate Green — Public API Entrypoint Bridge
 *
 * This file is placed in public_html/api/index.php.
 * It delegates all inbound /api/* requests to the protected backend outside the document root.
 */

// 1. Resolve the path to the backend directory located outside public_html
$possiblePaths = [
    // Typical Hostinger domain layout: /home/u123456789/domains/example.com/backend/public/index.php
    dirname(__DIR__, 2) . '/backend/public/index.php',
    // Alternative single-domain layout: /home/u123456789/backend/public/index.php
    dirname(__DIR__) . '/backend/public/index.php',
    // Fallback if backend is nested in same directory
    __DIR__ . '/../../backend/public/index.php',
];

$backendEntrypoint = null;
foreach ($possiblePaths as $candidate) {
    if (file_exists($candidate)) {
        $backendEntrypoint = $candidate;
        break;
    }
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
