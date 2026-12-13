<?php

declare(strict_types=1);

namespace App\Http;

/**
 * Standardized JSON Response Factory
 * Produces consistent JSON response envelopes with HTTP status codes and security headers.
 */
class Response
{
    private int $statusCode;
    private mixed $data;
    private array $headers;

    public function __construct(int $statusCode = 200, mixed $data = [], array $headers = [])
    {
        $this->statusCode = $statusCode;
        $this->data = $data;
        $defaultHeaders = [
            'Content-Type' => 'application/json; charset=UTF-8',
            'X-Content-Type-Options' => 'nosniff',
            'X-Frame-Options' => 'DENY',
            'X-XSS-Protection' => '1; mode=block',
        ];

        // If custom Content-Type or headers supplied, override defaults
        $this->headers = array_merge($defaultHeaders, $headers);
    }

    /**
     * Helper for standardized success response envelope.
     */
    public static function jsonSuccess(mixed $data = null, int $statusCode = 200, array $meta = []): self
    {
        $payload = [
            'success'   => true,
            'status'    => $statusCode,
            'timestamp' => gmdate('Y-m-d\TH:i:s\Z'),
            'data'      => $data,
        ];

        if (!empty($meta)) {
            $payload['meta'] = $meta;
        }

        return new self($statusCode, $payload);
    }

    /**
     * Helper for standardized error response envelope.
     */
    public static function jsonError(
        string $message,
        string $code = 'ERROR',
        int $statusCode = 400,
        array $details = []
    ): self {
        $payload = [
            'success'   => false,
            'status'    => $statusCode,
            'timestamp' => gmdate('Y-m-d\TH:i:s\Z'),
            'error'     => [
                'code'    => $code,
                'message' => $message,
            ],
        ];

        if (!empty($details)) {
            $payload['error']['details'] = $details;
        }

        return new self($statusCode, $payload);
    }

    /**
     * Empty 204 No Content response (used for CORS preflight OPTIONS).
     */
    public static function empty(int $statusCode = 204, array $headers = []): self
    {
        return new self($statusCode, [], $headers);
    }

    public function withHeader(string $name, string $value): self
    {
        $this->headers[$name] = $value;
        return $this;
    }

    public function getHeader(string $name): ?string
    {
        foreach ($this->headers as $k => $v) {
            if (strcasecmp($k, $name) === 0) {
                return $v;
            }
        }
        return null;
    }

    public function getHeaders(): array
    {
        return $this->headers;
    }

    public function getStatusCode(): int
    {
        return $this->statusCode;
    }

    public function getData(): mixed
    {
        return $this->data;
    }

    /**
     * Emit HTTP response code, headers, and body to output stream.
     */
    public function send(): void
    {
        if (!headers_sent()) {
            http_response_code($this->statusCode);
            foreach ($this->headers as $name => $value) {
                header("{$name}: {$value}");
            }
        }

        if ($this->statusCode !== 204 && !empty($this->data)) {
            if (is_string($this->data)) {
                echo $this->data;
            } else {
                echo json_encode(
                    $this->data,
                    JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT
                );
            }
        }
    }
}
