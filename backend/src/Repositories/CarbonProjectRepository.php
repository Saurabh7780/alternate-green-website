<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class CarbonProjectRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get paginated carbon projects list with relational lookups.
     */
    public function all(array $filters = [], int $limit = 50, int $offset = 0): array
    {
        $where = ['1=1'];
        $params = [];

        if (!empty($filters['search'])) {
            $where[] = '(cp.project_code LIKE :search OR cp.title LIKE :search OR cp.country LIKE :search OR o.legal_name LIKE :search)';
            $params['search'] = '%' . $filters['search'] . '%';
        }

        if (!empty($filters['stage']) && $filters['stage'] !== 'all') {
            $where[] = 'cp.current_stage = :stage';
            $params['stage'] = $filters['stage'];
        }

        if (!empty($filters['program']) && $filters['program'] !== 'all') {
            $where[] = 'cp.applicable_program = :program';
            $params['program'] = $filters['program'];
        }

        if (!empty($filters['sector']) && $filters['sector'] !== 'all') {
            $where[] = 'cp.sector = :sector';
            $params['sector'] = $filters['sector'];
        }

        if (!empty($filters['service_type']) && $filters['service_type'] !== 'all') {
            $where[] = 'cp.service_type = :service_type';
            $params['service_type'] = $filters['service_type'];
        }

        if (!empty($filters['client_id'])) {
            $where[] = 'cp.client_organization_id = :client_id';
            $params['client_id'] = (int)$filters['client_id'];
        }

        if (!empty($filters['auditor_id'])) {
            $where[] = 'cp.lead_auditor_id = :auditor_id';
            $params['auditor_id'] = (int)$filters['auditor_id'];
        }

        $whereClause = implode(' AND ', $where);

        $sql = "SELECT cp.*,
                       o.legal_name AS organization_name,
                       o.country AS organization_country,
                       lead_user.name AS lead_auditor_name,
                       tech_user.name AS technical_reviewer_name,
                       pm_user.name AS project_manager_name,
                       (SELECT COUNT(*) FROM carbon_project_findings f WHERE f.project_id = cp.id AND f.status IN ('open', 'issued', 'pending_review', 'client_responded')) AS open_findings_count,
                       (SELECT COUNT(*) FROM carbon_project_documents d WHERE d.project_id = cp.id) AS document_count
                FROM carbon_projects cp
                LEFT JOIN client_organizations o ON o.id = cp.client_organization_id
                LEFT JOIN admin_users lead_user ON lead_user.id = cp.lead_auditor_id
                LEFT JOIN admin_users tech_user ON tech_user.id = cp.technical_reviewer_id
                LEFT JOIN admin_users pm_user ON pm_user.id = cp.project_manager_id
                WHERE {$whereClause}
                ORDER BY cp.created_at DESC
                LIMIT :limit OFFSET :offset";

        $stmt = $this->pdo->prepare($sql);
        foreach ($params as $k => $v) {
            $stmt->bindValue($k, $v);
        }
        $stmt->bindValue('limit', $limit, PDO::PARAM_INT);
        $stmt->bindValue('offset', $offset, PDO::PARAM_INT);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Total count matching filters.
     */
    public function countAll(array $filters = []): int
    {
        $where = ['1=1'];
        $params = [];

        if (!empty($filters['search'])) {
            $where[] = '(cp.project_code LIKE :search OR cp.title LIKE :search OR cp.country LIKE :search OR o.legal_name LIKE :search)';
            $params['search'] = '%' . $filters['search'] . '%';
        }

        if (!empty($filters['stage']) && $filters['stage'] !== 'all') {
            $where[] = 'cp.current_stage = :stage';
            $params['stage'] = $filters['stage'];
        }

        if (!empty($filters['program']) && $filters['program'] !== 'all') {
            $where[] = 'cp.applicable_program = :program';
            $params['program'] = $filters['program'];
        }

        if (!empty($filters['sector']) && $filters['sector'] !== 'all') {
            $where[] = 'cp.sector = :sector';
            $params['sector'] = $filters['sector'];
        }

        if (!empty($filters['service_type']) && $filters['service_type'] !== 'all') {
            $where[] = 'cp.service_type = :service_type';
            $params['service_type'] = $filters['service_type'];
        }

        if (!empty($filters['client_id'])) {
            $where[] = 'cp.client_organization_id = :client_id';
            $params['client_id'] = (int)$filters['client_id'];
        }

        if (!empty($filters['auditor_id'])) {
            $where[] = 'cp.lead_auditor_id = :auditor_id';
            $params['auditor_id'] = (int)$filters['auditor_id'];
        }

        $whereClause = implode(' AND ', $where);

        $sql = "SELECT COUNT(*)
                FROM carbon_projects cp
                LEFT JOIN client_organizations o ON o.id = cp.client_organization_id
                WHERE {$whereClause}";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);

        return (int)$stmt->fetchColumn();
    }

    /**
     * Find single carbon project by ID with rich relational metadata.
     */
    public function find(int $id): ?array
    {
        $sql = "SELECT cp.*,
                       o.legal_name AS organization_name,
                       o.country AS organization_country,
                       o.primary_contact_name AS client_contact_name,
                       o.primary_contact_email AS client_contact_email,
                       sm.code AS standard_code,
                       sm.title AS standard_title,
                       sm.official_url AS standard_url,
                       lead_user.name AS lead_auditor_name,
                       lead_user.email AS lead_auditor_email,
                       tech_user.name AS technical_reviewer_name,
                       tech_user.email AS technical_reviewer_email,
                       pm_user.name AS project_manager_name,
                       decision_user.name AS decision_maker_name
                FROM carbon_projects cp
                LEFT JOIN client_organizations o ON o.id = cp.client_organization_id
                LEFT JOIN standards_methodologies sm ON sm.id = cp.standard_id
                LEFT JOIN admin_users lead_user ON lead_user.id = cp.lead_auditor_id
                LEFT JOIN admin_users tech_user ON tech_user.id = cp.technical_reviewer_id
                LEFT JOIN admin_users pm_user ON pm_user.id = cp.project_manager_id
                LEFT JOIN admin_users decision_user ON decision_user.id = cp.decision_maker_id
                WHERE cp.id = :id
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['id' => $id]);
        $project = $stmt->fetch(PDO::FETCH_ASSOC);

        return $project ?: null;
    }

    /**
     * Auto-generate sequential project code.
     */
    public function generateProjectCode(string $serviceType): string
    {
        $prefix = ($serviceType === 'validation') ? 'AG-VAL' : 'AG-VER';
        $year = date('Y');

        $stmt = $this->pdo->query("SELECT MAX(id) FROM carbon_projects");
        $nextId = (int)$stmt->fetchColumn() + 1;

        return sprintf('%s-%s-%03d', $prefix, $year, $nextId);
    }

    /**
     * Create project and record initial intake in workflow history.
     */
    public function create(array $data, ?int $createdBy = null): int
    {
        if (empty($data['project_code'])) {
            $data['project_code'] = $this->generateProjectCode($data['service_type'] ?? 'verification');
        }

        $sql = "INSERT INTO carbon_projects (
                    project_code, title, client_organization_id, country, location,
                    sector, project_type, standard_id, applicable_program,
                    methodology_code, methodology_version, registry_reference,
                    service_type, monitoring_start, monitoring_end, project_manager_id,
                    lead_auditor_id, technical_reviewer_id, decision_maker_id,
                    current_stage, stage_status, description, target_ghg_reductions_tco2e
                ) VALUES (
                    :project_code, :title, :client_organization_id, :country, :location,
                    :sector, :project_type, :standard_id, :applicable_program,
                    :methodology_code, :methodology_version, :registry_reference,
                    :service_type, :monitoring_start, :monitoring_end, :project_manager_id,
                    :lead_auditor_id, :technical_reviewer_id, :decision_maker_id,
                    :current_stage, :stage_status, :description, :target_ghg_reductions_tco2e
                )";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([
            'project_code'                => $data['project_code'],
            'title'                       => $data['title'],
            'client_organization_id'      => (int)$data['client_organization_id'],
            'country'                     => $data['country'],
            'location'                    => $data['location'] ?? null,
            'sector'                      => $data['sector'],
            'project_type'                => $data['project_type'] ?? 'Afforestation / Reforestation',
            'standard_id'                 => !empty($data['standard_id']) ? (int)$data['standard_id'] : null,
            'applicable_program'          => $data['applicable_program'] ?? 'Verra VCS',
            'methodology_code'            => $data['methodology_code'] ?? 'VM0007',
            'methodology_version'         => $data['methodology_version'] ?? '1.0',
            'registry_reference'          => $data['registry_reference'] ?? null,
            'service_type'                => $data['service_type'] ?? 'verification',
            'monitoring_start'            => !empty($data['monitoring_start']) ? $data['monitoring_start'] : null,
            'monitoring_end'              => !empty($data['monitoring_end']) ? $data['monitoring_end'] : null,
            'project_manager_id'          => !empty($data['project_manager_id']) ? (int)$data['project_manager_id'] : null,
            'lead_auditor_id'             => !empty($data['lead_auditor_id']) ? (int)$data['lead_auditor_id'] : null,
            'technical_reviewer_id'       => !empty($data['technical_reviewer_id']) ? (int)$data['technical_reviewer_id'] : null,
            'decision_maker_id'           => !empty($data['decision_maker_id']) ? (int)$data['decision_maker_id'] : null,
            'current_stage'               => $data['current_stage'] ?? 'intake',
            'stage_status'                => $data['stage_status'] ?? 'in_progress',
            'description'                 => $data['description'] ?? null,
            'target_ghg_reductions_tco2e' => !empty($data['target_ghg_reductions_tco2e']) ? (float)$data['target_ghg_reductions_tco2e'] : null,
        ]);

        $projectId = (int)$this->pdo->lastInsertId();

        // Record initial history
        $this->recordWorkflowTransition(
            $projectId,
            'created',
            $data['current_stage'] ?? 'intake',
            'pending',
            $data['stage_status'] ?? 'in_progress',
            'Initial carbon project registration into Alternate Green assurance registry.',
            $createdBy
        );

        return $projectId;
    }

    /**
     * Update project attributes.
     */
    public function update(int $id, array $data): bool
    {
        $sql = "UPDATE carbon_projects SET
                    title = :title,
                    client_organization_id = :client_organization_id,
                    country = :country,
                    location = :location,
                    sector = :sector,
                    project_type = :project_type,
                    standard_id = :standard_id,
                    applicable_program = :applicable_program,
                    methodology_code = :methodology_code,
                    methodology_version = :methodology_version,
                    registry_reference = :registry_reference,
                    service_type = :service_type,
                    monitoring_start = :monitoring_start,
                    monitoring_end = :monitoring_end,
                    project_manager_id = :project_manager_id,
                    lead_auditor_id = :lead_auditor_id,
                    technical_reviewer_id = :technical_reviewer_id,
                    decision_maker_id = :decision_maker_id,
                    description = :description,
                    target_ghg_reductions_tco2e = :target_ghg_reductions_tco2e
                WHERE id = :id";

        $stmt = $this->pdo->prepare($sql);
        return $stmt->execute([
            'id'                          => $id,
            'title'                       => $data['title'],
            'client_organization_id'      => (int)$data['client_organization_id'],
            'country'                     => $data['country'],
            'location'                    => $data['location'] ?? null,
            'sector'                      => $data['sector'],
            'project_type'                => $data['project_type'] ?? 'Afforestation / Reforestation',
            'standard_id'                 => !empty($data['standard_id']) ? (int)$data['standard_id'] : null,
            'applicable_program'          => $data['applicable_program'] ?? 'Verra VCS',
            'methodology_code'            => $data['methodology_code'] ?? 'VM0007',
            'methodology_version'         => $data['methodology_version'] ?? '1.0',
            'registry_reference'          => $data['registry_reference'] ?? null,
            'service_type'                => $data['service_type'] ?? 'verification',
            'monitoring_start'            => !empty($data['monitoring_start']) ? $data['monitoring_start'] : null,
            'monitoring_end'              => !empty($data['monitoring_end']) ? $data['monitoring_end'] : null,
            'project_manager_id'          => !empty($data['project_manager_id']) ? (int)$data['project_manager_id'] : null,
            'lead_auditor_id'             => !empty($data['lead_auditor_id']) ? (int)$data['lead_auditor_id'] : null,
            'technical_reviewer_id'       => !empty($data['technical_reviewer_id']) ? (int)$data['technical_reviewer_id'] : null,
            'decision_maker_id'           => !empty($data['decision_maker_id']) ? (int)$data['decision_maker_id'] : null,
            'description'                 => $data['description'] ?? null,
            'target_ghg_reductions_tco2e' => !empty($data['target_ghg_reductions_tco2e']) ? (float)$data['target_ghg_reductions_tco2e'] : null,
        ]);
    }

    /**
     * Transition stage and write audit history.
     */
    public function transitionStage(int $id, string $toStage, string $toStatus, string $reason, ?int $userId = null): bool
    {
        $current = $this->find($id);
        if (!$current) {
            return false;
        }

        $fromStage = $current['current_stage'];
        $fromStatus = $current['stage_status'];

        $stmt = $this->pdo->prepare("UPDATE carbon_projects SET current_stage = :stage, stage_status = :status WHERE id = :id");
        $success = $stmt->execute([
            'stage'  => $toStage,
            'status' => $toStatus,
            'id'     => $id,
        ]);

        if ($success) {
            $this->recordWorkflowTransition($id, $fromStage, $toStage, $fromStatus, $toStatus, $reason, $userId);
        }

        return $success;
    }

    /**
     * Record workflow transition into audit history.
     */
    public function recordWorkflowTransition(
        int $projectId,
        string $fromStage,
        string $toStage,
        ?string $fromStatus,
        ?string $toStatus,
        string $reason,
        ?int $userId = null,
        ?array $metadata = null
    ): void {
        $sql = "INSERT INTO carbon_project_workflow_history (
                    project_id, from_stage, to_stage, from_status, to_status,
                    transitioned_by, reason, metadata
                ) VALUES (
                    :project_id, :from_stage, :to_stage, :from_status, :to_status,
                    :transitioned_by, :reason, :metadata
                )";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([
            'project_id'      => $projectId,
            'from_stage'      => $fromStage,
            'to_stage'        => $toStage,
            'from_status'     => $fromStatus,
            'to_status'       => $toStatus,
            'transitioned_by' => $userId,
            'reason'          => $reason,
            'metadata'        => $metadata ? json_encode($metadata) : null,
        ]);
    }

    /**
     * Get workflow history for a project.
     */
    public function getWorkflowHistory(int $projectId): array
    {
        $sql = "SELECT h.*, u.name AS user_name, u.role AS user_role
                FROM carbon_project_workflow_history h
                LEFT JOIN admin_users u ON u.id = h.transitioned_by
                WHERE h.project_id = :project_id
                ORDER BY h.created_at DESC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['project_id' => $projectId]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Assign team member to project.
     */
    public function assignTeam(int $projectId, string $roleField, ?int $userId): bool
    {
        $allowed = ['lead_auditor_id', 'technical_reviewer_id', 'decision_maker_id', 'project_manager_id'];
        if (!in_array($roleField, $allowed, true)) {
            return false;
        }

        $stmt = $this->pdo->prepare("UPDATE carbon_projects SET {$roleField} = :user_id WHERE id = :id");
        return $stmt->execute([
            'user_id' => $userId,
            'id'      => $projectId,
        ]);
    }
}
