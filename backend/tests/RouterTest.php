<?php

declare(strict_types=1);

namespace App\Tests;

use App\Http\Request;
use App\Http\Response;
use App\Http\Router;

class RouterTest
{
    public static function run(): void
    {
        $router = new Router();

        $router->get('/api/v1/test', static fn() => Response::jsonSuccess(['hello' => 'world']));
        $router->get('/api/v1/items/{slug}', static function (Request $req) {
            return Response::jsonSuccess(['slug' => $req->param('slug')]);
        });

        // 1. Exact match dispatch
        $req1 = new Request('GET', '/api/v1/test');
        $res1 = $router->dispatch($req1);
        assert($res1->getStatusCode() === 200, 'Router exact match failed status code');
        assert($res1->getData()['data']['hello'] === 'world', 'Router exact match payload failed');

        // 2. Named parameter match dispatch
        $req2 = new Request('GET', '/api/v1/items/carbon-capture-2024');
        $res2 = $router->dispatch($req2);
        assert($res2->getStatusCode() === 200, 'Router parameter match failed status code');
        assert($res2->getData()['data']['slug'] === 'carbon-capture-2024', 'Router parameter extraction failed');

        // 3. Not found dispatch
        $req3 = new Request('GET', '/api/v1/nonexistent');
        $res3 = $router->dispatch($req3);
        assert($res3->getStatusCode() === 404, 'Router 404 handling failed');
        assert($res3->getData()['success'] === false, 'Router 404 envelope failed');

        echo "  [PASS] RouterTest: Route matching, parameter extraction & 404 handling validated.\n";
    }
}
