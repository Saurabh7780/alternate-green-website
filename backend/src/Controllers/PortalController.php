<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Config\AppConfig;
use App\Config\Database;
use App\Exceptions\ApiException;
use App\Exceptions\ForbiddenException;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\CarbonDocumentRepository;
use App\Services\ActivityLogger;
use App\Auth\SessionManager;
use PDO;

class PortalController
{
    private PDO $pdo;
    private CarbonDocumentRepository $docRepo;

    public function __construct(?PDO $pdo = null, ?CarbonDocumentRepository $docRepo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
        $this->docRepo = $docRepo ?? new CarbonDocumentRepository($this->pdo);
    }

    /**
     * Resolve the authenticated user's client organization context.
     * Enforces multi-tenant organizational data isolation.
     */
    private function resolveClientContext(?int $overrideOrgId = null): array
    {
        $user = SessionManager::getUser();
        if (!$user) {
            throw new ApiException('Authentication required to access Client Portal.', 401, 'UNAUTHENTICATED');
        }

        // If client user, find their assigned organization
        if (($user['role'] ?? '') === 'client_user') {
            $stmt = $this->pdo->prepare("SELECT cu.*, o.legal_name, o.trade_name, o.country, o.registration_number, o.status AS org_status
                                         FROM client_users cu
                                         JOIN client_organizations o ON o.id = cu.organization_id
                                         WHERE cu.admin_user_id = :uid LIMIT 1");
            $stmt->execute(['uid' => $user['id']]);
            $clientContext = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$clientContext) {
                throw new ForbiddenException('No active client organization membership associated with this user account.');
            }

            return [
                'user'            => $user,
                'organization_id' => (int)$clientContext['organization_id'],
                'organization'    => $clientContext,
                'is_admin_preview'=> false,
            ];
        }

        // For administrators (super_admin, operations_manager), allow organization preview
        $orgId = $overrideOrgId ?? 1;
        $stmt = $this->pdo->prepare("SELECT o.*, 'Administrator (VVB Preview)' AS position, 1 AS can_submit_evidence, 1 AS can_sign_documents
                                     FROM client_organizations o WHERE o.id = :id LIMIT 1");
        $stmt->execute(['id' => $orgId]);
        $org = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$org) {
            throw new NotFoundException("Client organization with ID {$orgId} not found.");
        }

        return [
            'user'            => $user,
            'organization_id' => (int)$org['id'],
            'organization'    => $org,
            'is_admin_preview'=> true,
        ];
    }

    /**
     * Current authenticated client user profile and organization summary.
     */
    public function me(Request $request): Response
    {
        $overrideOrg = $request->query('org_id') ? (int)$request->query('org_id') : null;
        $context = $this->resolveClientContext($overrideOrg);

        return Response::jsonSuccess([
            'user'             => $context['user'],
            'organization_id'  => $context['organization_id'],
            'organization'     => $context['organization'],
            'is_admin_preview' => $context['is_admin_preview'],
        ]);
    }

