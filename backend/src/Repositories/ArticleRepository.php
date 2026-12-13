<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use App\Utils\Paginator;
use PDO;

/**
 * Article & Editorial Content Repository (PDO)
 */
class ArticleRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get paginated articles with optional category and search filters.
     */
    public function getPublishedArticles(?string $category = null, ?string $search = null, ?Paginator $paginator = null): array
    {
        $where = ["a.status = 'published'"];
        $params = [];

        if (!empty($category) && strtolower($category) !== 'all') {
            $where[] = 'LOWER(c.slug) = :category';
            $params['category'] = strtolower($category);
        }

        if (!empty($search)) {
            $where[] = '(LOWER(a.title) LIKE :search OR LOWER(a.excerpt) LIKE :search)';
            $params['search'] = '%' . strtolower($search) . '%';
        }

        $whereClause = implode(' AND ', $where);

        // Count total for paginator
        $countSql = "SELECT COUNT(DISTINCT a.id) 
                     FROM articles a 
                     LEFT JOIN article_categories ac ON a.id = ac.article_id AND ac.is_primary = 1
                     LEFT JOIN categories c ON ac.category_id = c.id 
                     WHERE {$whereClause}";
        $countStmt = $this->pdo->prepare($countSql);
        $countStmt->execute($params);
        $totalItems = (int)$countStmt->fetchColumn();

        $offset = $paginator ? $paginator->getOffset() : 0;
        $limit = $paginator ? $paginator->getPerPage() : 12;

        $sql = "SELECT a.id, a.slug, a.title, c.name AS category, a.badge,
                       a.excerpt, a.published_at, a.read_time AS readTime,
                       a.cover_image_url AS image, a.image_caption AS imageCaption, a.tags,
                       a.author_name, a.author_role, a.author_avatar, a.author_bio,
                       a.created_at, a.updated_at
                FROM articles a
                LEFT JOIN article_categories ac ON a.id = ac.article_id AND ac.is_primary = 1
                LEFT JOIN categories c ON ac.category_id = c.id
                WHERE {$whereClause}
                ORDER BY a.published_at DESC, a.created_at DESC
                LIMIT :limit OFFSET :offset";

        $stmt = $this->pdo->prepare($sql);
        foreach ($params as $k => $v) {
            $stmt->bindValue($k, $v);
        }
        $stmt->bindValue('limit', $limit, PDO::PARAM_INT);
        $stmt->bindValue('offset', $offset, PDO::PARAM_INT);
        $stmt->execute();

        $rows = $stmt->fetchAll();
        $articles = [];
        foreach ($rows as $row) {
            $articles[] = $this->formatArticleSummary($row);
        }

        return [
            'articles' => $articles,
            'total'    => $totalItems,
        ];
    }

    /**
     * Find single published article by slug.
     */
    public function findBySlug(string $slug): ?array
    {
        $sql = "SELECT a.*, c.name AS category_name
                FROM articles a
                LEFT JOIN article_categories ac ON a.id = ac.article_id AND ac.is_primary = 1
                LEFT JOIN categories c ON ac.category_id = c.id
                WHERE a.slug = :slug AND a.status = 'published'
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['slug' => $slug]);
        $row = $stmt->fetch();

        if (!$row) {
            return null;
        }

        return $this->formatArticleFull($row);
    }

    private function formatArticleSummary(array $row): array
    {
        $dateFormatted = !empty($row['published_at']) 
            ? date('M j, Y', strtotime((string)$row['published_at'])) 
            : date('M j, Y', strtotime((string)$row['created_at']));

        return [
            'id'           => (string)$row['slug'],
            'slug'         => (string)$row['slug'],
            'title'        => (string)$row['title'],
            'category'     => (string)($row['category'] ?? 'General'),
            'badge'        => $row['badge'] ?: null,
            'published'    => true,
            'excerpt'      => (string)$row['excerpt'],
            'author'       => [
                'name'   => (string)$row['author_name'],
                'role'   => (string)$row['author_role'],
                'avatar' => (string)$row['author_avatar'],
            ],
            'date'         => $dateFormatted,
            'readTime'     => (string)($row['readTime'] ?? '6 min read'),
            'image'        => (string)($row['image'] ?? ''),
            'imageCaption' => $row['imageCaption'] ?: null,
            'tags'         => is_string($row['tags']) ? json_decode($row['tags'], true) : ($row['tags'] ?? []),
        ];
    }

    private function formatArticleFull(array $row): array
    {
        $dateFormatted = !empty($row['published_at']) 
            ? date('M j, Y', strtotime((string)$row['published_at'])) 
            : date('M j, Y', strtotime((string)$row['created_at']));

        $updatedFormatted = !empty($row['updated_at']) 
            ? date('M j, Y', strtotime((string)$row['updated_at'])) 
            : $dateFormatted;

        return [
            'id'             => (string)$row['slug'],
            'slug'           => (string)$row['slug'],
            'title'          => (string)$row['title'],
            'category'       => (string)($row['category_name'] ?? 'General'),
            'badge'          => $row['badge'] ?: null,
            'published'      => true,
            'excerpt'        => (string)$row['excerpt'],
            'body'           => (string)($row['body'] ?? ''),
            'author'         => [
                'name'   => (string)$row['author_name'],
                'role'   => (string)$row['author_role'],
                'avatar' => (string)$row['author_avatar'],
                'bio'    => (string)($row['author_bio'] ?? ''),
            ],
            'date'           => $dateFormatted,
            'updatedDate'    => $updatedFormatted,
            'readTime'       => (string)($row['read_time'] ?? '6 min read'),
            'image'          => (string)($row['cover_image_url'] ?? ''),
            'imageCaption'   => $row['image_caption'] ?: null,
            'tags'           => is_string($row['tags']) ? json_decode($row['tags'], true) : ($row['tags'] ?? []),
            'seoTitle'       => $row['seo_title'] ?: null,
            'seoDescription' => $row['seo_description'] ?: null,
            'toc'            => is_string($row['toc']) ? json_decode($row['toc'], true) : ($row['toc'] ?? []),
            'sections'       => is_string($row['sections']) ? json_decode($row['sections'], true) : ($row['sections'] ?? []),
            'relatedSlugs'   => is_string($row['related_slugs']) ? json_decode($row['related_slugs'], true) : ($row['related_slugs'] ?? []),
        ];
    }
}
