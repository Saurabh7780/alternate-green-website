<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Exceptions\ApiException;
use App\Http\Request;
use App\Http\Response;

/**
 * Request Content-Type Verification Middleware
 */
class ContentTypeMiddleware implements MiddlewareInterface
{
    private const ALLOWED_CONTENT_TYPES = [
        'application/json',
        'application/x-www-form-urlencoded',
        'multipart/form-data',
    ];

    public function handle(Request $request, callable $next): Response
    {
        $method = $request->getMethod();
        if (in_array($method, ['POST', 'PUT', 'PATCH'], true)) {
            $contentType = $request->header('content-type', '');

            // Only enforce if request actually has payload
            $rawInput = file_get_contents('php://input');
            if (!empty($rawInput)) {
                $matched = false;
                foreach (self::ALLOWED_CONTENT_TYPES as $allowed) {
                    if (str_contains(strtolower($contentType), $allowed)) {
                        $matched = true;
                        break;
                    }
                }

                if (!$matched) {
                    throw new ApiException(
                        'Unsupported Media Type. Content-Type must be application/json.',
                        415,
                        'UNSUPPORTED_MEDIA_TYPE'
                    );
                }
            }
        }

        return $next($request);
    }
}
