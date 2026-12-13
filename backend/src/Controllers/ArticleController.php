<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Http\Request;
use App\Http\Response;
use App\Services\ArticleService;

class ArticleController
{
    private ArticleService $service;

    public function __construct(?ArticleService $service = null)
    {
        $this->service = $service ?? new ArticleService();
    }

    /**
     * List published articles (supports search, category filter, and pagination).
     */
    public function index(Request $request): Response
    {
        // Support direct ?slug= query param for existing frontend compatibility
        $directSlug = $request->query('slug');
        if (!empty($directSlug)) {
            $article = $this->service->getArticleBySlug((string)$directSlug);
            return Response::jsonSuccess($article);
        }

        $category = $request->query('category');
        $search = $request->query('search');
        $page = (int)$request->query('page', 1);
        $perPage = (int)$request->query('per_page', 12);

        $result = $this->service->listArticles($category, $search, $page, $perPage);
        return Response::jsonSuccess($result['items'], 200, ['pagination' => $result['pagination']]);
    }

    /**
     * Get single article by path parameter /api/v1/articles/{slug}
     */
    public function show(Request $request): Response
    {
        $slug = (string)$request->param('slug', $request->query('slug', ''));
        $article = $this->service->getArticleBySlug($slug);
        return Response::jsonSuccess($article);
    }
}
