<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Auth\Rbac;
use App\Exceptions\ApiException;
use App\Exceptions\UnauthorizedException;
use App\Http\Request;
use App\Http\Response;

/**
 * Role-Based Authorization Guard Middleware
 * Evaluates whether authenticated session role possesses the required permission.
 */
class AuthorizeMiddleware implements MiddlewareInterface
{
    private string $permission;

    public function __construct(string $permission)
    {
        $this->permission = $permission;
    }

    public function handle(Request $request, callable $next): Response
    {
        $user = $request->user();
        if ($user === null) {
            throw new UnauthorizedException('Authentication required.');
        }

        $role = (string)($user['role'] ?? '');
        if (!Rbac::can($role, $this->permission)) {
            throw new ApiException(
                'Access denied. Insufficient permissions for this action.',
                403,
                'FORBIDDEN',
                ['required_permission' => $this->permission, 'user_role' => $role]
            );
        }

        return $next($request);
    }
}
