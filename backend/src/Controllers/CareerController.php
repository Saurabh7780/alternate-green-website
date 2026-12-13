<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Exceptions\NotFoundException;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\CareerRepository;

class CareerController
{
    private CareerRepository $repository;

    public function __construct(?CareerRepository $repository = null)
    {
        $this->repository = $repository ?? new CareerRepository();
    }

    /**
     * List open job vacancies.
     */
    public function index(Request $request): Response
    {
        $sector = $request->query('sector');
        $location = $request->query('location');

        $openings = $this->repository->getActiveOpenings(
            !empty($sector) ? (string)$sector : null,
            !empty($location) ? (string)$location : null
        );

        return Response::jsonSuccess($openings);
    }

    /**
     * Show single open job vacancy by slug.
     */
    public function show(Request $request): Response
    {
        $slug = (string)$request->param('slug', $request->query('slug', ''));
        if (empty($slug)) {
            throw new NotFoundException("Job slug is required.");
        }

        $job = $this->repository->findBySlug($slug);
        if (!$job) {
            throw new NotFoundException("Job vacancy '{$slug}' not found or is closed.");
        }

        return Response::jsonSuccess($job);
    }

    /**
     * Submit candidate application for an open job opening.
     */
    public function apply(Request $request): Response
    {
        $service = new \App\Services\CareerService($this->repository);
        $body = $request->body();

        // Support path param /api/v1/jobs/{id}/apply
        $pathId = $request->param('id');
        if (!empty($pathId) && empty($body['job_opening_id'])) {
            $body['job_opening_id'] = (int)$pathId;
        }

        $result = $service->processApplication($body, $_FILES, $request->getIp());
        return Response::jsonSuccess($result, 201);
    }
}
