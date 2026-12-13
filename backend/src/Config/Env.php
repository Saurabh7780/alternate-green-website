<?php

declare(strict_types=1);

namespace App\Config;

/**
 * Safe Environment Configuration Loader
 * Reads .env files without external dependencies and exposes type-cast getters.
 */
class Env
{
    private static array $variables = [];
    private static bool $loaded = false;

    /**
     * Load an environment file into memory.
     */
    public static function load(string $filePath): void
    {
        if (!file_exists($filePath)) {
            return;
        }

        $lines = file($filePath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        if ($lines === false) {
            return;
        }

        foreach ($lines as $line) {
            $line = trim($line);

            // Skip comments and empty lines
            if ($line === '' || str_starts_with($line, '#')) {
                continue;
            }

            // Find key=value separator
            $pos = strpos($line, '=');
            if ($pos === false) {
                continue;
            }

            $key = trim(substr($line, 0, $pos));
            $value = trim(substr($line, $pos + 1));

            // Strip surrounding quotes if present
            if ((str_starts_with($value, '"') && str_ends_with($value, '"')) ||
                (str_starts_with($value, "'") && str_ends_with($value, "'"))) {
                $value = substr($value, 1, -1);
            }

            self::$variables[$key] = $value;
            // Also populate $_ENV if not already defined
            if (!isset($_ENV[$key])) {
                $_ENV[$key] = $value;
            }
        }

        self::$loaded = true;
    }

    /**
     * Get an environment variable with default fallback and type casting.
     */
    public static function get(string $key, mixed $default = null): mixed
    {
        $val = self::$variables[$key] ?? $_ENV[$key] ?? getenv($key);

        if ($val === false || $val === null) {
            return $default;
        }

        $valLower = strtolower(trim((string)$val));
        if ($valLower === 'true' || $valLower === '(true)') {
            return true;
        }
        if ($valLower === 'false' || $valLower === '(false)') {
            return false;
        }
        if ($valLower === 'null' || $valLower === '(null)') {
            return null;
        }
        if ($valLower === 'empty' || $valLower === '(empty)') {
            return '';
        }

        return $val;
    }

    /**
     * Check if environment is currently production.
     */
    public static function isProduction(): bool
    {
        return strtolower((string)self::get('APP_ENV', 'production')) === 'production';
    }

    /**
     * Check if debug mode is active.
     */
    public static function isDebug(): bool
    {
        return (bool)self::get('APP_DEBUG', false);
    }
}
