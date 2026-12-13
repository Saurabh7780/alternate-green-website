<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Exceptions\NotFoundException;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\PageRepository;

class PageController
{
    private PageRepository $repository;

    public function __construct(?PageRepository $repository = null)
    {
        $this->repository = $repository ?? new PageRepository();
    }

    /**
     * Show single published page and its active blocks.
     */
    public function show(Request $request): Response
    {
        $slug = (string)$request->param('slug', $request->query('slug', ''));
        if (empty($slug)) {
            throw new NotFoundException("Page slug is required.");
        }

        $page = $this->repository->findPublishedPageWithBlocks($slug);
        if (!$page) {
            throw new NotFoundException("Page '{$slug}' not found or is unpublished.");
        }

        return Response::jsonSuccess($page);
    }
}