    /**
     * List projects for the authenticated client organization.
     */
    public function projects(Request $request): Response
    {
        $overrideOrg = $request->query('org_id') ? (int)$request->query('org_id') : null;
        $context = $this->resolveClientContext($overrideOrg);
        $orgId = $context['organization_id'];

        $sql = "SELECT p.*,
                       u.name AS lead_auditor_name,
                       u.email AS lead_auditor_email,
                       (SELECT COUNT(*) FROM carbon_project_findings f WHERE f.project_id = p.id AND f.status != 'closed') AS open_findings_count,
                       (SELECT COUNT(*) FROM carbon_project_documents d WHERE d.project_id = p.id AND d.confidentiality != 'internal_only') AS document_count
                FROM carbon_projects p
                LEFT JOIN admin_users u ON u.id = p.lead_auditor_id
                WHERE p.client_organization_id = :org_id
                ORDER BY p.id DESC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['org_id' => $orgId]);
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return Response::jsonSuccess([
            'organization_id' => $orgId,
            'projects'        => $items,
        ]);
    }

    /**
     * Get single project details for client portal.
     * Enforces organization boundary.
     */
    public function projectShow(Request $request): Response
    {
        $projectId = (int)$request->param('id');
        $overrideOrg = $request->query('org_id') ? (int)$request->query('org_id') : null;
        $context = $this->resolveClientContext($overrideOrg);
        $orgId = $context['organization_id'];

        $stmt = $this->pdo->prepare("SELECT p.*,
                                            u.name AS lead_auditor_name,
                                            u.email AS lead_auditor_email,
                                            tr_u.name AS reviewer_name
                                     FROM carbon_projects p
                                     LEFT JOIN admin_users u ON u.id = p.lead_auditor_id
                                     LEFT JOIN admin_users tr_u ON tr_u.id = p.technical_reviewer_id
                                     WHERE p.id = :pid AND p.client_organization_id = :org_id
                                     LIMIT 1");
        $stmt->execute(['pid' => $projectId, 'org_id' => $orgId]);
        $project = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$project) {
            throw new NotFoundException("Project with ID {$projectId} not found or does not belong to your organization.");
        }

        // Project stage history
        $histStmt = $this->pdo->prepare("SELECT h.*, u.name AS transitioned_by_name
                                         FROM carbon_project_workflow_history h
                                         LEFT JOIN admin_users u ON u.id = h.transitioned_by
                                         WHERE h.project_id = :pid
                                         ORDER BY h.id DESC");
        $histStmt->execute(['pid' => $projectId]);
        $history = $histStmt->fetchAll(PDO::FETCH_ASSOC);

        // Open findings
        $findingsStmt = $this->pdo->prepare("SELECT * FROM carbon_project_findings WHERE project_id = :pid ORDER BY due_date ASC");
        $findingsStmt->execute(['pid' => $projectId]);
        $findings = $findingsStmt->fetchAll(PDO::FETCH_ASSOC);

        // Issued verification reports
        $reportsStmt = $this->pdo->prepare("SELECT * FROM verification_reports WHERE project_id = :pid AND status = 'issued' ORDER BY issued_at DESC");
        $reportsStmt->execute(['pid' => $projectId]);
        $reports = $reportsStmt->fetchAll(PDO::FETCH_ASSOC);

        return Response::jsonSuccess([
            'project'          => $project,
            'workflow_history' => $history,
            'findings'         => $findings,
            'reports'          => $reports,
        ]);
    }

    /**
     * Get documents for project (excluding internal_only).
     */
    public function projectDocuments(Request $request): Response
    {
        $projectId = (int)$request->param('id');
        $overrideOrg = $request->query('org_id') ? (int)$request->query('org_id') : null;
        $context = $this->resolveClientContext($overrideOrg);
        $orgId = $context['organization_id'];

        // Confirm project ownership
        $stmtCheck = $this->pdo->prepare("SELECT id FROM carbon_projects WHERE id = :pid AND client_organization_id = :org_id");
        $stmtCheck->execute(['pid' => $projectId, 'org_id' => $orgId]);
        if (!$stmtCheck->fetchColumn()) {
            throw new ForbiddenException("Project does not belong to your organization.");
        }

        $sql = "SELECT d.*,
                       lv.version_number AS latest_version_number,
                       lv.filename AS latest_filename,
                       lv.file_size AS latest_file_size,
                       lv.mime_type AS latest_mime_type,
                       lv.sha256_hash AS latest_sha256_hash,
                       lv.review_status AS latest_review_status,
                       lv.created_at AS latest_uploaded_at
                FROM carbon_project_documents d
                LEFT JOIN carbon_document_versions lv ON lv.id = (
                    SELECT v2.id FROM carbon_document_versions v2
                    WHERE v2.document_id = d.id
                    ORDER BY v2.id DESC LIMIT 1
                )
                WHERE d.project_id = :pid AND d.confidentiality != 'internal_only'
                ORDER BY d.created_at DESC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['pid' => $projectId]);
        $documents = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return Response::jsonSuccess(['documents' => $documents]);
    }

    /**
     * Client upload of requested evidence document.
     */
    public function uploadEvidence(Request $request): Response
    {
        $projectId = (int)$request->param('id');
        $overrideOrg = $request->query('org_id') ? (int)$request->query('org_id') : null;
        $context = $this->resolveClientContext($overrideOrg);
        $orgId = $context['organization_id'];

        // Verify project ownership
        $stmtCheck = $this->pdo->prepare("SELECT id FROM carbon_projects WHERE id = :pid AND client_organization_id = :org_id");
        $stmtCheck->execute(['pid' => $projectId, 'org_id' => $orgId]);
        if (!$stmtCheck->fetchColumn()) {
            throw new ForbiddenException("Unauthorized project access.");
        }

        if (empty($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
            throw new ValidationException(['file' => 'A valid evidence document file is required.'], 'Upload failed.');
        }

        $file = $_FILES['file'];
        $title = trim($_POST['title'] ?? $file['name']);
        $category = $_POST['category'] ?? 'finding_response';
        $docId = !empty($_POST['document_id']) ? (int)$_POST['document_id'] : null;

        // If no existing document entry, create one
        if (!$docId) {
            $docId = $this->docRepo->createDocument([
                'project_id'      => $projectId,
                'title'           => $title,
                'category'        => $category,
                'confidentiality' => 'client_restricted',
                'status'          => 'uploaded',
            ]);
        }

        // Upload version
        $storageDir = AppConfig::storagePath() . "/private_uploads/projects/{$projectId}";
        if (!is_dir($storageDir)) {
            @mkdir($storageDir, 0750, true);
        }

        $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
        $safeFilename = 'client_evd_' . time() . '_' . bin2hex(random_bytes(4)) . ($extension ? ".{$extension}" : '');
        $targetPath = "{$storageDir}/{$safeFilename}";

        if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
            if (!copy($file['tmp_name'], $targetPath)) {
                throw new ApiException('Failed to securely save evidence file.', 500, 'FILE_WRITE_ERROR');
            }
        }

        $sha256 = hash_file('sha256', $targetPath);
        $fileSize = filesize($targetPath);
        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $mime = finfo_file($finfo, $targetPath) ?: 'application/octet-stream';
        finfo_close($finfo);

        $versionId = $this->docRepo->addVersion($docId, [
            'version_number' => '1.0',
            'file_path'      => AppConfig::toStorageRelative($targetPath),
            'filename'       => $file['name'],
            'mime_type'      => $mime,
            'file_size'      => $fileSize,
            'sha256_hash'    => $sha256,
            'uploaded_by'    => $context['user']['id'],
            'review_status'  => 'pending',
        ]);

        ActivityLogger::log(
            'client_evidence_uploaded',
            'carbon_project_document',
            $docId,
            ['project_id' => $projectId, 'sha256' => $sha256, 'filename' => $file['name']],
            $context['user']['id']
        );

        return Response::jsonSuccess([
            'message'    => 'Evidence document uploaded and hashed with SHA-256 integrity seal.',
            'document_id'=> $docId,
            'version_id' => $versionId,
            'sha256'     => $sha256,
        ], 201);
    }

    /**
     * Submit client response to finding.
     */
    public function respondFinding(Request $request): Response
    {
        $findingId = (int)$request->param('id');
        $overrideOrg = $request->query('org_id') ? (int)$request->query('org_id') : null;
        $context = $this->resolveClientContext($overrideOrg);
        $orgId = $context['organization_id'];

        // Verify finding belongs to client's project
        $stmt = $this->pdo->prepare("SELECT f.*, p.client_organization_id
                                     FROM carbon_project_findings f
                                     JOIN carbon_projects p ON p.id = f.project_id
                                     WHERE f.id = :fid AND p.client_organization_id = :org_id
                                     LIMIT 1");
        $stmt->execute(['fid' => $findingId, 'org_id' => $orgId]);
        $finding = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$finding) {
            throw new NotFoundException("Finding not found or unauthorized.");
        }

        $body = $request->body();
        if (empty($body['client_response']) || trim($body['client_response']) === '') {
            throw new ValidationException(['client_response' => 'Client corrective response is required.'], 'Validation failed.');
        }

        $sql = "UPDATE carbon_project_findings SET
                    client_response = :response,
                    response_submitted_at = CURRENT_TIMESTAMP,
                    response_submitted_by = :uid,
                    status = 'client_responded'
                WHERE id = :fid";
        $upStmt = $this->pdo->prepare($sql);
        $upStmt->execute([
            'response' => trim($body['client_response']),
            'uid'      => $context['user']['id'],
            'fid'      => $findingId,
        ]);

        ActivityLogger::log(
            'client_finding_response',
            'carbon_project_finding',
            $findingId,
            ['code' => $finding['finding_code']],
            $context['user']['id']
        );

        return Response::jsonSuccess(['message' => 'Corrective response submitted to Lead Auditor for review.']);
    }

    /**
     * List all client issued reports & statements.
     */
    public function reports(Request $request): Response
    {
        $overrideOrg = $request->query('org_id') ? (int)$request->query('org_id') : null;
        $context = $this->resolveClientContext($overrideOrg);
        $orgId = $context['organization_id'];

        $sql = "SELECT vr.*,
                       p.title AS project_title,
                       p.project_code,
                       p.applicable_program,
                       p.methodology_code,
                       u.name AS signatory_name
                FROM verification_reports vr
                JOIN carbon_projects p ON p.id = vr.project_id
                LEFT JOIN admin_users u ON u.id = vr.signatory_id
                WHERE p.client_organization_id = :org_id AND vr.status = 'issued'
                ORDER BY vr.issued_at DESC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['org_id' => $orgId]);
        $reports = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return Response::jsonSuccess(['reports' => $reports]);
    }
}
