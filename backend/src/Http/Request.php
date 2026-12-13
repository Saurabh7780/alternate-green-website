<?php

declare(strict_types=1);

namespace App\Http;

/**
 * Encapsulated HTTP Request Object
 * Provides immutable, sanitized access to request headers, query params, parsed JSON body, and client IP.
 */
class Request
{
    private string $method;
    private string $path;
    private array $queryParams;
    private array $parsedBody;
    private array $headers;
    private array $params = [];
    private string $ip;

    public function __construct(
        string $method,
        string $path,
        array $queryParams = [],
        array $parsedBody = [],
        array $headers = [],
        string $ip = '127.0.0.1'
    ) {
        $this->method = strtoupper($method);
        $this->path = $path;
        $this->queryParams = $queryParams;
        $this->parsedBody = $parsedBody;
        $this->headers = $headers;
        $this->ip = $ip;
    }

    /**
     * Capture current incoming HTTP request from PHP globals.
     */
    public static function capture(): self
    {
        $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
        if ($method === 'POST' && isset($_SERVER['HTTP_X_HTTP_METHOD_OVERRIDE'])) {
            $method = $_SERVER['HTTP_X_HTTP_METHOD_OVERRIDE'];
        }

        $rawUri = $_SERVER['REQUEST_URI'] ?? '/';
        $path = (string)parse_url($rawUri, PHP_URL_PATH);

        // Normalize path: remove multiple slashes, ensure leading slash
        $path = '/' . trim($path, '/');
        if ($path !== '/') {
            $path = rtrim($path, '/');
        }

        // Parse headers
        $headers = [];
        if (function_exists('getallheaders')) {
            $all = getallheaders();
            if (is_array($all)) {
                foreach ($all as $k => $v) {
                    $headers[strtolower((string)$k)] = (string)$v;
                }
            }
        } else {
            foreach ($_SERVER as $key => $val) {
                if (str_starts_with($key, 'HTTP_')) {
                    $headerName = strtolower(str_replace('_', '-', substr($key, 5)));
                    $headers[$headerName] = (string)$val;
                }
            }
        }

        // Parse body if JSON
        $parsedBody = [];
        $contentType = $headers['content-type'] ?? '';
        if (str_contains(strtolower($contentType), 'application/json')) {
            $rawInput = file_get_contents('php://input');
            if (!empty($rawInput)) {
                // Max size check (2MB)
                if (strlen($rawInput) > 2 * 1024 * 1024) {
                    $parsedBody = [];
                } else {
                    $decoded = json_decode($rawInput, true);
                    if (is_array($decoded)) {
                        $parsedBody = $decoded;
                    }
                }
            }
        } elseif (!empty($_POST)) {
            $parsedBody = $_POST;
        }

        // Client IP
        $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
        if (!empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
            $ip = $_SERVER['HTTP_CF_CONNECTING_IP'];
        } elseif (\App\Config\Env::get('TRUST_PROXY_HEADERS', false) === true) {
            // Behind a reverse proxy (e.g. Vercel rewrites) REMOTE_ADDR is the proxy, so every visitor
            // would share one rate-limit bucket. Use the client IP the proxy forwards instead.
            foreach (['HTTP_X_VERCEL_FORWARDED_FOR', 'HTTP_X_REAL_IP', 'HTTP_X_FORWARDED_FOR'] as $header) {
                if (!empty($_SERVER[$header])) {
                    $candidate = trim(explode(',', (string)$_SERVER[$header])[0]);
                    if (filter_var($candidate, FILTER_VALIDATE_IP)) {
                        $ip = $candidate;
                        break;
                    }
                }
            }
        }

        return new self($method, $path, $_GET, $parsedBody, $headers, $ip);
    }

    public function getMethod(): string
    {
        return $this->method;
    }

    public function getPath(): string
    {
        return $this->path;
    }

    public function getIp(): string
    {
        return $this->ip;
    }

    public function setParams(array $params): void
    {
        $this->params = $params;
    }

    public function param(string $key, mixed $default = null): mixed
    {
        return $this->params[$key] ?? $default;
    }

    public function query(string $key = null, mixed $default = null): mixed
    {
        if ($key === null) {
            return $this->queryParams;
        }
        return $this->queryParams[$key] ?? $default;
    }

    public function body(string $key = null, mixed $default = null): mixed
    {
        if ($key === null) {
            return $this->parsedBody;
        }
        return $this->parsedBody[$key] ?? $default;
    }

    public function json(string $key = null, mixed $default = null): mixed
    {
        return $this->body($key, $default);
    }

    public function header(string $name, mixed $default = null): mixed
    {
        return $this->headers[strtolower($name)] ?? $default;
    }

    private ?array $user = null;

    public function setUser(?array $user): void
    {
        $this->user = $user;
    }

    public function user(): ?array
    {
        return $this->user;
    }
}
