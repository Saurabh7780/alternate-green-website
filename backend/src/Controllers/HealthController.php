<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Config\Database;
use App\Config\Env;
use App\Http\Request;
use App\Http\Response;

/**
 * Health Check Controller
 * Minimal, non-sensitive health endpoint indicating service liveness and database availability.
 */
class HealthController
{
    public function check(Request $request): Response
    {
        $dbConnected = Database::isConnected();

        $payload = [
            'status'      => $dbConnected ? 'ok' : 'degraded',
            'version'     => '1.0.0',
            'environment' => (string)Env::get('APP_ENV', 'production'),
            'services'    => [
                'api'      => 'healthy',
                'database' => $dbConnected ? 'connected' : 'disconnected',
            ],
        ];

        $statusCode = $dbConnected ? 200 : 503;
        return Response::jsonSuccess($payload, $statusCode);
    }
}
