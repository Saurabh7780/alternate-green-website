<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Http\Request;
use App\Http\Response;
use App\Services\NewsletterService;

class NewsletterController
{
    private NewsletterService $service;

    public function __construct(?NewsletterService $service = null)
    {
        $this->service = $service ?? new NewsletterService();
    }

    public function subscribe(Request $request): Response
    {
        $result = $this->service->subscribe($request->body(), $request->getIp());
        return Response::jsonSuccess($result, 201);
    }
}
