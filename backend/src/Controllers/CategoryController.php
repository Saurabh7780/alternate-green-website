<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Http\Request;
use App\Http\Response;
use App\Repositories\CategoryRepository;

class CategoryController
{
    private CategoryRepository $repository;

    public function __construct(?CategoryRepository $repository = null)
    {
        $this->repository = $repository ?? new CategoryRepository();
    }

    /**
     * List all categories.
     */
    public function index(Request $request): Response
    {
        $categories = $this->repository->getAllCategories();
        return Response::jsonSuccess($categories);
    }
}
