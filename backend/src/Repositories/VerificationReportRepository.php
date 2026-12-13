<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use App\Exceptions\ValidationException;
use PDO;

class VerificationReportRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Paginate verification and validation reports.
     */
    public function paginate(array $filters = [], int $page = 1, int $perPage = 20): array
    {
        $offset = ($page - 1) * $perPage;
        $where = [];
        $params = [];

        if (!empty($filters['project_id'])) {
            $where[] = 'vr.project_id = :project_id';
            $params['project_id'] = (int)$filters['project_id'];
        }

        if (!empty($filters['report_type']) && $filters['report_type'] !== 'all') {
            $where[] = 'vr.report_type = :report_type';
            $params['report_type'] = $filters['report_type'];
        }

        if (!empty($filters['status']) && $filters['status'] !== 'all') {
            $where[] = 'vr.status = :status';
            $params['status'] = $filters['status'];
        }

        if (!empty($filters['decision_statement']) && $filters['decision_statement'] !== 'all') {
            $where[] = 'vr.decision_statement = :decision_statement';
            $params['decision_statement'] = $filters['decision_statement'];
        }

        if (!empty($filters['search'])) {
            $where[] = '(vr.report_number LIKE :search OR p.title LIKE :search OR p.project_code LIKE :search OR vr.decision_rationale LIKE :search)';
            $params['search'] = '%' . trim($filters['search']) . '%';
        }

        $whereClause = !empty($where) ? 'WHERE ' . implode(' AND ', $where) : '';

        // Total count
        $countSql = "SELECT COUNT(*) FROM verification_reports vr
                     JOIN carbon_projects p ON p.id = vr.project_id
                     {$whereClause}";
        $countStmt = $this->pdo->prepare($countSql);
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        // Paginated records
        $sql = "SELECT vr.*,
                       p.title AS project_title,
                       p.project_code,
                       p.applicable_program,
                       p.methodology_code,
                       p.current_stage AS project_stage,
                       p.monitoring_start,
                       p.monitoring_end,
                       p.target_ghg_reductions_tco2e,
                       o.legal_name AS organization_name,
                       u.name AS signatory_name,
                       u.email AS signatory_email
                FROM verification_reports vr
                JOIN carbon_projects p ON p.id = vr.project_id
                LEFT JOIN client_organizations o ON o.id = p.client_organization_id
                LEFT JOIN admin_users u ON u.id = vr.signatory_id
                {$whereClause}
                ORDER BY vr.id DESC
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
     * Find single verification report by ID.
     */
    public function findById(int $id): ?array
    {
        $sql = "SELECT vr.*,
                       p.title AS project_title,
                       p.project_code,
                       p.applicable_program,
                       p.methodology_code,
                       p.current_stage AS project_stage,
                       p.monitoring_start,
                       p.monitoring_end,
                       p.target_ghg_reductions_tco2e,
                       p.lead_auditor_id,
                       o.id AS organization_id,
                       o.legal_name AS organization_name,
                       u.name AS signatory_name,
                       u.email AS signatory_email,
                       la.name AS lead_auditor_name
                FROM verification_reports vr
                JOIN carbon_projects p ON p.id = vr.project_id
                LEFT JOIN client_organizations o ON o.id = p.client_organization_id
                LEFT JOIN admin_users u ON u.id = vr.signatory_id
                LEFT JOIN admin_users la ON la.id = p.lead_auditor_id
                WHERE vr.id = :id
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        return $row ?: null;
    }

    /**
     * Generate sequential Report Number (e.g. AG-VR-2026-003 or AG-VAL-2026-001).
     */
    public function generateReportNumber(string $reportType): string
    {
        $prefix = match ($reportType) {
            'validation' => 'AG-VAL',
            'combined'   => 'AG-VVR',
            default      => 'AG-VR',
        };

        $year = date('Y');

        $stmt = $this->pdo->prepare("SELECT COUNT(*) FROM verification_reports WHERE report_number LIKE :pattern");
        $stmt->execute(['pattern' => "{$prefix}-{$year}-%"]);
        $count = (int)$stmt->fetchColumn();

        return sprintf('%s-%s-%03d', $prefix, $year, $count + 1);
    }

    /**
     * Create verification report draft.
     */
    public function create(array $data): int
    {
        $projectId = (int)$data['project_id'];
        $reportType = $data['report_type'] ?? 'verification';
        $reportNumber = !empty($data['report_number'])
            ? trim($data['report_number'])
            : $this->generateReportNumber($reportType);

        $sql = "INSERT INTO verification_reports (
                    project_id, report_type, report_number, version,
                    status, decision_statement, decision_rationale,
                    verified_ghg_reductions_tco2e, signatory_id
                ) VALUES (
                    :project_id, :report_type, :report_number, :version,
                    :status, :decision_statement, :decision_rationale,
                    :verified_ghg_reductions_tco2e, :signatory_id
                )";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([
            'project_id'                    => $projectId,
            'report_type'                   => $reportType,
            'report_number'                 => $reportNumber,
            'version'                       => $data['version'] ?? '1.0',
            'status'                        => $data['status'] ?? 'draft',
            'decision_statement'            => $data['decision_statement'] ?? 'positive_opinion',
            'decision_rationale'            => $data['decision_rationale'] ?? '',
            'verified_ghg_reductions_tco2e' => isset($data['verified_ghg_reductions_tco2e']) ? (float)$data['verified_ghg_reductions_tco2e'] : null,
            'signatory_id'                  => !empty($data['signatory_id']) ? (int)$data['signatory_id'] : null,
        ]);

        return (int)$this->pdo->lastInsertId();
    }

    /**
     * Update verification report draft.
     */
    public function update(int $id, array $data): bool
    {
        $allowed = [
            'report_type', 'version', 'status', 'decision_statement',
            'decision_rationale', 'verified_ghg_reductions_tco2e', 'signatory_id', 'file_path'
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

        $sql = "UPDATE verification_reports SET " . implode(', ', $sets) . " WHERE id = :id";
        $stmt = $this->pdo->prepare($sql);
        return $stmt->execute($params);
    }

    /**
     * Formally issue Verification Report / Decision Statement.
     * NON-BYPASSABLE VVB DECISION GATE: Major CARs block positive opinions!
     */
    public function issueReport(
        int $id,
        string $decisionStatement,
        string $decisionRationale,
        ?float $verifiedTco2e,
        int $signatoryId
    ): bool {
        $report = $this->findById($id);
        if (!$report) {
            return false;
        }

        $projectId = (int)$report['project_id'];

        // NON-BYPASSABLE GATEKEEPER CHECK: Open Major CARs
        if ($decisionStatement === 'positive_opinion') {
            $gateStmt = $this->pdo->prepare("SELECT COUNT(*) FROM carbon_project_findings 
                WHERE project_id = :pid 
                  AND status != 'closed' 
                  AND severity IN ('critical', 'major')");
            $gateStmt->execute(['pid' => $projectId]);
            $openMajorCount = (int)$gateStmt->fetchColumn();

            if ($openMajorCount > 0) {
                throw new ValidationException(
                    ['decision_statement' => "VVB Governance Gate Violation: Cannot issue Positive Assurance Opinion. Project #{$projectId} still has {$openMajorCount} open Major Corrective Action Request(s). All Major CARs must be closed before positive report issuance."],
                    'Non-bypassable VVB decision gate failure.'
                );
            }
        }

        $sql = "UPDATE verification_reports SET
                    decision_statement = :decision_statement,
                    decision_rationale = :decision_rationale,
                    verified_ghg_reductions_tco2e = :verified_tco2e,
                    signatory_id = :signatory_id,
                    status = 'issued',
                    issued_at = CURRENT_TIMESTAMP
                WHERE id = :id";

        $stmt = $this->pdo->prepare($sql);
        $res = $stmt->execute([
            'id'                 => $id,
            'decision_statement' => $decisionStatement,
            'decision_rationale' => $decisionRationale,
            'verified_tco2e'     => $verifiedTco2e,
            'signatory_id'       => $signatoryId,
        ]);

        if ($res) {
            // Update carbon project stage
            $projSql = "UPDATE carbon_projects SET current_stage = 'report_issuance', stage_status = 'approved' WHERE id = :pid";
            $projStmt = $this->pdo->prepare($projSql);
            $projStmt->execute(['pid' => $projectId]);
        }

        return $res;
    }

    /**
     * Delete report (if draft).
     */
    public function delete(int $id): bool
    {
        $stmt = $this->pdo->prepare("DELETE FROM verification_reports WHERE id = :id");
        return $stmt->execute(['id' => $id]);
    }
}
