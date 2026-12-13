<?php

declare(strict_types=1);

namespace App\Services;

use App\Exceptions\NotFoundException;
use App\Repositories\ArticleRepository;
use App\Utils\Paginator;

class ArticleService
{
    private ArticleRepository $repository;

    public function __construct(?ArticleRepository $repository = null)
    {
        $this->repository = $repository ?? new ArticleRepository();
    }

    public function listArticles(?string $category, ?string $search, int $page, int $perPage): array
    {
        $paginator = new Paginator($page, $perPage);
        $result = $this->repository->getPublishedArticles($category, $search, $paginator);

        // Update paginator with true total items
        $finalPaginator = new Paginator($page, $perPage, $result['total']);

        return [
            'items'      => $result['articles'],
            'pagination' => $finalPaginator->toArray(),
        ];
    }

    public function getArticleBySlug(string $slug): array
    {
        $article = $this->repository->findBySlug($slug);
        if (!$article) {
            throw new NotFoundException("Article with slug '{$slug}' not found or unpublished.");
        }
        return $article;
    }
}
