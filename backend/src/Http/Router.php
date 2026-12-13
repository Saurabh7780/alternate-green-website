<?php

declare(strict_types=1);

namespace App\Http;

use App\Config\Env;
use App\Exceptions\ApiException;
use App\Exceptions\NotFoundException;
use App\Middleware\MiddlewareInterface;
use App\Utils\Logger;
use PDOException;
use Throwable;

/**
 * Explicit REST API Router
 * Supports explicit route definitions, named parameters ({slug}, {id}), middleware pipelines, and centralized error handling.
 */
class Router
{
    private array $routes = [];
    private array $globalMiddlewares = [];

    /**
     * Add global middleware executed on every request.
     */
    public function use(MiddlewareInterface $middleware): self
    {
        $this->globalMiddlewares[] = $middleware;
        return $this;
    }

    public function get(string $pattern, callable|array $handler, array $middlewares = []): self
    {
        return $this->addRoute('GET', $pattern, $handler, $middlewares);
    }

    public function post(string $pattern, callable|array $handler, array $middlewares = []): self
    {
        return $this->addRoute('POST', $pattern, $handler, $middlewares);
    }

    public function put(string $pattern, callable|array $handler, array $middlewares = []): self
    {
        return $this->addRoute('PUT', $pattern, $handler, $middlewares);
    }

    public function patch(string $pattern, callable|array $handler, array $middlewares = []): self
    {
        return $this->addRoute('PATCH', $pattern, $handler, $middlewares);
    }

    public function delete(string $pattern, callable|array $handler, array $middlewares = []): self
    {
        return $this->addRoute('DELETE', $pattern, $handler, $middlewares);
    }

    public function options(string $pattern, callable|array $handler, array $middlewares = []): self
    {
        return $this->addRoute('OPTIONS', $pattern, $handler, $middlewares);
    }

    private function addRoute(string $method, string $pattern, callable|array $handler, array $middlewares): self
    {
        $this->routes[] = [
            'method'      => strtoupper($method),
            'pattern'     => '/' . trim($pattern, '/'),
            'handler'     => $handler,
            'middlewares' => $middlewares,
        ];
        return $this;
    }

    /**
     * Dispatch incoming request through middleware pipeline to matched route handler.
     */
    public function dispatch(Request $request): Response
    {
        try {
            $pipeline = $this->buildPipeline($request);
            return $pipeline($request);
        } catch (ApiException $e) {
            Logger::warning('API Exception: ' . $e->getMessage(), [
                'code'    => $e->getErrorCode(),
                'status'  => $e->getCode(),
                'path'    => $request->getPath(),
                'details' => $e->getDetails(),
            ]);
            return Response::jsonError(
                $e->getMessage(),
                $e->getErrorCode(),
                $e->getCode() ?: 400,
                $e->getDetails()
            );
        } catch (PDOException $e) {
            Logger::error('Database Error: ' . $e->getMessage(), [
                'path' => $request->getPath(),
            ]);
            $msg = Env::isDebug() ? $e->getMessage() : 'A database error occurred. Please try again later.';
            return Response::jsonError($msg, 'DATABASE_ERROR', 500);
        } catch (Throwable $e) {
            Logger::error('Unhandled Server Exception: ' . $e->getMessage(), [
                'file'  => $e->getFile(),
                'line'  => $e->getLine(),
                'trace' => Env::isDebug() ? $e->getTraceAsString() : null,
            ]);
            $msg = Env::isDebug() ? $e->getMessage() : 'An unexpected server error occurred.';
            $details = Env::isDebug() ? ['file' => $e->getFile(), 'line' => $e->getLine()] : [];
            return Response::jsonError($msg, 'INTERNAL_SERVER_ERROR', 500, $details);
        }
    }

    /**
     * Assemble middleware pipeline terminating in the controller action.
     */
    private function buildPipeline(Request $request): callable
    {
        $match = $this->matchRoute($request);
        if (!$match) {
            // Check for preflight OPTIONS on unmatched path
            if ($request->getMethod() === 'OPTIONS') {
                return static fn() => Response::empty(204);
            }
            throw new NotFoundException("Route '{$request->getPath()}' with method '{$request->getMethod()}' not found.");
        }

        $request->setParams($match['params']);
        $allMiddlewares = array_merge($this->globalMiddlewares, $match['route']['middlewares']);
        $handler = $match['route']['handler'];

        // Terminal handler that calls the controller
        $terminal = function (Request $req) use ($handler): Response {
            if (is_array($handler)) {
                [$class, $method] = $handler;
                $controller = is_string($class) ? new $class() : $class;
                $res = $controller->$method($req);
            } else {
                $res = $handler($req);
            }

            if ($res instanceof Response) {
                return $res;
            }

            return Response::jsonSuccess($res);
        };

        // Wrap middlewares in reverse order (onion architecture)
        return array_reduce(
            array_reverse($allMiddlewares),
            static function (callable $next, MiddlewareInterface $mw) {
                return static fn(Request $req): Response => $mw->handle($req, $next);
            },
            $terminal
        );
    }

    /**
     * Match request path against registered route definitions.
     */
    private function matchRoute(Request $request): ?array
    {
        $reqMethod = $request->getMethod();
        $reqPath = $request->getPath();

        foreach ($this->routes as $route) {
            if ($route['method'] !== $reqMethod && $route['method'] !== 'ANY') {
                continue;
            }

            $pattern = $route['pattern'];
            // Convert {param} into named regex capture groups
            $regex = preg_replace('/\{([a-zA-Z0-9_]+)\}/', '(?P<$1>[^/]+)', $pattern);
            $regex = '#^' . $regex . '$#';

            if (preg_match($regex, $reqPath, $matches)) {
                $params = [];
                foreach ($matches as $k => $v) {
                    if (is_string($k)) {
                        $params[$k] = $v;
                    }
                }
                return ['route' => $route, 'params' => $params];
            }
        }

        return null;
    }
}
