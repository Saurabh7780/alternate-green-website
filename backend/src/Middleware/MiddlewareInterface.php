<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Http\Request;
use App\Http\Response;

interface MiddlewareInterface
{
    /**
     * Process an incoming request and return a Response or delegate to the next handler.
     *
     * @param Request $request
     * @param callable $next callable(Request): Response
     * @return Response
     */
    public function handle(Request $request, callable $next): Response;
}
