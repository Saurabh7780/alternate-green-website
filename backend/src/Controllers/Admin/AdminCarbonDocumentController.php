<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\AppConfig;
use App\Config\Database;
use App\Exceptions\ApiException;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\CarbonDocumentRepository;
use App\Repositories\CarbonProjectRepository;
use App\Services\ActivityLogger;
use App\Auth\SessionManager;
use PDO;

class AdminCarbonDocumentController
{
    private CarbonDocumentRepository $repo;
    private CarbonProjectRepository $projectRepo;
    private PDO $pdo;

    // Allowed MIME types and extensions for carbon assurance evidence
    private const ALLOWED_MIMES = [
        'application/pdf'                                                                 => 'pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'         => 'docx',
        'application/msword'                                                              => 'doc',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'               => 'xlsx',
        'application/vnd.ms-excel'                                                        => 'xls',
        'text/csv'                                                                        => 'csv',
        'text/plain'                                                                      => 'txt',
        'image/png'                                                                       => 'png',
        'image/jpeg'                                                                      => 'jpg',
        'image/tiff'                                                                      => 'tiff',
        'application/zip'                                                                 => 'zip',
        'application/x-zip-compressed'                                                    => 'zip',
    ];

    private const MAX_FILE_SIZE = 26214400; // 25 MB

    public function __construct(
        ?CarbonDocumentRepository $repo = null,
        ?CarbonProjectRepository $projectRepo = null,
        ?PDO $pdo = null
    ) {
        $this->pdo = $pdo ?? Database::getConnection();
        $this->repo = $repo ?? new CarbonDocumentRepository($this->pdo);
        $this->projectRepo = $projectRepo ?? new CarbonProjectRepository($this->pdo);
    }

    /**
     * List project documents.
     */
    public function index(Request $request): Response
    {
        $projectId = (int)$request->param('id');
        $project = $this->projectRepo->find($projectId);

        if (!$project) {
            throw new NotFoundException("Carbon project with ID {$projectId} not found.");
        }

        $category = $request->query('category');
        $confidentiality = $request->query('confidentiality');

        $documents = $this->repo->getByProject($projectId, $category, $confidentiality);

        return Response::jsonSuccess([
            'project'   => [
                'id'           => $project['id'],
                'project_code' => $project['project_code'],
                'title'        => $project['title'],
            ],
            'documents' => $documents,
        ]);
    }

    /**
     * Show single document detail with all revisions.
     */
    public function show(Request $request): Response
    {
        $docId = (int)$request->param('docId');
        $doc = $this->repo->find($docId);

        if (!$doc) {
            throw new NotFoundException("Document with ID {$docId} not found.");
        }

        $versions = $this->repo->getVersions($docId);

        return Response::jsonSuccess([
            'document' => $doc,
            'versions' => $versions,
        ]);
    }

    /**
     * Store new document (metadata request or direct file upload).
     */
    public function store(Request $request): Response
    {
        $projectId = (int)$request->param('id');
        $project = $this->projectRepo->find($projectId);

        if (!$project) {
            throw new NotFoundException("Carbon project with ID {$projectId} not found.");
        }

        $body = $request->body();
        $title = trim((string)($body['title'] ?? ($_POST['title'] ?? '')));
        $category = trim((string)($body['category'] ?? ($_POST['category'] ?? 'pdd')));
        $confidentiality = trim((string)($body['confidentiality'] ?? ($_POST['confidentiality'] ?? 'client_restricted')));
        $dueDate = !empty($body['due_date']) ? $body['due_date'] : ($_POST['due_date'] ?? null);

        $allowedCategories = [
            'pdd', 'monitoring_report', 'ghg_calculations', 'methodology_reference',
            'site_visit_evidence', 'audit_checklist', 'finding_response',
            'corrective_action_evidence', 'technical_review_record', 'draft_report',
            'final_report', 'contract_engagement',
        ];

        $errors = [];
        if (empty($title)) {
            $errors['title'] = 'Document title is required.';
        }
        if (!in_array($category, $allowedCategories, true)) {
            $errors['category'] = 'Invalid document category.';
        }

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Document validation failed.');
        }

        $currentUser = SessionManager::user();
        $userId = $currentUser ? (int)$currentUser['id'] : null;

        $hasFile = isset($_FILES['file']) && $_FILES['file']['error'] === UPLOAD_ERR_OK;

        $docId = $this->repo->createDocument([
            'project_id'      => $projectId,
            'title'           => $title,
            'category'        => $category,
            'confidentiality' => $confidentiality,
            'current_version' => '1.0',
            'status'          => $hasFile ? 'uploaded' : 'requested',
            'due_date'        => $dueDate,
        ]);

        if ($hasFile) {
            $versionData = $this->processUploadedFile($_FILES['file'], $projectId, $docId, '1.0', $userId);
            $this->repo->addVersion($docId, $versionData);
        }

        ActivityLogger::log('document.created', 'CarbonProjectDocument', $docId, [
            'project_id' => $projectId,
            'title'      => $title,
            'category'   => $category,
            'has_file'   => $hasFile,
        ], $userId, $request->getIp());

