<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class CategoryRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get all categories with article counts.
     */
    public function getAllCategories(): array
    {
        $sql = "SELECT c.id, c.name, c.slug, c.description, c.color, c.sort_order,
                       COUNT(DISTINCT a.id) AS article_count
                FROM categories c
                LEFT JOIN article_categories ac ON c.id = ac.category_id
                LEFT JOIN articles a ON ac.article_id = a.id AND a.status = 'published'
                GROUP BY c.id, c.name, c.slug, c.description, c.color, c.sort_order
                ORDER BY c.sort_order ASC, c.name ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute();
        $rows = $stmt->fetchAll();

        return array_map(function ($row) {
            return [
                'id'            => (int)$row['id'],
                'name'          => (string)$row['name'],
                'slug'          => (string)$row['slug'],
                'description'   => $row['description'] ?: null,
                'color'         => $row['color'] ?: '#21865A',
                'sort_order'    => (int)$row['sort_order'],
                'article_count' => (int)$row['article_count'],
            ];
        }, $rows);
    }
}
