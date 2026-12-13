<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use App\Exceptions\ValidationException;
use PDO;

class TechnicalReviewRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Paginate technical reviews.
     */
    public function paginate(array $filters = [], int $page = 1, int $perPage = 20): array
    {
        $offset = ($page - 1) * $perPage;
        $where = [];
        $params = [];

        if (!empty($filters['project_id'])) {
            $where[] = 'tr.project_id = :project_id';
            $params['project_id'] = (int)$filters['project_id'];
        }

        if (!empty($filters['reviewer_id'])) {
            $where[] = 'tr.reviewer_id = :reviewer_id';
            $params['reviewer_id'] = (int)$filters['reviewer_id'];
        }

        if (!empty($filters['status']) && $filters['status'] !== 'all') {
            $where[] = 'tr.status = :status';
            $params['status'] = $filters['status'];
        }

        if (!empty($filters['search'])) {
            $where[] = '(p.title LIKE :search OR p.project_code LIKE :search OR u.name LIKE :search)';
            $params['search'] = '%' . trim($filters['search']) . '%';
        }

        $whereClause = !empty($where) ? 'WHERE ' . implode(' AND ', $where) : '';

        // Total count
        $countSql = "SELECT COUNT(*) FROM technical_reviews tr
                     JOIN carbon_projects p ON p.id = tr.project_id
                     {$whereClause}";
        $countStmt = $this->pdo->prepare($countSql);
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        // Paginated query
        $sql = "SELECT tr.*,
                       p.title AS project_title,
                       p.project_code,
                       p.applicable_program,
                       p.methodology_code,
                       p.current_stage AS project_stage,
                       p.lead_auditor_id,
                       o.legal_name AS organization_name,
                       u.name AS reviewer_name,
                       u.email AS reviewer_email,
                       la.name AS lead_auditor_name
                FROM technical_reviews tr
                JOIN carbon_projects p ON p.id = tr.project_id
                LEFT JOIN client_organizations o ON o.id = p.client_organization_id
                LEFT JOIN admin_users u ON u.id = tr.reviewer_id
                LEFT JOIN admin_users la ON la.id = p.lead_auditor_id
                {$whereClause}
                ORDER BY tr.id DESC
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
     * Find single technical review record.
     */
    public function findById(int $id): ?array
    {
        $sql = "SELECT tr.*,
                       p.title AS project_title,
                       p.project_code,
                       p.applicable_program,
                       p.methodology_code,
                       p.current_stage AS project_stage,
                       p.lead_auditor_id,
                       o.id AS organization_id,
                       o.legal_name AS organization_name,
                       u.name AS reviewer_name,
                       u.email AS reviewer_email,
                       la.name AS lead_auditor_name
                FROM technical_reviews tr
                JOIN carbon_projects p ON p.id = tr.project_id
                LEFT JOIN client_organizations o ON o.id = p.client_organization_id
                LEFT JOIN admin_users u ON u.id = tr.reviewer_id
                LEFT JOIN admin_users la ON la.id = p.lead_auditor_id
                WHERE tr.id = :id
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($row && !empty($row['checklist_data'])) {
            $row['checklist_data'] = json_decode($row['checklist_data'], true);
        }

        return $row ?: null;
    }

    /**
     * Create / Assign a Technical Review.
     * Enforces ISO 14065 Segregation of Duties: Reviewer != Lead Auditor.
     */
    public function create(array $data): int
    {
        $projectId = (int)$data['project_id'];
        $reviewerId = (int)$data['reviewer_id'];

        // Segregation of Duties Check
        $stmtCheck = $this->pdo->prepare("SELECT lead_auditor_id, project_code FROM carbon_projects WHERE id = :id");
        $stmtCheck->execute(['id' => $projectId]);
        $project = $stmtCheck->fetch(PDO::FETCH_ASSOC);

        if ($project && (int)$project['lead_auditor_id'] === $reviewerId) {
            throw new ValidationException(
                ['reviewer_id' => 'Segregation of Duties Violation: The assigned Lead Auditor cannot conduct the Independent Technical Review for project ' . $project['project_code']],
                'Segregation of duties violation.'
            );
        }

        // Determine review round
        $stmtRound = $this->pdo->prepare("SELECT COALESCE(MAX(review_round), 0) + 1 FROM technical_reviews WHERE project_id = :pid");
        $stmtRound->execute(['pid' => $projectId]);
        $nextRound = (int)$stmtRound->fetchColumn();

        $checklistData = isset($data['checklist_data']) && is_array($data['checklist_data'])
            ? json_encode($data['checklist_data'])
            : null;

        $sql = "INSERT INTO technical_reviews (
                    project_id, reviewer_id, review_round, status,
                    conflict_of_interest_cleared, conflict_notes, checklist_data,
                    review_summary
                ) VALUES (
                    :project_id, :reviewer_id, :review_round, :status,
                    :conflict_of_interest_cleared, :conflict_notes, :checklist_data,
                    :review_summary
                )";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([
            'project_id'                   => $projectId,
            'reviewer_id'                  => $reviewerId,
            'review_round'                 => $nextRound,
            'status'                       => $data['status'] ?? 'assigned',
            'conflict_of_interest_cleared' => !empty($data['conflict_of_interest_cleared']) ? 1 : 0,
            'conflict_notes'               => $data['conflict_notes'] ?? null,
            'checklist_data'               => $checklistData,
            'review_summary'               => $data['review_summary'] ?? null,
        ]);

        return (int)$this->pdo->lastInsertId();
    }

    /**
     * Update technical review data / checklist.
     */
    public function update(int $id, array $data): bool
    {
        $allowed = [
            'status', 'conflict_of_interest_cleared', 'conflict_notes',
            'checklist_data', 'review_summary', 'rejection_reason'
        ];

        $sets = [];
        $params = ['id' => $id];

        foreach ($allowed as $field) {
            if (array_key_exists($field, $data)) {
                $val = $data[$field];
                if ($field === 'checklist_data' && is_array($val)) {
                    $val = json_encode($val);
                } elseif ($field === 'conflict_of_interest_cleared') {
                    $val = !empty($val) ? 1 : 0;
                }
                $sets[] = "`{$field}` = :{$field}";
                $params[$field] = $val;
            }
        }

        if (empty($sets)) {
            return false;
        }

        $sql = "UPDATE technical_reviews SET " . implode(', ', $sets) . " WHERE id = :id";
        $stmt = $this->pdo->prepare($sql);
        return $stmt->execute($params);
    }

    /**
     * Sign off on a technical review.
     * Enforces Conflict of Interest declaration and decision validity.
     */
    public function signOff(
        int $id,
        string $decision, // 'approved', 'revisions_requested', 'rejected'
        ?string $summary,
        ?string $rejectionReason,
        bool $conflictCleared,
        ?string $conflictNotes,
        int $reviewerId
    ): bool {
        if ($decision === 'approved' && !$conflictCleared) {
            throw new ValidationException(
                ['conflict_of_interest_cleared' => 'ISO 14065 Compliance: Reviewer must clear the Conflict of Interest Declaration before approving a Technical Review.'],
                'Conflict of interest clearance required.'
            );
        }

        if ($decision === 'rejected' && empty($rejectionReason)) {
            throw new ValidationException(
                ['rejection_reason' => 'A formal technical rejection reason is required.'],
                'Rejection reason required.'
            );
        }

        $sql = "UPDATE technical_reviews SET
                    status = :status,
                    review_summary = :summary,
                    rejection_reason = :rejection_reason,
                    conflict_of_interest_cleared = :conflict_cleared,
                    conflict_notes = :conflict_notes,
                    signed_off_at = CURRENT_TIMESTAMP
                WHERE id = :id";

        $stmt = $this->pdo->prepare($sql);
        return $stmt->execute([
            'id'               => $id,
            'status'           => $decision,
            'summary'          => $summary,
            'rejection_reason' => $rejectionReason,
            'conflict_cleared' => $conflictCleared ? 1 : 0,
            'conflict_notes'   => $conflictNotes,
        ]);
    }

    /**
     * Delete review.
     */
    public function delete(int $id): bool
    {
        $stmt = $this->pdo->prepare("DELETE FROM technical_reviews WHERE id = :id");
        return $stmt->execute(['id' => $id]);
    }
}
