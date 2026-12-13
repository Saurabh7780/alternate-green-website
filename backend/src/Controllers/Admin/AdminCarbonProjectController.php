<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Exceptions\ApiException;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\CarbonProjectRepository;
use App\Services\ActivityLogger;
use App\Auth\SessionManager;
use PDO;

class AdminCarbonProjectController
{
    private CarbonProjectRepository $repo;
    private PDO $pdo;

    public function __construct(?CarbonProjectRepository $repo = null, ?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
        $this->repo = $repo ?? new CarbonProjectRepository($this->pdo);
    }

    /**
     * List carbon projects with multi-criteria filtering.
     */
    public function index(Request $request): Response
    {
        $filters = [
            'search'       => $request->query('search'),
            'stage'        => $request->query('stage'),
            'program'      => $request->query('program'),
            'sector'       => $request->query('sector'),
            'service_type' => $request->query('service_type'),
            'client_id'    => $request->query('client_id'),
            'auditor_id'   => $request->query('auditor_id'),
        ];

        $page = max(1, (int)($request->query('page') ?? 1));
        $limit = min(100, max(5, (int)($request->query('limit') ?? 25)));
        $offset = ($page - 1) * $limit;

        $items = $this->repo->all($filters, $limit, $offset);
        $total = $this->repo->countAll($filters);

        return Response::jsonSuccess([
            'items' => $items,
            'pagination' => [
                'page'        => $page,
                'per_page'    => $limit,
                'total'       => $total,
                'total_pages' => (int)ceil($total / $limit),
            ],
            'filters' => $filters,
        ]);
    }

