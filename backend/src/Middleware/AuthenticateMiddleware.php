<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Auth\SessionManager;
use App\Exceptions\UnauthorizedException;
use App\Http\Request;
use App\Http\Response;

/**
 * Authentication Guard Middleware
 * Validates active PHP session, verifies expiry timestamps, and attaches user to the request.
 */
class AuthenticateMiddleware implements MiddlewareInterface
{
    public function handle(Request $request, callable $next): Response
    {
        if (SessionManager::isExpired()) {
            SessionManager::logout();
            throw new UnauthorizedException('Session has expired. Please log in again.', ['expired' => true]);
        }

        $user = SessionManager::user();
        if ($user === null) {
            throw new UnauthorizedException('Authentication required to access this resource.');
        }

        $request->setUser($user);

        return $next($request);
    }
}
