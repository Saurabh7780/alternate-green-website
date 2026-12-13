<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class NavigationRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get active navigation items, optionally filtered by menu location.
     */
    public function getActiveItems(?string $menuLocation = null): array
    {
        $sql = "SELECT id, parent_id, menu_location, label, url, target, sort_order
                FROM navigation_items
                WHERE is_active = 1";

        $params = [];
        if (!empty($menuLocation)) {
            $sql .= " AND menu_location = :menu_location";
            $params['menu_location'] = $menuLocation;
        }

        $sql .= " ORDER BY sort_order ASC, id ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        $items = $stmt->fetchAll();

        return array_map(function ($item) {
            return [
                'id'            => (int)$item['id'],
                'parent_id'     => $item['parent_id'] !== null ? (int)$item['parent_id'] : null,
                'menu_location' => (string)$item['menu_location'],
                'label'         => (string)$item['label'],
                'url'           => (string)$item['url'],
                'target'        => (string)$item['target'],
                'sort_order'    => (int)$item['sort_order'],
            ];
        }, $items);
    }
}
