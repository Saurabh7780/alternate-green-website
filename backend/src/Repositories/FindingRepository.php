<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class FindingRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Paginate findings with multi-criteria filtering.
     */
    public function paginate(array $filters = [], int $page = 1, int $perPage = 20): array
    {
        $offset = ($page - 1) * $perPage;
        $where = [];
        $params = [];

        if (!empty($filters['project_id'])) {
            $where[] = 'f.project_id = :project_id';
            $params['project_id'] = (int)$filters['project_id'];
        }

        if (!empty($filters['category']) && $filters['category'] !== 'all') {
            $where[] = 'f.category = :category';
            $params['category'] = $filters['category'];
        }

        if (!empty($filters['severity']) && $filters['severity'] !== 'all') {
            $where[] = 'f.severity = :severity';
            $params['severity'] = $filters['severity'];
        }

        if (!empty($filters['status']) && $filters['status'] !== 'all') {
            $where[] = 'f.status = :status';
            $params['status'] = $filters['status'];
        }

        if (!empty($filters['search'])) {
            $where[] = '(f.finding_code LIKE :search OR f.description LIKE :search OR f.standard_reference LIKE :search OR p.title LIKE :search OR p.project_code LIKE :search)';
            $params['search'] = '%' . trim($filters['search']) . '%';
        }

        $whereClause = !empty($where) ? 'WHERE ' . implode(' AND ', $where) : '';

        // Total count
        $countSql = "SELECT COUNT(*) FROM carbon_project_findings f
                     JOIN carbon_projects p ON p.id = f.project_id
                     {$whereClause}";
        $countStmt = $this->pdo->prepare($countSql);
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        // Data query
        $sql = "SELECT f.*,
                       p.title AS project_title,
                       p.project_code,
                       p.applicable_program,
                       p.methodology_code,
                       p.current_stage AS project_stage,
                       o.legal_name AS organization_name,
                       cu.name AS creator_name,
                       cl_u.name AS closed_by_name
                FROM carbon_project_findings f
                JOIN carbon_projects p ON p.id = f.project_id
                LEFT JOIN client_organizations o ON o.id = p.client_organization_id
                LEFT JOIN admin_users cu ON cu.id = f.created_by
                LEFT JOIN admin_users cl_u ON cl_u.id = f.closed_by
                {$whereClause}
                ORDER BY CASE 
                    WHEN f.status IN ('issued', 'client_responded', 'clarification_needed') THEN 1 
                    ELSE 2 
                END ASC, f.due_date ASC, f.id DESC
                LIMIT :limit OFFSET :offset";

        $stmt = $this->pdo->prepare($sql);
        foreach ($params as $key => $val) {
            $stmt->bindValue($key, $val);
        }
        $stmt->bindValue(':limit', $perPage, PDO::PARAM_INT);
        $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
        $stmt->execute();

        return [
            'data' => $stmt->fetchAll(PDO::FETCH_ASSOC),
            'total' => $total,
            'page' => $page,
            'per_page' => $perPage,
            'last_page' => (int)ceil($total / max(1, $perPage)),
        ];
    }

    /**
     * Find single finding by ID.
     */
    public function findById(int $id): ?array
    {
        $sql = "SELECT f.*,
                       p.title AS project_title,
                       p.project_code,
                       p.applicable_program,
                       p.methodology_code,
                       p.current_stage AS project_stage,
                       o.id AS organization_id,
                       o.legal_name AS organization_name,
                       cu.name AS creator_name,
                       cl_u.name AS closed_by_name
                FROM carbon_project_findings f
                JOIN carbon_projects p ON p.id = f.project_id
                LEFT JOIN client_organizations o ON o.id = p.client_organization_id
                LEFT JOIN admin_users cu ON cu.id = f.created_by
                LEFT JOIN admin_users cl_u ON cl_u.id = f.closed_by
                WHERE f.id = :id
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        return $row ?: null;
    }

    /**
     * Generate sequential finding code (e.g. CAR-01, CL-02) if not specified.
     */
    public function generateNextCode(int $projectId, string $category): string
    {
        $category = strtoupper($category);
        $prefix = in_array($category, ['CAR', 'CL', 'FAR', 'NIR'], true) ? $category : 'CAR';

        $stmt = $this->pdo->prepare("SELECT COUNT(*) FROM carbon_project_findings WHERE project_id = :project_id AND category = :category");
        $stmt->execute([
            'project_id' => $projectId,
            'category' => $prefix,
        ]);
        $count = (int)$stmt->fetchColumn();

        return sprintf('%s-%02d', $prefix, $count + 1);
    }

    /**
     * Create finding.
     */
    public function create(array $data): int
    {
        $category = strtoupper($data['category'] ?? 'CAR');
        $findingCode = !empty($data['finding_code']) 
            ? trim($data['finding_code']) 
            : $this->generateNextCode((int)$data['project_id'], $category);

        $sql = "INSERT INTO carbon_project_findings (
                    project_id, finding_code, category, standard_reference,
                    description, evidence_reference, severity, status,
                    due_date, created_by
                ) VALUES (
                    :project_id, :finding_code, :category, :standard_reference,
                    :description, :evidence_reference, :severity, :status,
                    :due_date, :created_by
                )";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([
            'project_id' => (int)$data['project_id'],
            'finding_code' => $findingCode,
            'category' => $category,
            'standard_reference' => $data['standard_reference'],
            'description' => $data['description'],
            'evidence_reference' => $data['evidence_reference'] ?? null,
            'severity' => $data['severity'] ?? 'major',
            'status' => $data['status'] ?? 'issued',
            'due_date' => $data['due_date'],
            'created_by' => $data['created_by'] ?? null,
        ]);

        return (int)$this->pdo->lastInsertId();
    }

    /**
     * Update finding details.
     */
    public function update(int $id, array $data): bool
    {
        $allowed = [
            'category', 'standard_reference', 'description',
            'evidence_reference', 'severity', 'status', 'due_date',
            'reviewer_comments', 'closure_rationale'
        ];

        $sets = [];
        $params = ['id' => $id];

        foreach ($allowed as $field) {
            if (array_key_exists($field, $data)) {
                $sets[] = "`{$field}` = :{$field}";
                $params[$field] = $data[$field];
            }
        }

        if (empty($sets)) {
            return false;
        }

        $sql = "UPDATE carbon_project_findings SET " . implode(', ', $sets) . " WHERE id = :id";
        $stmt = $this->pdo->prepare($sql);
        return $stmt->execute($params);
    }

    /**
     * Record client corrective action response.
     */
    public function recordClientResponse(int $id, string $clientResponse, ?int $userId = null): bool
    {
        $sql = "UPDATE carbon_project_findings SET
                    client_response = :client_response,
                    response_submitted_at = CURRENT_TIMESTAMP,
                    response_submitted_by = :user_id,
                    status = 'client_responded'
                WHERE id = :id";

        $stmt = $this->pdo->prepare($sql);
        return $stmt->execute([
            'id' => $id,
            'client_response' => $clientResponse,
            'user_id' => $userId,
        ]);
    }

    /**
     * Review client response & transition finding status (close / request clarification).
     */
    public function reviewFinding(
        int $id,
        string $decision, // 'close', 'clarify', 'reject'
        ?string $comments,
        ?string $closureRationale,
        int $auditorId
    ): bool {
        if ($decision === 'close' || $decision === 'accepted') {
            $sql = "UPDATE carbon_project_findings SET
                        status = 'closed',
                        reviewer_comments = :comments,
                        closure_rationale = :rationale,
                        closed_by = :closed_by,
                        closed_at = CURRENT_TIMESTAMP
                    WHERE id = :id";

            $stmt = $this->pdo->prepare($sql);
            return $stmt->execute([
                'id' => $id,
                'comments' => $comments,
                'rationale' => $closureRationale ?? 'Auditor accepted corrective response and verified objective evidence.',
                'closed_by' => $auditorId,
            ]);
        } elseif ($decision === 'clarify' || $decision === 'clarification_needed') {
            $sql = "UPDATE carbon_project_findings SET
                        status = 'clarification_needed',
                        reviewer_comments = :comments
                    WHERE id = :id";

            $stmt = $this->pdo->prepare($sql);
            return $stmt->execute([
                'id' => $id,
                'comments' => $comments,
            ]);
        } else {
            // Reopen / Return to issued
            $sql = "UPDATE carbon_project_findings SET
                        status = 'issued',
                        reviewer_comments = :comments
                    WHERE id = :id";

            $stmt = $this->pdo->prepare($sql);
            return $stmt->execute([
                'id' => $id,
                'comments' => $comments,
            ]);
        }
    }

    /**
     * Get aggregate statistics of findings for a project.
     */
    public function getSummaryByProject(int $projectId): array
    {
        $sql = "SELECT
                    COUNT(*) AS total_findings,
                    SUM(CASE WHEN category = 'CAR' THEN 1 ELSE 0 END) AS car_count,
                    SUM(CASE WHEN category = 'CL' THEN 1 ELSE 0 END) AS cl_count,
                    SUM(CASE WHEN category = 'FAR' THEN 1 ELSE 0 END) AS far_count,
                    SUM(CASE WHEN category = 'NIR' THEN 1 ELSE 0 END) AS nir_count,
                    SUM(CASE WHEN status = 'closed' THEN 1 ELSE 0 END) AS closed_count,
                    SUM(CASE WHEN status != 'closed' THEN 1 ELSE 0 END) AS open_count,
                    SUM(CASE WHEN status != 'closed' AND severity IN ('critical', 'major') THEN 1 ELSE 0 END) AS open_major_count,
                    SUM(CASE WHEN status != 'closed' AND due_date < CURDATE() THEN 1 ELSE 0 END) AS overdue_count
                FROM carbon_project_findings
                WHERE project_id = :project_id";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['project_id' => $projectId]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        return [
            'total_findings' => (int)($row['total_findings'] ?? 0),
            'car_count' => (int)($row['car_count'] ?? 0),
            'cl_count' => (int)($row['cl_count'] ?? 0),
            'far_count' => (int)($row['far_count'] ?? 0),
            'nir_count' => (int)($row['nir_count'] ?? 0),
            'closed_count' => (int)($row['closed_count'] ?? 0),
            'open_count' => (int)($row['open_count'] ?? 0),
            'open_major_count' => (int)($row['open_major_count'] ?? 0),
            'overdue_count' => (int)($row['overdue_count'] ?? 0),
        ];
    }

    /**
     * Delete a finding.
     */
    public function delete(int $id): bool
    {
        $stmt = $this->pdo->prepare("DELETE FROM carbon_project_findings WHERE id = :id");
        return $stmt->execute(['id' => $id]);
    }
}
