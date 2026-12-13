<?php

declare(strict_types=1);

namespace App\Auth;

use App\Config\AppConfig;
use App\Exceptions\RateLimitException;

/**
 * Brute-Force Login Throttler
 * Tracks failed authentication attempts by IP address and target email.
 */
class LoginThrottler
{
    private const MAX_ATTEMPTS = 5;
    private const DECAY_SECONDS = 900; // 15-minute lock window

    public static function check(string $ip, string $email): void
    {
        $key = self::getKey($ip, $email);
        $file = AppConfig::storagePath() . '/rate_limit/' . $key . '.json';

        if (!file_exists($file)) {
            return;
        }

        $raw = @file_get_contents($file);
        if (!$raw) {
            return;
        }

        $history = json_decode($raw, true);
        if (!is_array($history)) {
            return;
        }

        $now = time();
        $recent = array_filter($history, static fn($t) => ($now - (int)$t) < self::DECAY_SECONDS);

        if (count($recent) >= self::MAX_ATTEMPTS) {
            $oldest = reset($recent) ?: $now;
            $retryAfter = max(1, self::DECAY_SECONDS - ($now - (int)$oldest));
            throw new RateLimitException(
                $retryAfter,
                "Too many failed login attempts. Account temporarily locked for {$retryAfter} seconds."
            );
        }
    }

    public static function recordFailedAttempt(string $ip, string $email): void
    {
        $dir = AppConfig::storagePath() . '/rate_limit';
        if (!is_dir($dir)) {
            @mkdir($dir, 0755, true);
        }

        $key = self::getKey($ip, $email);
        $file = $dir . '/' . $key . '.json';

        $history = [];
        if (file_exists($file)) {
            $raw = @file_get_contents($file);
            if ($raw) {
                $decoded = json_decode($raw, true);
                if (is_array($decoded)) {
                    $history = $decoded;
                }
            }
        }

        $now = time();
        $history = array_filter($history, static fn($t) => ($now - (int)$t) < self::DECAY_SECONDS);
        $history[] = $now;

        @file_put_contents($file, json_encode(array_values($history)), LOCK_EX);
    }

    public static function clear(string $ip, string $email): void
    {
        $key = self::getKey($ip, $email);
        $file = AppConfig::storagePath() . '/rate_limit/' . $key . '.json';
        if (file_exists($file)) {
            @unlink($file);
        }
    }

    private static function getKey(string $ip, string $email): string
    {
        return 'login_' . hash('sha256', strtolower(trim($ip)) . '_' . strtolower(trim($email)));
    }
}
