<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class StandardRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all standards with joined counts.
     */
    public function getAllStandards(array $filters = []): array
    {
        $sql = "SELECT s.*,
                       (SELECT COUNT(*) FROM assurance_methodologies m WHERE m.standard_id = s.id) AS methodologies_count,
                       (SELECT COUNT(*) FROM carbon_projects p WHERE p.applicable_program = s.name OR p.applicable_program = s.code) AS active_projects_count
                FROM assurance_standards s
                WHERE 1=1";
        $params = [];

        if (!empty($filters['status'])) {
            $sql .= " AND s.accreditation_status = :status";
            $params['status'] = $filters['status'];
        }

        if (!empty($filters['search'])) {
            $sql .= " AND (s.name LIKE :search OR s.code LIKE :search OR s.governing_body LIKE :search)";
            $params['search'] = '%' . trim($filters['search']) . '%';
        }

        $sql .= " ORDER BY s.id ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get a standard by ID with attached methodologies.
     */
    public function getStandardById(int $id): ?array
    {
        $stmt = $this->pdo->prepare("SELECT * FROM assurance_standards WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $std = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$std) {
            return null;
        }

        $mStmt = $this->pdo->prepare("SELECT * FROM assurance_methodologies WHERE standard_id = :sid ORDER BY code ASC");
        $mStmt->execute(['sid' => $id]);
        $std['methodologies'] = $mStmt->fetchAll(PDO::FETCH_ASSOC);

        return $std;
    }

    /**
     * List methodologies across standards with filtering.
     */
    public function getAllMethodologies(array $filters = []): array
    {
        $sql = "SELECT m.*,
                       s.code AS standard_code,
                       s.name AS standard_name,
                       s.governing_body,
                       (SELECT COUNT(*) FROM carbon_projects p WHERE p.methodology_code = m.code) AS active_projects_count
                FROM assurance_methodologies m
                JOIN assurance_standards s ON s.id = m.standard_id
                WHERE 1=1";
        $params = [];

        if (!empty($filters['standard_id'])) {
            $sql .= " AND m.standard_id = :standard_id";
            $params['standard_id'] = (int)$filters['standard_id'];
        }

        if (!empty($filters['sectoral_scope'])) {
            $sql .= " AND m.sectoral_scope = :scope";
            $params['scope'] = $filters['sectoral_scope'];
        }

        if (!empty($filters['status'])) {
            $sql .= " AND m.status = :status";
            $params['status'] = $filters['status'];
        }

        if (!empty($filters['search'])) {
            $sql .= " AND (m.code LIKE :search OR m.title LIKE :search OR m.applicability_summary LIKE :search)";
            $params['search'] = '%' . trim($filters['search']) . '%';
        }

        $sql .= " ORDER BY s.id ASC, m.code ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get single methodology by ID.
     */
    public function getMethodologyById(int $id): ?array
    {
        $sql = "SELECT m.*, s.code AS standard_code, s.name AS standard_name, s.governing_body
                FROM assurance_methodologies m
                JOIN assurance_standards s ON s.id = m.standard_id
                WHERE m.id = :id LIMIT 1";
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['id' => $id]);
        $res = $stmt->fetch(PDO::FETCH_ASSOC);

        return $res ?: null;
    }

    /**
     * Create standard record.
     */
    public function createStandard(array $data): int
    {
        $sql = "INSERT INTO assurance_standards (code, name, governing_body, accreditation_status, official_url, documentation_version, description)
                VALUES (:code, :name, :governing_body, :accreditation_status, :official_url, :documentation_version, :description)";
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([
            'code'                  => strtoupper(trim($data['code'])),
            'name'                  => trim($data['name']),
            'governing_body'        => trim($data['governing_body']),
            'accreditation_status'  => $data['accreditation_status'] ?? 'active',
            'official_url'          => $data['official_url'] ?? null,
            'documentation_version' => $data['documentation_version'] ?? null,
            'description'           => $data['description'] ?? null,
        ]);

        return (int)$this->pdo->lastInsertId();
    }

    /**
     * Create methodology record.
     */
    public function createMethodology(array $data): int
    {
        $sql = "INSERT INTO assurance_methodologies (standard_id, code, title, sectoral_scope, version, applicability_summary, monitoring_frequency, additionality_tool, baseline_approach, status, reference_url)
                VALUES (:standard_id, :code, :title, :sectoral_scope, :version, :applicability_summary, :monitoring_frequency, :additionality_tool, :baseline_approach, :status, :reference_url)";
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([
            'standard_id'           => (int)$data['standard_id'],
            'code'                  => strtoupper(trim($data['code'])),
            'title'                 => trim($data['title']),
            'sectoral_scope'        => trim($data['sectoral_scope']),
            'version'               => $data['version'] ?? '1.0',
            'applicability_summary' => $data['applicability_summary'] ?? null,
            'monitoring_frequency'  => $data['monitoring_frequency'] ?? 'Annual',
            'additionality_tool'    => $data['additionality_tool'] ?? null,
            'baseline_approach'     => $data['baseline_approach'] ?? null,
            'status'                => $data['status'] ?? 'active',
            'reference_url'         => $data['reference_url'] ?? null,
        ]);

        return (int)$this->pdo->lastInsertId();
    }
}