        $created = $this->repo->find($docId);
        $versions = $this->repo->getVersions($docId);

        return Response::jsonSuccess([
            'document' => $created,
            'versions' => $versions,
        ], 201);
    }

    /**
     * Upload a new version to an existing document.
     */
    public function uploadVersion(Request $request): Response
    {
        $docId = (int)$request->param('docId');
        $doc = $this->repo->find($docId);

        if (!$doc) {
            throw new NotFoundException("Document with ID {$docId} not found.");
        }

        if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
            throw new ValidationException(['file' => 'A valid file must be uploaded for a new document revision.'], 'File upload failed.');
        }

        $existingVersions = $this->repo->getVersions($docId);
        $nextVerNum = $this->computeNextVersionNumber($existingVersions);

        $currentUser = SessionManager::user();
        $userId = $currentUser ? (int)$currentUser['id'] : null;

        $versionData = $this->processUploadedFile($_FILES['file'], (int)$doc['project_id'], $docId, $nextVerNum, $userId);
        $this->repo->addVersion($docId, $versionData);

        ActivityLogger::log('document.version_uploaded', 'CarbonProjectDocument', $docId, [
            'version'  => $nextVerNum,
            'filename' => $versionData['filename'],
        ], $userId, $request->getIp());

        $updated = $this->repo->find($docId);
        $versions = $this->repo->getVersions($docId);

        return Response::jsonSuccess([
            'document' => $updated,
            'versions' => $versions,
            'message'  => "Version {$nextVerNum} uploaded successfully.",
        ], 201);
    }

    /**
     * Download authorized private document version stream.
     */
    public function downloadVersion(Request $request): Response
    {
        $versionId = (int)$request->param('versionId');
        $version = $this->repo->findVersion($versionId);

        if (!$version) {
            throw new NotFoundException("Document version with ID {$versionId} not found.");
        }

        // Multi-tenant check: if client user, must belong to their organization
        $currentUser = SessionManager::user();
        if ($currentUser && $currentUser['role'] === 'client_user') {
            $clientOrgStmt = $this->pdo->prepare("SELECT organization_id FROM client_users WHERE admin_user_id = :uid LIMIT 1");
            $clientOrgStmt->execute(['uid' => $currentUser['id']]);
            $clientOrgId = (int)$clientOrgStmt->fetchColumn();

            if ($clientOrgId !== (int)$version['client_organization_id']) {
                throw new ApiException("Access denied: You do not have permission to view documents for this project.", 403);
            }

            if ($version['confidentiality'] === 'internal_only') {
                throw new ApiException("Access denied: This document is classified as internal auditor confidential.", 403);
            }
        }

        $filePath = AppConfig::resolveStoragePath((string)$version['file_path']);
        if (!file_exists($filePath)) {
            throw new NotFoundException("Document file not found on secure storage.");
        }

        $mimeType = $version['mime_type'] ?: 'application/octet-stream';
        $downloadName = preg_replace('/[^a-zA-Z0-9_.-]/', '_', (string)$version['filename']);

        ActivityLogger::log('document.downloaded', 'CarbonDocumentVersion', $versionId, [
            'filename' => $downloadName,
        ], $currentUser ? (int)$currentUser['id'] : null, $request->getIp());

        $content = (string)file_get_contents($filePath);

        return new Response(200, $content, [
            'Content-Type'           => $mimeType,
            'Content-Disposition'    => 'attachment; filename="' . $downloadName . '"',
            'Content-Length'         => (string)filesize($filePath),
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control'          => 'private, no-store, must-revalidate',
            'Pragma'                 => 'no-cache',
        ]);
    }

    /**
     * Review / Approve / Reject a document version.
     */
    public function review(Request $request): Response
    {
        $versionId = (int)$request->param('versionId');
        $version = $this->repo->findVersion($versionId);

        if (!$version) {
            throw new NotFoundException("Document version with ID {$versionId} not found.");
        }

        $body = $request->body();
        $status = trim((string)($body['status'] ?? 'approved'));
        $notes = trim((string)($body['notes'] ?? ''));

        if (!in_array($status, ['approved', 'rejected', 'pending'], true)) {
            throw new ValidationException(['status' => 'Status must be approved, rejected, or pending.'], 'Invalid review status.');
        }

        $currentUser = SessionManager::user();
        $reviewerId = $currentUser ? (int)$currentUser['id'] : 1;

        $this->repo->updateReview($versionId, $status, $notes, $reviewerId);

        ActivityLogger::log('document.reviewed', 'CarbonDocumentVersion', $versionId, [
            'status' => $status,
            'notes'  => $notes,
        ], $reviewerId, $request->getIp());

        $updatedVersion = $this->repo->findVersion($versionId);
        $allVersions = $this->repo->getVersions((int)$version['document_id']);

        return Response::jsonSuccess([
            'version'  => $updatedVersion,
            'versions' => $allVersions,
            'message'  => "Document version marked as {$status}.",
        ]);
    }

    /**
     * Recalculate file hash and verify cryptographic evidence integrity.
     */
    public function verifyIntegrity(Request $request): Response
    {
        $versionId = (int)$request->param('versionId');
        $version = $this->repo->findVersion($versionId);

        if (!$version) {
            throw new NotFoundException("Document version with ID {$versionId} not found.");
        }

        $filePath = AppConfig::resolveStoragePath((string)$version['file_path']);
        $storedHash = (string)$version['sha256_hash'];

        if (!file_exists($filePath)) {
            return Response::jsonSuccess([
                'version_id'    => $versionId,
                'status'        => 'file_missing',
                'is_intact'     => false,
                'stored_hash'   => $storedHash,
                'computed_hash' => null,
                'message'       => 'Physical evidence file not found on storage disk.',
            ]);
        }

        $computedHash = hash_file('sha256', $filePath);
        $isIntact = hash_equals($storedHash, $computedHash);

        return Response::jsonSuccess([
            'version_id'    => $versionId,
            'status'        => $isIntact ? 'verified' : 'tampered',
            'is_intact'     => $isIntact,
            'stored_hash'   => $storedHash,
            'computed_hash' => $computedHash,
            'checked_at'    => date('Y-m-d H:i:s'),
            'message'       => $isIntact 
                ? 'Cryptographic integrity verified. File matches SHA-256 evidence record exactly.' 
                : 'Warning: Computed hash does not match original stored hash. Potential modification detected.',
        ]);
    }

    /**
     * Delete document and all associated version files.
     */
    public function delete(Request $request): Response
    {
        $docId = (int)$request->param('docId');
        $doc = $this->repo->find($docId);

        if (!$doc) {
            throw new NotFoundException("Document with ID {$docId} not found.");
        }

        $filePaths = $this->repo->delete($docId);
        foreach ($filePaths as $path) {
            $path = AppConfig::resolveStoragePath((string)$path);
            if (file_exists($path)) {
                @unlink($path);
            }
        }

        $currentUser = SessionManager::user();
        ActivityLogger::log('document.deleted', 'CarbonProjectDocument', $docId, [
            'title' => $doc['title'],
        ], $currentUser ? (int)$currentUser['id'] : null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Document and file revisions deleted successfully.']);
    }

    /**
     * Securely validate, inspect, hash, and store uploaded file outside public root.
     */
    private function processUploadedFile(array $file, int $projectId, int $docId, string $verNum, ?int $userId): array
    {
        if ($file['size'] > self::MAX_FILE_SIZE) {
            throw new ValidationException(['file' => 'Uploaded file exceeds the maximum allowed size of 25MB.'], 'File size limit exceeded.');
        }

        // MIME type inspection via fileinfo magic bytes
        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $realMime = $finfo ? finfo_file($finfo, $file['tmp_name']) : 'application/octet-stream';
        if ($finfo) {
            finfo_close($finfo);
        }

        if (!array_key_exists($realMime, self::ALLOWED_MIMES)) {
            throw new ValidationException(['file' => "Disallowed file type '{$realMime}'. Permitted formats: PDF, Word, Excel, CSV, Text, Images, and ZIP."], 'Unsupported file format.');
        }

        $ext = self::ALLOWED_MIMES[$realMime];
        $originalFilename = basename((string)$file['name']);
        $sha256 = hash_file('sha256', $file['tmp_name']);

        // Safe private storage path
        $storageDir = AppConfig::storagePath() . '/private_uploads/projects/' . $projectId;
        if (!is_dir($storageDir)) {
            mkdir($storageDir, 0755, true);
        }

        $safeFilename = sprintf('doc_%d_v%s_%d_%s.%s', $docId, str_replace('.', '_', $verNum), time(), bin2hex(random_bytes(4)), $ext);
        $targetPath = $storageDir . '/' . $safeFilename;

        if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
            // fallback if running in CLI test context
            if (!copy($file['tmp_name'], $targetPath)) {
                throw new ApiException("Failed to securely store uploaded document on storage disk.", 500);
            }
        }

        return [
            'version_number' => $verNum,
            'file_path'      => AppConfig::toStorageRelative($targetPath),
            'filename'       => $originalFilename,
            'mime_type'      => $realMime,
            'file_size'      => (int)$file['size'],
            'sha256_hash'    => $sha256,
            'uploaded_by'    => $userId,
            'review_status'  => 'pending',
        ];
    }

    /**
     * Compute sequential version revision: 1.0 -> 1.1 -> 1.2
     */
    private function computeNextVersionNumber(array $versions): string
    {
        if (empty($versions)) {
            return '1.0';
        }

        $latestVer = $versions[0]['version_number'] ?? '1.0';
        if (preg_match('/^(\d+)\.(\d+)$/', $latestVer, $matches)) {
            $major = (int)$matches[1];
            $minor = (int)$matches[2] + 1;
            return "{$major}.{$minor}";
        }

        return '1.1';
    }
}
