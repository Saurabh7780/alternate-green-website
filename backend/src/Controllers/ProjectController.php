<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Exceptions\NotFoundException;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\ProjectRepository;
use App\Utils\Paginator;

class ProjectController
{
    private ProjectRepository $repository;

    public function __construct(?ProjectRepository $repository = null)
    {
        $this->repository = $repository ?? new ProjectRepository();
    }

    /**
     * List published projects.
     */
    public function index(Request $request): Response
    {
        // Support direct ?slug= query param if present
        $directSlug = $request->query('slug');
        if (!empty($directSlug)) {
            return $this->show($request);
        }

        $category = $request->query('category');
        $page = (int)$request->query('page', 1);
        $perPage = (int)$request->query('per_page', 24);

        $paginator = new Paginator($page, $perPage);
        $projects = $this->repository->getAllProjects($category, $paginator);

        return Response::jsonSuccess($projects);
    }

    /**
     * Show single published project by slug.
     */
    public function show(Request $request): Response
    {
        $slug = (string)$request->param('slug', $request->query('slug', ''));
        if (empty($slug)) {
            throw new NotFoundException("Project slug is required.");
        }

        $project = $this->repository->findBySlug($slug);
        if (!$project) {
            throw new NotFoundException("Project '{$slug}' not found or is unpublished.");
        }

        return Response::jsonSuccess($project);
    }
}
