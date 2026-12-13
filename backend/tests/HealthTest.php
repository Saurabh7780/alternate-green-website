<?php

declare(strict_types=1);

namespace App\Tests;

use App\Controllers\HealthController;
use App\Http\Request;

class HealthTest
{
    public static function run(): void
    {
        $controller = new HealthController();
        $request = new Request('GET', '/api/v1/health');
        $response = $controller->check($request);

        $data = $response->getData();

        // 1. Check standard envelope
        assert(isset($data['success']), 'Health response missing success field');
        assert(isset($data['status']), 'Health response missing status code field');
        assert(isset($data['timestamp']), 'Health response missing timestamp');
        assert(isset($data['data']['status']), 'Health response missing data.status');
        assert(isset($data['data']['version']), 'Health response missing data.version');
        assert(isset($data['data']['services']['api']), 'Health response missing api service state');

        // 2. Security leak audit: ensure no sensitive paths or credentials exist in payload
        $rawJson = json_encode($data);
        assert(!str_contains($rawJson, 'password'), 'Health response leaked password key');
        assert(!str_contains($rawJson, 'u123456789'), 'Health response leaked server username');
        assert(!str_contains($rawJson, 'C:\\'), 'Health response leaked internal filesystem path');

        echo "  [PASS] HealthTest: Minimal non-sensitive health response verified.\n";
    }
}
