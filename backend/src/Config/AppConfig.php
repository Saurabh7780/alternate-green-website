<?php

declare(strict_types=1);

namespace App\Config;

/**
 * Application Configuration Registry
 */
class AppConfig
{
    public static function appUrl(): string
    {
        return rtrim((string)Env::get('APP_URL', 'https://alternategreen.com'), '/');
    }

    public static function apiPrefix(): string
    {
        $prefix = (string)Env::get('API_PREFIX', '/api/v1');
        return '/' . trim($prefix, '/');
    }

    public static function allowedCorsOrigins(): array
    {
        $raw = (string)Env::get('CORS_ALLOWED_ORIGINS', 'https://alternategreen.com,http://localhost:5173');
        return array_values(array_filter(array_map('trim', explode(',', $raw))));
    }

    public static function dbConfig(): array
    {
        return [
            'host'     => (string)Env::get('DB_HOST', '127.0.0.1'),
            'port'     => (int)Env::get('DB_PORT', 3306),
            'database' => (string)Env::get('DB_DATABASE', 'u123456789_alternategreen'),
            'username' => (string)Env::get('DB_USERNAME', 'u123456789_dbuser'),
            'password' => (string)Env::get('DB_PASSWORD', ''),
            'charset'  => (string)Env::get('DB_CHARSET', 'utf8mb4'),
        ];
    }

    public static function rateLimitConfig(): array
    {
        return [
            'enabled'       => (bool)Env::get('RATE_LIMIT_ENABLED', true),
            'max_requests'  => (int)Env::get('RATE_LIMIT_MAX_REQUESTS', 60),
            'decay_seconds' => (int)Env::get('RATE_LIMIT_DECAY_SECONDS', 60),
        ];
    }

    public static function mailConfig(): array
    {
        return [
            'enabled'       => (bool)Env::get('MAIL_ENABLED', false),
            'host'          => (string)Env::get('SMTP_HOST', 'smtp.hostinger.com'),
            'port'          => (int)Env::get('SMTP_PORT', 465),
            'encryption'    => (string)Env::get('SMTP_ENCRYPTION', 'ssl'),
            'username'      => (string)Env::get('SMTP_USERNAME', ''),
            'password'      => (string)Env::get('SMTP_PASSWORD', ''),
            'from_email'    => (string)Env::get('SMTP_FROM_EMAIL', 'notifications@alternategreen.com'),
            'from_name'     => (string)Env::get('SMTP_FROM_NAME', 'Alternate Green'),
            'admin_email'   => (string)Env::get('ADMIN_NOTIFICATION_EMAIL', 'enquiry@alternategreenproject.com'),
            'careers_email' => (string)Env::get('CAREERS_NOTIFICATION_EMAIL', 'enquiry@alternategreenproject.com'),
        ];
    }

    public static function storagePath(): string
    {
        $rel = (string)Env::get('STORAGE_PATH', 'storage');
        return dirname(__DIR__, 2) . '/' . trim($rel, '/');
    }
}
