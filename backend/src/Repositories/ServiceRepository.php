<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class ServiceRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get all published services ordered by sort_order.
     */
    public function getPublishedServices(): array
    {
        $sql = "SELECT id, slug, title, badge, summary, icon_name,
                       steps, standards, faqs, sort_order
                FROM services
                WHERE status = 'published'
                ORDER BY sort_order ASC, id ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute();
        $rows = $stmt->fetchAll();

        return array_map(function ($row) {
            return [
                'id'        => (int)$row['id'],
                'slug'      => (string)$row['slug'],
                'title'     => (string)$row['title'],
                'badge'     => $row['badge'] ?: null,
                'summary'   => (string)$row['summary'],
                'icon_name' => $row['icon_name'] ?: null,
                'steps'     => is_string($row['steps']) ? json_decode($row['steps'], true) : ($row['steps'] ?? []),
                'standards' => is_string($row['standards']) ? json_decode($row['standards'], true) : ($row['standards'] ?? []),
                'faqs'      => is_string($row['faqs']) ? json_decode($row['faqs'], true) : ($row['faqs'] ?? []),
                'sort_order'=> (int)$row['sort_order'],
            ];
        }, $rows);
    }

    /**
     * Find single published service by slug.
     */
    public function findBySlug(string $slug): ?array
    {
        $sql = "SELECT id, slug, title, badge, summary, icon_name,
                       steps, standards, faqs, seo_title, seo_description, sort_order
                FROM services
                WHERE slug = :slug AND status = 'published'
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['slug' => $slug]);
        $row = $stmt->fetch();

        if (!$row) {
            return null;
        }

        return [
            'id'              => (int)$row['id'],
            'slug'            => (string)$row['slug'],
            'title'           => (string)$row['title'],
            'badge'           => $row['badge'] ?: null,
            'summary'         => (string)$row['summary'],
            'icon_name'       => $row['icon_name'] ?: null,
            'steps'           => is_string($row['steps']) ? json_decode($row['steps'], true) : ($row['steps'] ?? []),
            'standards'       => is_string($row['standards']) ? json_decode($row['standards'], true) : ($row['standards'] ?? []),
            'faqs'            => is_string($row['faqs']) ? json_decode($row['faqs'], true) : ($row['faqs'] ?? []),
            'seo_title'       => $row['seo_title'] ?: null,
            'seo_description' => $row['seo_description'] ?: null,
            'sort_order'      => (int)$row['sort_order'],
        ];
    }
}
