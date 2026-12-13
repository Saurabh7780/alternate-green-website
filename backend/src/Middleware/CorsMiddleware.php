<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Config\AppConfig;
use App\Http\Request;
use App\Http\Response;

/**
 * Strict Origin CORS Middleware
 * Restricts cross-origin requests exclusively to whitelisted domains configured in .env.
 */
class CorsMiddleware implements MiddlewareInterface
{
    public function handle(Request $request, callable $next): Response
    {
        $origin = $request->header('origin');
        $allowedOrigins = AppConfig::allowedCorsOrigins();

        $isAllowed = false;
        $matchedOrigin = '';

        if (!empty($origin)) {
            foreach ($allowedOrigins as $allowed) {
                if (rtrim($origin, '/') === rtrim($allowed, '/')) {
                    $isAllowed = true;
                    $matchedOrigin = $origin;
                    break;
                }
            }
        }

        // Handle preflight OPTIONS request
        if ($request->getMethod() === 'OPTIONS') {
            if ($isAllowed) {
                return Response::empty(204, [
                    'Access-Control-Allow-Origin'      => $matchedOrigin,
                    'Access-Control-Allow-Credentials' => 'true',
                    'Access-Control-Allow-Methods'     => 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
                    'Access-Control-Allow-Headers'     => 'Content-Type, Authorization, X-Requested-With, X-CSRF-Token',
                    'Access-Control-Max-Age'           => '86400',
                    'Vary'                             => 'Origin',
                ]);
            }
            return Response::empty(204);
        }

        /** @var Response $response */
        $response = $next($request);

        if ($isAllowed) {
            $response->withHeader('Access-Control-Allow-Origin', $matchedOrigin);
            $response->withHeader('Access-Control-Allow-Credentials', 'true');
            $response->withHeader('Vary', 'Origin');
        }

        return $response;
    }
}
