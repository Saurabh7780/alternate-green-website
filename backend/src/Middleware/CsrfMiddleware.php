<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Auth\Csrf;
use App\Auth\SessionManager;
use App\Exceptions\ApiException;
use App\Http\Request;
use App\Http\Response;

/**
 * CSRF Guard Middleware
 * Enforces valid session CSRF tokens on state-changing requests (POST, PUT, PATCH, DELETE).
 */
class CsrfMiddleware implements MiddlewareInterface
{
    private const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS'];

    public function handle(Request $request, callable $next): Response
    {
        $method = $request->getMethod();
        if (in_array($method, self::SAFE_METHODS, true)) {
            return $next($request);
        }

        // If no active session user, CSRF is not applicable (e.g. unauthenticated public contact forms)
        $user = SessionManager::user();
        if ($user === null) {
            return $next($request);
        }

        // Extract token from header or body
        $token = $request->header('x-csrf-token') ?? $request->body('_csrf_token');

        if (empty($token) || !Csrf::validateToken((string)$token)) {
            throw new ApiException(
                'Invalid or missing CSRF token. Please refresh the page and try again.',
                403,
                'CSRF_TOKEN_INVALID'
            );
        }

        return $next($request);
    }
}
