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

/** @var \App\Http\Router $router */
$router = require dirname(__DIR__) . '/bootstrap.php';

$request = Request::capture();
$response = $router->dispatch($request);
$response->send();