    /**
     * Show single carbon project with comprehensive workspace payload.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $project = $this->repo->find($id);

        if (!$project) {
            throw new NotFoundException("Carbon project with ID {$id} not found.");
        }

        // Associated workflow history
        $workflowHistory = $this->repo->getWorkflowHistory($id);

        // Associated findings summary
        $findingsStmt = $this->pdo->prepare("SELECT id, finding_code, category, standard_reference, description, severity, status, due_date
            FROM carbon_project_findings WHERE project_id = :id ORDER BY id ASC");
        $findingsStmt->execute(['id' => $id]);
        $findings = $findingsStmt->fetchAll(PDO::FETCH_ASSOC);

        // Associated audit schedules
        $auditsStmt = $this->pdo->prepare("SELECT a.*, u.name AS lead_auditor_name
            FROM audit_schedules a
            LEFT JOIN admin_users u ON u.id = a.lead_auditor_id
            WHERE a.project_id = :id ORDER BY a.start_date DESC");
        $auditsStmt->execute(['id' => $id]);
        $audits = $auditsStmt->fetchAll(PDO::FETCH_ASSOC);

        // Associated documents
        $docsStmt = $this->pdo->prepare("SELECT d.*
            FROM carbon_project_documents d
            WHERE d.project_id = :id ORDER BY d.created_at DESC");
        $docsStmt->execute(['id' => $id]);
        $documents = $docsStmt->fetchAll(PDO::FETCH_ASSOC);

        // Technical review records
        $reviewStmt = $this->pdo->prepare("SELECT tr.*, u.name AS reviewer_name
            FROM technical_reviews tr
            LEFT JOIN admin_users u ON u.id = tr.reviewer_id
            WHERE tr.project_id = :id ORDER BY tr.created_at DESC LIMIT 1");
        $reviewStmt->execute(['id' => $id]);
        $technicalReview = $reviewStmt->fetch(PDO::FETCH_ASSOC) ?: null;

        // Verification reports
        $reportStmt = $this->pdo->prepare("SELECT vr.*, u.name AS signatory_name
            FROM verification_reports vr
            LEFT JOIN admin_users u ON u.id = vr.signatory_id
            WHERE vr.project_id = :id ORDER BY vr.created_at DESC");
        $reportStmt->execute(['id' => $id]);
        $reports = $reportStmt->fetchAll(PDO::FETCH_ASSOC);

        return Response::jsonSuccess([
            'project'          => $project,
            'workflow_history' => $workflowHistory,
            'findings'         => $findings,
            'audits'           => $audits,
            'documents'        => $documents,
            'technical_review' => $technicalReview,
            'reports'          => $reports,
        ]);
    }

    /**
     * Create/register new carbon project.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();

        $errors = [];
        if (empty(trim((string)($body['title'] ?? '')))) {
            $errors['title'] = 'Project title is required.';
        }
        if (empty($body['client_organization_id'])) {
            $errors['client_organization_id'] = 'Client organization is required.';
        }
        if (empty(trim((string)($body['country'] ?? '')))) {
            $errors['country'] = 'Host country is required.';
        }
        if (empty(trim((string)($body['sector'] ?? '')))) {
            $errors['sector'] = 'Sectoral scope is required.';
        }
        if (empty(trim((string)($body['methodology_code'] ?? '')))) {
            $errors['methodology_code'] = 'Methodology code (e.g. VM0007, ACM0002) is required.';
        }

        // Validate Segregation of Duties if both lead auditor and tech reviewer provided
        $leadAuditorId = !empty($body['lead_auditor_id']) ? (int)$body['lead_auditor_id'] : null;
        $techReviewerId = !empty($body['technical_reviewer_id']) ? (int)$body['technical_reviewer_id'] : null;
        if ($leadAuditorId !== null && $techReviewerId !== null && $leadAuditorId === $techReviewerId) {
            $errors['technical_reviewer_id'] = 'Segregation of duties violation: Lead Auditor cannot be assigned as Technical Reviewer on the same carbon project.';
        }

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Validation failed.');
        }

        $currentUser = SessionManager::user();
        $userId = $currentUser ? (int)$currentUser['id'] : null;

        $id = $this->repo->create($body, $userId);

        ActivityLogger::log('carbon_project.created', 'CarbonProject', $id, [
            'title'        => $body['title'],
            'project_code' => $body['project_code'] ?? null,
            'service_type' => $body['service_type'] ?? 'verification',
        ], $userId, $request->getIp());

        $created = $this->repo->find($id);
        return Response::jsonSuccess($created, 201);
    }

    /**
     * Update project attributes.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $existing = $this->repo->find($id);

        if (!$existing) {
            throw new NotFoundException("Carbon project with ID {$id} not found.");
        }

        $body = $request->body();

        $errors = [];
        if (empty(trim((string)($body['title'] ?? '')))) {
            $errors['title'] = 'Project title is required.';
        }
        if (empty($body['client_organization_id'])) {
            $errors['client_organization_id'] = 'Client organization is required.';
        }
        if (empty(trim((string)($body['country'] ?? '')))) {
            $errors['country'] = 'Country is required.';
        }

        // Enforce segregation of duties
        $leadAuditorId = !empty($body['lead_auditor_id']) ? (int)$body['lead_auditor_id'] : (int)($existing['lead_auditor_id'] ?? 0);
        $techReviewerId = !empty($body['technical_reviewer_id']) ? (int)$body['technical_reviewer_id'] : (int)($existing['technical_reviewer_id'] ?? 0);
        if ($leadAuditorId > 0 && $techReviewerId > 0 && $leadAuditorId === $techReviewerId) {
            $errors['technical_reviewer_id'] = 'Segregation of duties violation: Lead Auditor cannot be assigned as Technical Reviewer on the same carbon project.';
        }

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Validation failed.');
        }

        $this->repo->update($id, $body);

        $currentUser = SessionManager::user();
        $userId = $currentUser ? (int)$currentUser['id'] : null;
        ActivityLogger::log('carbon_project.updated', 'CarbonProject', $id, [
            'title' => $body['title'],
        ], $userId, $request->getIp());

        $updated = $this->repo->find($id);
        return Response::jsonSuccess($updated);
    }

    /**
     * Transition workflow stage with validation & segregation checks.
     */
    public function transitionStage(Request $request): Response
    {
        $id = (int)$request->param('id');
        $project = $this->repo->find($id);

        if (!$project) {
            throw new NotFoundException("Carbon project with ID {$id} not found.");
        }

        $body = $request->body();
        $toStage = trim((string)($body['stage'] ?? ''));
        $toStatus = trim((string)($body['status'] ?? 'in_progress'));
        $reason = trim((string)($body['reason'] ?? 'Stage transitioned by administrator.'));

        $allowedStages = [
            'intake',
            'eligibility_review',
            'contract_setup',
            'document_collection',
            'desk_review',
            'site_audit',
            'findings_corrective',
            'technical_review',
            'final_decision',
            'report_issuance',
            'monitoring_closed',
        ];

        if (!empty($toStage) && !in_array($toStage, $allowedStages, true)) {
            throw new ValidationException([
                'stage' => 'Stage must be one of: ' . implode(', ', $allowedStages),
            ], "Invalid workflow stage '{$toStage}'.");
        }

        // Business Gate: Moving to 'final_decision' or 'report_issuance' requires zero open major CARs
        if (in_array($toStage, ['final_decision', 'report_issuance'], true)) {
            $openMajorCarsStmt = $this->pdo->prepare("SELECT COUNT(*) FROM carbon_project_findings 
                WHERE project_id = :id AND category = 'CAR' AND severity = 'major' AND status NOT IN ('resolved', 'closed')");
            $openMajorCarsStmt->execute(['id' => $id]);
            $openCarsCount = (int)$openMajorCarsStmt->fetchColumn();

            if ($openCarsCount > 0) {
                throw new ValidationException([
                    'stage' => "{$openCarsCount} Major CAR finding(s) remain open.",
                ], "Cannot advance to {$toStage}: {$openCarsCount} open Major Corrective Action Request(s) (CAR) must be resolved first.");
            }
        }

        // Business Gate: Moving past 'site_audit' requires at least one completed or scheduled audit
        if ($toStage === 'findings_corrective' && $project['current_stage'] === 'site_audit') {
            $auditsCount = (int)$this->pdo->query("SELECT COUNT(*) FROM audit_schedules WHERE project_id = {$id}")->fetchColumn();
            if ($auditsCount === 0) {
                throw new ValidationException([
                    'stage' => 'Site audit schedule must be logged before concluding audit stage.',
                ], "Cannot conclude site audit: No audit schedules were found for this project.");
            }
        }

        // Business Gate: Moving to 'final_decision' requires independent technical review sign-off
        if ($toStage === 'final_decision') {
            $reviewApprovedStmt = $this->pdo->prepare(
                "SELECT COUNT(*) FROM technical_reviews 
                 WHERE project_id = :id AND status = 'approved' AND conflict_of_interest_cleared = 1"
            );
            $reviewApprovedStmt->execute(['id' => $id]);
            if ((int)$reviewApprovedStmt->fetchColumn() === 0) {
                throw new ValidationException([
                    'stage' => 'Technical review must be approved with conflict of interest cleared.',
                ], "ISO 14065 Compliance Gate: Independent Technical Review must be approved with signed conflict clearance before final decision can be rendered.");
            }
        }

        $currentUser = SessionManager::user();
        $userId = $currentUser ? (int)$currentUser['id'] : null;

        $this->repo->transitionStage($id, $toStage, $toStatus, $reason, $userId);

        ActivityLogger::log('carbon_project.stage_transitioned', 'CarbonProject', $id, [
            'from_stage' => $project['current_stage'],
            'to_stage'   => $toStage,
            'reason'     => $reason,
        ], $userId, $request->getIp());

        $updated = $this->repo->find($id);
        $history = $this->repo->getWorkflowHistory($id);

        return Response::jsonSuccess([
            'project'          => $updated,
            'workflow_history' => $history,
            'message'          => "Project successfully transitioned to stage '{$toStage}'.",
        ]);
    }

    /**
     * Assign team member to carbon project with Segregation of Duties check.
     */
    public function assignTeam(Request $request): Response
    {
        $id = (int)$request->param('id');
        $project = $this->repo->find($id);

        if (!$project) {
            throw new NotFoundException("Carbon project with ID {$id} not found.");
        }

        $body = $request->body();
        $roleField = trim((string)($body['role_field'] ?? 'lead_auditor_id'));
        $assigneeId = !empty($body['user_id']) ? (int)$body['user_id'] : null;

        // Segregation Check
        if ($roleField === 'technical_reviewer_id' && $assigneeId !== null && (int)$project['lead_auditor_id'] === $assigneeId) {
            throw new ValidationException([
                'user_id' => 'Lead Auditor and Technical Reviewer must be separate qualified personnel.',
            ], "Segregation of duties violation: The assigned Lead Auditor cannot also serve as the Technical Reviewer.");
        }

        if ($roleField === 'lead_auditor_id' && $assigneeId !== null && (int)$project['technical_reviewer_id'] === $assigneeId) {
            throw new ValidationException([
                'user_id' => 'Lead Auditor and Technical Reviewer must be separate qualified personnel.',
            ], "Segregation of duties violation: The assigned Technical Reviewer cannot also serve as the Lead Auditor.");
        }

        $success = $this->repo->assignTeam($id, $roleField, $assigneeId);
        if (!$success) {
            throw new ApiException("Invalid team assignment field: {$roleField}.", 400);
        }

        $currentUser = SessionManager::user();
        $userId = $currentUser ? (int)$currentUser['id'] : null;
        ActivityLogger::log('carbon_project.team_assigned', 'CarbonProject', $id, [
            'role_field'  => $roleField,
            'assignee_id' => $assigneeId,
        ], $userId, $request->getIp());

        $updated = $this->repo->find($id);
        return Response::jsonSuccess($updated);
    }

    /**
     * Delete carbon project (only allowed for intake draft projects without findings).
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $project = $this->repo->find($id);

        if (!$project) {
            throw new NotFoundException("Carbon project with ID {$id} not found.");
        }

        if ($project['current_stage'] !== 'intake') {
            throw new ValidationException([
                'project' => 'Assurance projects with active audit activities cannot be deleted.',
            ], "Cannot delete project in stage '{$project['current_stage']}'. Only projects in 'intake' can be deleted.");
        }

        $stmt = $this->pdo->prepare("DELETE FROM carbon_projects WHERE id = :id");
        $stmt->execute(['id' => $id]);

        $currentUser = SessionManager::user();
        $userId = $currentUser ? (int)$currentUser['id'] : null;
        ActivityLogger::log('carbon_project.deleted', 'CarbonProject', $id, [
            'project_code' => $project['project_code'],
            'title'        => $project['title'],
        ], $userId, $request->getIp());

        return Response::jsonSuccess(['message' => 'Carbon project removed successfully.']);
    }

    /**
     * Attributable unified chronological timeline for carbon project.
     */
    public function timeline(Request $request): Response
    {
        $id = (int)$request->param('id');
        $project = $this->repo->find($id);

        if (!$project) {
            throw new NotFoundException("Carbon project with ID {$id} not found.");
        }

        $events = [];

        // 1. Stage transitions
        $historyStmt = $this->pdo->prepare(
            "SELECT h.id, h.from_stage, h.to_stage, h.reason, h.created_at,
                    u.name AS actor_name, u.role AS actor_role
             FROM carbon_project_workflow_history h
             LEFT JOIN admin_users u ON u.id = h.transitioned_by
             WHERE h.project_id = :id"
        );
        $historyStmt->execute(['id' => $id]);
        while ($row = $historyStmt->fetch(PDO::FETCH_ASSOC)) {
            $events[] = [
                'type'        => 'stage_transition',
                'title'       => "Stage Transition: " . ucwords(str_replace('_', ' ', (string)$row['to_stage'])),
                'description' => $row['reason'] ?: "Transitioned from " . str_replace('_', ' ', (string)$row['from_stage']),
                'actor'       => $row['actor_name'] ?: 'System',
                'role'        => $row['actor_role'] ?: 'system',
                'timestamp'   => $row['created_at'],
                'badge'       => 'Stage',
                'severity'    => 'info',
            ];
        }

        // 2. Document Version Uploads & Reviews
        $docStmt = $this->pdo->prepare(
            "SELECT v.id, v.version_number, v.filename, v.review_status, v.reviewer_notes, v.created_at,
                    v.reviewed_at, d.title AS doc_title, d.category,
                    u1.name AS uploader_name, u1.role AS uploader_role,
                    u2.name AS reviewer_name, u2.role AS reviewer_role
             FROM carbon_document_versions v
             JOIN carbon_project_documents d ON d.id = v.document_id
             LEFT JOIN admin_users u1 ON u1.id = v.uploaded_by
             LEFT JOIN admin_users u2 ON u2.id = v.reviewed_by
             WHERE d.project_id = :id"
        );
        $docStmt->execute(['id' => $id]);
        while ($row = $docStmt->fetch(PDO::FETCH_ASSOC)) {
            $events[] = [
                'type'        => 'document_uploaded',
                'title'       => "Evidence Uploaded: {$row['doc_title']} ({$row['version_number']})",
                'description' => "Uploaded file {$row['filename']} under {$row['category']}",
                'actor'       => $row['uploader_name'] ?: 'Proponent / Auditor',
                'role'        => $row['uploader_role'] ?: 'contributor',
                'timestamp'   => $row['created_at'],
                'badge'       => 'Evidence',
                'severity'    => 'neutral',
            ];
            if (!empty($row['reviewed_at'])) {
                $events[] = [
                    'type'        => 'document_reviewed',
                    'title'       => "Document " . ucfirst((string)$row['review_status']) . ": {$row['doc_title']}",
                    'description' => $row['reviewer_notes'] ?: "Review decision: {$row['review_status']}",
                    'actor'       => $row['reviewer_name'] ?: 'Auditor',
                    'role'        => $row['reviewer_role'] ?: 'auditor',
                    'timestamp'   => $row['reviewed_at'],
                    'badge'       => 'Doc Review',
                    'severity'    => $row['review_status'] === 'approved' ? 'success' : 'warning',
                ];
            }
        }

        // 3. Findings (CAR / CL / FAR / NIR)
        $findStmt = $this->pdo->prepare(
            "SELECT f.id, f.finding_code, f.category, f.severity, f.status, f.description,
                    f.client_response, f.response_submitted_at, f.closed_at, f.created_at,
                    u1.name AS creator_name, u1.role AS creator_role,
                    u2.name AS closer_name, u2.role AS closer_role
             FROM carbon_project_findings f
             LEFT JOIN admin_users u1 ON u1.id = f.created_by
             LEFT JOIN admin_users u2 ON u2.id = f.closed_by
             WHERE f.project_id = :id"
        );
        $findStmt->execute(['id' => $id]);
        while ($row = $findStmt->fetch(PDO::FETCH_ASSOC)) {
            $events[] = [
                'type'        => 'finding_raised',
                'title'       => "Finding Raised: {$row['finding_code']} ({$row['category']} - " . ucfirst((string)$row['severity']) . ")",
                'description' => substr((string)$row['description'], 0, 160) . '...',
                'actor'       => $row['creator_name'] ?: 'Auditor',
                'role'        => $row['creator_role'] ?: 'auditor',
                'timestamp'   => $row['created_at'],
                'badge'       => $row['category'],
                'severity'    => $row['severity'] === 'critical' ? 'danger' : 'warning',
            ];
            if (!empty($row['response_submitted_at'])) {
                $events[] = [
                    'type'        => 'finding_response',
                    'title'       => "Proponent Responded: {$row['finding_code']}",
                    'description' => substr((string)($row['client_response'] ?? ''), 0, 160) . '...',
                    'actor'       => 'Project Proponent',
                    'role'        => 'client_user',
                    'timestamp'   => $row['response_submitted_at'],
                    'badge'       => 'Response',
                    'severity'    => 'info',
                ];
            }
            if (!empty($row['closed_at'])) {
                $events[] = [
                    'type'        => 'finding_closed',
                    'title'       => "Finding Closed: {$row['finding_code']}",
                    'description' => "Verified remediation satisfactory and closed finding.",
                    'actor'       => $row['closer_name'] ?: 'Lead Auditor',
                    'role'        => $row['closer_role'] ?: 'auditor',
                    'timestamp'   => $row['closed_at'],
                    'badge'       => 'Resolved',
                    'severity'    => 'success',
                ];
            }
        }

        // 4. Audit Schedules
        $auditStmt = $this->pdo->prepare(
            "SELECT a.id, a.audit_title, a.audit_type, a.status, a.start_date, a.end_date, a.created_at,
                    u.name AS lead_auditor_name
             FROM audit_schedules a
             LEFT JOIN admin_users u ON u.id = a.lead_auditor_id
             WHERE a.project_id = :id"
        );
        $auditStmt->execute(['id' => $id]);
        while ($row = $auditStmt->fetch(PDO::FETCH_ASSOC)) {
            $events[] = [
                'type'        => 'audit_scheduled',
                'title'       => "Audit Scheduled: {$row['audit_title']}",
                'description' => "Audit Type: " . ucfirst(str_replace('_', ' ', (string)$row['audit_type'])) . " ({$row['start_date']} to {$row['end_date']})",
                'actor'       => $row['lead_auditor_name'] ?: 'Lead Auditor',
                'role'        => 'lead_auditor',
                'timestamp'   => $row['created_at'],
                'badge'       => 'Audit',
                'severity'    => 'info',
            ];
        }

        // 5. Technical Reviews & Sign-Offs
        $trStmt = $this->pdo->prepare(
            "SELECT tr.id, tr.review_round, tr.status, tr.signed_off_at, tr.created_at,
                    u.name AS reviewer_name
             FROM technical_reviews tr
             LEFT JOIN admin_users u ON u.id = tr.reviewer_id
             WHERE tr.project_id = :id"
        );
        $trStmt->execute(['id' => $id]);
        while ($row = $trStmt->fetch(PDO::FETCH_ASSOC)) {
            $events[] = [
                'type'        => 'review_assigned',
                'title'       => "Technical Review Round {$row['review_round']} Initiated",
                'description' => "Assigned to independent peer reviewer {$row['reviewer_name']}",
                'actor'       => 'Quality & Standards Board',
                'role'        => 'operations_manager',
                'timestamp'   => $row['created_at'],
                'badge'       => 'Review',
                'severity'    => 'neutral',
            ];
            if (!empty($row['signed_off_at'])) {
                $events[] = [
                    'type'        => 'review_signed_off',
                    'title'       => "Independent Technical Sign-Off Completed",
                    'description' => "Conflict of interest cleared; positive recommendation rendered.",
                    'actor'       => $row['reviewer_name'] ?: 'Technical Reviewer',
                    'role'        => 'technical_reviewer',
                    'timestamp'   => $row['signed_off_at'],
                    'badge'       => 'Signed Off',
                    'severity'    => 'success',
                ];
            }
        }

        // 6. Verification Reports
        $repStmt = $this->pdo->prepare(
            "SELECT vr.id, vr.report_number, vr.report_type, vr.status, vr.decision_statement,
                    vr.verified_ghg_reductions_tco2e, vr.issued_at, vr.created_at,
                    u.name AS signatory_name
             FROM verification_reports vr
             LEFT JOIN admin_users u ON u.id = vr.signatory_id
             WHERE vr.project_id = :id"
        );
        $repStmt->execute(['id' => $id]);
        while ($row = $repStmt->fetch(PDO::FETCH_ASSOC)) {
            if (!empty($row['issued_at'])) {
                $events[] = [
                    'type'        => 'report_issued',
                    'title'       => "Verification Report Issued: {$row['report_number']}",
                    'description' => "Certified " . number_format((float)$row['verified_ghg_reductions_tco2e']) . " tCO2e under " . str_replace('_', ' ', (string)$row['decision_statement']),
                    'actor'       => $row['signatory_name'] ?: 'Authorized Signatory',
                    'role'        => 'decision_maker',
                    'timestamp'   => $row['issued_at'],
                    'badge'       => 'Issued',
                    'severity'    => 'success',
                ];
            }
        }

        // Sort descending by timestamp
        usort($events, static fn($a, $b) => strcmp((string)$b['timestamp'], (string)$a['timestamp']));

        return Response::jsonSuccess([
            'project_id'   => $id,
            'project_code' => $project['project_code'],
            'total_events' => count($events),
            'events'       => $events,
        ]);
    }
}
