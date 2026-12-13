<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Exceptions\NotFoundException;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\ServiceRepository;

class ServiceController
{
    private ServiceRepository $repository;

    public function __construct(?ServiceRepository $repository = null)
    {
        $this->repository = $repository ?? new ServiceRepository();
    }

    /**
     * List published services.
     */
    public function index(Request $request): Response
    {
        $directSlug = $request->query('slug');
        if (!empty($directSlug)) {
            return $this->show($request);
        }

        $services = $this->repository->getPublishedServices();
        return Response::jsonSuccess($services);
    }

    /**
     * Show single published service by slug.
     */
    public function show(Request $request): Response
    {
        $slug = (string)$request->param('slug', $request->query('slug', ''));
        if (empty($slug)) {
            throw new NotFoundException("Service slug is required.");
        }

        $service = $this->repository->findBySlug($slug);
        if (!$service) {
            throw new NotFoundException("Service '{$slug}' not found or is unpublished.");
        }

        return Response::jsonSuccess($service);
    }
}
