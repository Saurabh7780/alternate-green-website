<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use App\Utils\Paginator;
use PDO;

class ProjectRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get published projects, filterable by category.
     */
    public function getAllProjects(?string $category = null, ?Paginator $paginator = null): array
    {
        $where = ["status = 'published'"];
        $params = [];

        if (!empty($category) && strtolower($category) !== 'all') {
            $where[] = "LOWER(category) = :category";
            $params['category'] = strtolower($category);
        }

        $whereClause = implode(' AND ', $where);

        $sql = "SELECT id, title, slug, category, country, applicable_standards AS standard,
                       impact_metrics AS reduction, project_description AS description,
                       methodology, image_url AS image, is_featured, sort_order
                FROM projects
                WHERE {$whereClause}
                ORDER BY sort_order ASC, id ASC";

        if ($paginator !== null) {
            $sql .= " LIMIT :limit OFFSET :offset";
        }

        $stmt = $this->pdo->prepare($sql);
        foreach ($params as $k => $v) {
            $stmt->bindValue($k, $v);
        }

        if ($paginator !== null) {
            $stmt->bindValue('limit', $paginator->getPerPage(), PDO::PARAM_INT);
            $stmt->bindValue('offset', $paginator->getOffset(), PDO::PARAM_INT);
        }

        $stmt->execute();
        return $stmt->fetchAll();
    }

    /**
     * Find single published project by slug.
     */
    public function findBySlug(string $slug): ?array
    {
        $sql = "SELECT id, title, slug, category, country, applicable_standards AS standard,
                       impact_metrics AS reduction, project_description AS description,
                       methodology, image_url AS image, is_featured, sort_order, published_at
                FROM projects
                WHERE slug = :slug AND status = 'published'
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['slug' => $slug]);
        $row = $stmt->fetch();

        return $row ?: null;
    }
}
