<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Config\AppConfig;
use App\Exceptions\RateLimitException;
use App\Http\Request;
use App\Http\Response;

/**
 * Sliding Window File-Based Rate Limiting Middleware
 * Protects endpoints on shared hosting without requiring external Redis or Memcached daemons.
 * Supports configurable route-specific quotas, decay windows, and bucket prefixes.
 */
class RateLimitMiddleware implements MiddlewareInterface
{
    private ?int $maxRequests;
    private ?int $decaySeconds;
    private string $prefix;

    public function __construct(?int $maxRequests = null, ?int $decaySeconds = null, string $prefix = 'global')
    {
        $this->maxRequests = $maxRequests;
        $this->decaySeconds = $decaySeconds;
        $this->prefix = $prefix;
    }

    public function handle(Request $request, callable $next): Response
    {
        $config = AppConfig::rateLimitConfig();
        if (!$config['enabled']) {
            return $next($request);
        }

        $ip = preg_replace('/[^a-zA-Z0-9_\-]/', '_', $request->getIp());
        $cacheDir = AppConfig::storagePath() . '/rate_limit';
        if (!is_dir($cacheDir)) {
            @mkdir($cacheDir, 0755, true);
        }

        $cacheFile = $cacheDir . '/' . $this->prefix . '_' . hash('sha256', $ip) . '.json';
        $now = time();
        $windowSeconds = $this->decaySeconds ?? $config['decay_seconds'];
        $maxRequests = $this->maxRequests ?? $config['max_requests'];

        $history = [];
        if (file_exists($cacheFile)) {
            $raw = @file_get_contents($cacheFile);
            if ($raw !== false) {
                $decoded = json_decode($raw, true);
                if (is_array($decoded)) {
                    $history = $decoded;
                }
            }
        }

        // Filter out timestamps outside the active decay window
        $activeTimestamps = array_filter($history, static fn($t) => ($now - (int)$t) < $windowSeconds);

        if (count($activeTimestamps) >= $maxRequests) {
            $oldestInWindow = reset($activeTimestamps) ?: $now;
            $retryAfter = max(1, $windowSeconds - ($now - (int)$oldestInWindow));
            throw new RateLimitException($retryAfter);
        }

        $activeTimestamps[] = $now;
        @file_put_contents($cacheFile, json_encode(array_values($activeTimestamps)), LOCK_EX);

        /** @var Response $response */
        $response = $next($request);

        $remaining = max(0, $maxRequests - count($activeTimestamps));
        $response->withHeader('X-RateLimit-Limit', (string)$maxRequests);
        $response->withHeader('X-RateLimit-Remaining', (string)$remaining);

        return $response;
    }

    /**
     * Clear all rate limiting cache files (useful for automated testing or administrative resets).
     */
    public static function clearCache(): void
    {
        $cacheDir = AppConfig::storagePath() . '/rate_limit';
        if (is_dir($cacheDir)) {
            $files = glob($cacheDir . '/*.json') ?: [];
            foreach ($files as $file) {
                @unlink($file);
            }
        }
    }
}
