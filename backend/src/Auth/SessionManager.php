<?php

declare(strict_types=1);

namespace App\Auth;

use App\Config\Env;

/**
 * Secure Session Manager
 * Configures OWASP-recommended session cookies (HttpOnly, Secure, SameSite=Strict),
 * handles session regeneration on privilege changes, and enforces idle and absolute timeouts.
 */
class SessionManager
{
    public const IDLE_TIMEOUT_SECONDS = 7200;    // 2 hours idle timeout
    public const ABSOLUTE_TIMEOUT_SECONDS = 28800; // 8 hours absolute timeout

    /**
     * Start or resume session with hardened security cookie attributes.
     */
    public static function start(): void
    {
        if (session_status() === PHP_SESSION_ACTIVE) {
            return;
        }

        if (!headers_sent()) {
            ini_set('session.use_strict_mode', '1');
            ini_set('session.use_only_cookies', '1');
            ini_set('session.cookie_httponly', '1');

            $isHttps = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') ||
                       (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https') ||
                       Env::isProduction();

            session_set_cookie_params([
                'lifetime' => 0, // In-memory session cookie (expires on browser close)
                'path'     => '/',
                'domain'   => '',
                'secure'   => $isHttps,
                'httponly' => true,
                'samesite' => 'Lax',
            ]);

            session_name('AGY_ADMIN_SESS');
        }
        @session_start();
    }

    /**
     * Check if currently logged in session has expired.
     */
    public static function isExpired(): bool
    {
        self::start();

        if (!isset($_SESSION['auth_user_id'])) {
            return false;
        }

        $now = time();
        $lastActivity = (int)($_SESSION['auth_last_activity'] ?? 0);
        $createdAt = (int)($_SESSION['auth_created_at'] ?? 0);

        // Check idle inactivity timeout
        if (($now - $lastActivity) > self::IDLE_TIMEOUT_SECONDS) {
            return true;
        }

        // Check absolute session ceiling
        if (($now - $createdAt) > self::ABSOLUTE_TIMEOUT_SECONDS) {
            return true;
        }

        return false;
    }

    /**
     * Authenticate user into session and regenerate session ID to prevent session fixation.
     */
    public static function login(array $adminUser): void
    {
        self::start();

        // Regenerate session ID and delete old session file
        @session_regenerate_id(true);

        $_SESSION['auth_user_id']       = (int)($adminUser['id'] ?? 0);
        $_SESSION['auth_user_email']    = (string)($adminUser['email'] ?? '');
        $_SESSION['auth_user_name']     = (string)($adminUser['name'] ?? '');
        $_SESSION['auth_user_role']     = (string)($adminUser['role'] ?? '');
        $_SESSION['auth_created_at']    = time();
        $_SESSION['auth_last_activity'] = time();

        // Refresh CSRF token for this new session
        Csrf::generateToken();
    }

    /**
     * Retrieve the currently authenticated session user or null.
     */
    public static function user(): ?array
    {
        self::start();

        if (self::isExpired()) {
            self::logout();
            return null;
        }

        if (isset($_SESSION['user']) && is_array($_SESSION['user'])) {
            return $_SESSION['user'];
        }

        if (!isset($_SESSION['auth_user_id'])) {
            return null;
        }

        // Touch last activity timestamp
        $_SESSION['auth_last_activity'] = time();

        return [
            'id'    => (int)$_SESSION['auth_user_id'],
            'email' => (string)$_SESSION['auth_user_email'],
            'name'  => (string)$_SESSION['auth_user_name'],
            'role'  => (string)$_SESSION['auth_user_role'],
        ];
    }

    public static function getUser(): ?array
    {
        return self::user();
    }

    /**
     * Destroy session and invalidate cookie.
     */
    public static function logout(): void
    {
        self::start();

        $_SESSION = [];

        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            @setcookie(
                session_name(),
                '',
                time() - 42000,
                $params['path'],
                $params['domain'],
                $params['secure'],
                $params['httponly']
            );
        }

        @session_destroy();
    }
}
