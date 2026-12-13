<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class AuditScheduleRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Paginate audit schedules with filter criteria.
     */
    public function paginate(array $filters = [], int $page = 1, int $perPage = 20): array
    {
        $offset = ($page - 1) * $perPage;
        $where = [];
        $params = [];

        if (!empty($filters['project_id'])) {
            $where[] = 'a.project_id = :project_id';
            $params['project_id'] = (int)$filters['project_id'];
        }

        if (!empty($filters['status']) && $filters['status'] !== 'all') {
            $where[] = 'a.status = :status';
            $params['status'] = $filters['status'];
        }

        if (!empty($filters['audit_type']) && $filters['audit_type'] !== 'all') {
            $where[] = 'a.audit_type = :audit_type';
            $params['audit_type'] = $filters['audit_type'];
        }

        if (!empty($filters['lead_auditor_id'])) {
            $where[] = 'a.lead_auditor_id = :lead_auditor_id';
            $params['lead_auditor_id'] = (int)$filters['lead_auditor_id'];
        }

        if (!empty($filters['date_from'])) {
            $where[] = 'a.end_date >= :date_from';
            $params['date_from'] = $filters['date_from'];
        }

        if (!empty($filters['date_to'])) {
            $where[] = 'a.start_date <= :date_to';
            $params['date_to'] = $filters['date_to'];
        }

        if (!empty($filters['search'])) {
            $where[] = '(a.audit_title LIKE :search OR p.title LIKE :search OR p.project_code LIKE :search OR a.location LIKE :search)';
            $params['search'] = '%' . trim($filters['search']) . '%';
        }

        $whereClause = !empty($where) ? 'WHERE ' . implode(' AND ', $where) : '';

        // Total count
        $countSql = "SELECT COUNT(*) FROM audit_schedules a
                     JOIN carbon_projects p ON p.id = a.project_id
                     {$whereClause}";
        $countStmt = $this->pdo->prepare($countSql);
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        // Paginated records
        $sql = "SELECT a.*,
                       p.title AS project_title,
                       p.project_code,
                       p.applicable_program,
                       p.methodology_code,
                       p.current_stage AS project_stage,
                       o.legal_name AS organization_name,
                       u.name AS lead_auditor_name,
                       u.email AS lead_auditor_email
                FROM audit_schedules a
                JOIN carbon_projects p ON p.id = a.project_id
                LEFT JOIN client_organizations o ON o.id = p.client_organization_id
                LEFT JOIN admin_users u ON u.id = a.lead_auditor_id
                {$whereClause}
                ORDER BY a.start_date DESC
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
     * Find single audit schedule by ID.
     */
    public function findById(int $id): ?array
    {
        $sql = "SELECT a.*,
                       p.title AS project_title,
                       p.project_code,
                       p.applicable_program,
                       p.methodology_code,
                       p.current_stage AS project_stage,
                       o.id AS organization_id,
                       o.legal_name AS organization_name,
                       u.name AS lead_auditor_name,
                       u.email AS lead_auditor_email
                FROM audit_schedules a
                JOIN carbon_projects p ON p.id = a.project_id
                LEFT JOIN client_organizations o ON o.id = p.client_organization_id
                LEFT JOIN admin_users u ON u.id = a.lead_auditor_id
                WHERE a.id = :id
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        return $row ?: null;
    }

    /**
     * Create new audit schedule.
     */
    public function create(array $data): int
    {
        $sql = "INSERT INTO audit_schedules (
                    project_id, audit_title, audit_type, lead_auditor_id,
                    start_date, end_date, location, scope_objectives, status, meeting_notes
                ) VALUES (
                    :project_id, :audit_title, :audit_type, :lead_auditor_id,
                    :start_date, :end_date, :location, :scope_objectives, :status, :meeting_notes
                )";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([
            'project_id' => (int)$data['project_id'],
            'audit_title' => $data['audit_title'],
            'audit_type' => $data['audit_type'] ?? 'on_site',
            'lead_auditor_id' => (int)$data['lead_auditor_id'],
            'start_date' => $data['start_date'],
            'end_date' => $data['end_date'],
            'location' => $data['location'] ?? null,
            'scope_objectives' => $data['scope_objectives'] ?? '',
            'status' => $data['status'] ?? 'scheduled',
            'meeting_notes' => $data['meeting_notes'] ?? null,
        ]);

        return (int)$this->pdo->lastInsertId();
    }

    /**
     * Update audit schedule.
     */
    public function update(int $id, array $data): bool
    {
        $allowed = [
            'audit_title', 'audit_type', 'lead_auditor_id',
            'start_date', 'end_date', 'location', 'scope_objectives',
            'status', 'meeting_notes', 'reschedule_reason'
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

        $sql = "UPDATE audit_schedules SET " . implode(', ', $sets) . " WHERE id = :id";
        $stmt = $this->pdo->prepare($sql);
        return $stmt->execute($params);
    }

    /**
     * Delete an audit schedule.
     */
    public function delete(int $id): bool
    {
        $stmt = $this->pdo->prepare("DELETE FROM audit_schedules WHERE id = :id");
        return $stmt->execute(['id' => $id]);
    }

    /**
     * Get upcoming audits for a project or all projects (e.g. for calendar/widget).
     */
    public function getCalendarEvents(string $startDate, string $endDate, ?int $projectId = null): array
    {
        $where = ['a.start_date <= :endDate AND a.end_date >= :startDate'];
        $params = [
            'startDate' => $startDate,
            'endDate' => $endDate,
        ];

        if ($projectId !== null) {
            $where[] = 'a.project_id = :projectId';
            $params['projectId'] = $projectId;
        }

        $sql = "SELECT a.id, a.project_id, a.audit_title, a.audit_type, a.status,
                       a.start_date, a.end_date, a.location,
                       p.project_code, p.title AS project_title,
                       u.name AS lead_auditor_name
                FROM audit_schedules a
                JOIN carbon_projects p ON p.id = a.project_id
                LEFT JOIN admin_users u ON u.id = a.lead_auditor_id
                WHERE " . implode(' AND ', $where) . "
                ORDER BY a.start_date ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
