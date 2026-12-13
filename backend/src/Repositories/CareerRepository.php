<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class CareerRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get open job postings, with optional sector and location filters.
     */
    public function getActiveOpenings(?string $sector = null, ?string $location = null): array
    {
        $sql = "SELECT id, slug, title, sector, location, employment_type AS type,
                       description, requirements, benefits, application_deadline, sort_order
                FROM job_openings
                WHERE status = 'open'
                  AND (application_deadline IS NULL OR application_deadline >= CURRENT_DATE)";

        $params = [];
        if (!empty($sector)) {
            $sql .= " AND LOWER(sector) = :sector";
            $params['sector'] = strtolower($sector);
        }

        if (!empty($location)) {
            $sql .= " AND LOWER(location) LIKE :location";
            $params['location'] = '%' . strtolower($location) . '%';
        }

        $sql .= " ORDER BY sort_order ASC, id ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll();
    }

    /**
     * Find single open job posting by slug.
     */
    public function findBySlug(string $slug): ?array
    {
        $sql = "SELECT id, slug, title, sector, location, employment_type AS type,
                       description, requirements, benefits, application_deadline,
                       status, created_at, updated_at
                FROM job_openings
                WHERE slug = :slug AND status = 'open'
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['slug' => $slug]);
        $row = $stmt->fetch();

        return $row ?: null;
    }
}
