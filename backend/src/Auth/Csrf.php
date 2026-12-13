<?php

declare(strict_types=1);

namespace App\Auth;

/**
 * Cross-Site Request Forgery (CSRF) Guard
 * Generates cryptographically secure, constant-time verifiable session tokens.
 */
class Csrf
{
    private const SESSION_KEY = '_csrf_token';

    /**
     * Generate a new random 64-character hex token and persist in session.
     */
    public static function generateToken(): string
    {
        SessionManager::start();
        $token = bin2hex(random_bytes(32));
        $_SESSION[self::SESSION_KEY] = $token;
        return $token;
    }

    /**
     * Get active token or generate on demand.
     */
    public static function getToken(): string
    {
        SessionManager::start();
        if (empty($_SESSION[self::SESSION_KEY])) {
            return self::generateToken();
        }
        return (string)$_SESSION[self::SESSION_KEY];
    }

    /**
     * Constant-time verification of submitted token against session token.
     */
    public static function validateToken(?string $token): bool
    {
        SessionManager::start();

        if (empty($token) || empty($_SESSION[self::SESSION_KEY])) {
            return false;
        }

        return hash_equals((string)$_SESSION[self::SESSION_KEY], $token);
    }
}
