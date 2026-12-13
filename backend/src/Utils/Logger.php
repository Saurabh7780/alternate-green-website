<?php

declare(strict_types=1);

namespace App\Utils;

use App\Config\AppConfig;
use App\Config\Env;

/**
 * Safe Application Logger
 * Logs events to storage/logs/app.log and sanitizes sensitive data (passwords, tokens, keys).
 */
class Logger
{
    private const SENSITIVE_KEYS = [
        'password',
        'token',
        'secret',
        'api_key',
        'authorization',
        'db_password',
        'smtp_password',
    ];

    public static function debug(string $message, array $context = []): void
    {
        if (Env::isDebug()) {
            self::log('DEBUG', $message, $context);
        }
    }

    public static function info(string $message, array $context = []): void
    {
        self::log('INFO', $message, $context);
    }

    public static function warning(string $message, array $context = []): void
    {
        self::log('WARNING', $message, $context);
    }

    public static function error(string $message, array $context = []): void
    {
        self::log('ERROR', $message, $context);
    }

    private static function log(string $level, string $message, array $context): void
    {
        $logDir = AppConfig::storagePath() . '/logs';
        if (!is_dir($logDir)) {
            @mkdir($logDir, 0755, true);
        }

        $logFile = $logDir . '/app.log';
        $timestamp = date('Y-m-d H:i:s');
        $sanitizedContext = self::sanitize($context);
        $contextStr = !empty($sanitizedContext) ? ' ' . json_encode($sanitizedContext, JSON_UNESCAPED_SLASHES) : '';

        $entry = sprintf("[%s] [%s] %s%s\n", $timestamp, $level, $message, $contextStr);
        @file_put_contents($logFile, $entry, FILE_APPEND | LOCK_EX);
    }

    private static function sanitize(array $data): array
    {
        $clean = [];
        foreach ($data as $key => $val) {
            $lowerKey = strtolower((string)$key);
            $isSensitive = false;
            foreach (self::SENSITIVE_KEYS as $sensitive) {
                if (str_contains($lowerKey, $sensitive)) {
                    $isSensitive = true;
                    break;
                }
            }

            if ($isSensitive) {
                $clean[$key] = '********';
            } elseif (is_array($val)) {
                $clean[$key] = self::sanitize($val);
            } else {
                $clean[$key] = $val;
            }
        }
        return $clean;
    }
}
