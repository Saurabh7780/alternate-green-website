<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Http\Request;
use App\Http\Response;
use App\Repositories\NavigationRepository;

class NavigationController
{
    private NavigationRepository $repository;

    public function __construct(?NavigationRepository $repository = null)
    {
        $this->repository = $repository ?? new NavigationRepository();
    }

    /**
     * List active navigation items.
     */
    public function index(Request $request): Response
    {
        $location = $request->query('location', $request->query('menu_location'));
        $items = $this->repository->getActiveItems(!empty($location) ? (string)$location : null);

        return Response::jsonSuccess($items);
    }
}
