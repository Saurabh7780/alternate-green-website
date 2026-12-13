<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Http\Request;
use App\Http\Response;
use App\Services\ContactService;

class ContactController
{
    private ContactService $service;

    public function __construct(?ContactService $service = null)
    {
        $this->service = $service ?? new ContactService();
    }

    public function submit(Request $request): Response
    {
        $result = $this->service->processInquiry($request->body(), $request->getIp());
        return Response::jsonSuccess($result, 201);
    }
}
