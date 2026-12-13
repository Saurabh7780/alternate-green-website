<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class CarbonDocumentRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get all documents for a project with latest version metadata and counts.
     */
    public function getByProject(int $projectId, ?string $category = null, ?string $confidentiality = null): array
    {
        $where = ['d.project_id = :project_id'];
        $params = ['project_id' => $projectId];

        if (!empty($category) && $category !== 'all') {
            $where[] = 'd.category = :category';
            $params['category'] = $category;
        }

        if (!empty($confidentiality) && $confidentiality !== 'all') {
            $where[] = 'd.confidentiality = :confidentiality';
            $params['confidentiality'] = $confidentiality;
        }

        $whereClause = implode(' AND ', $where);

        $sql = "SELECT d.*,
                       (SELECT COUNT(*) FROM carbon_document_versions v WHERE v.document_id = d.id) AS version_count,
                       lv.id AS latest_version_id,
                       lv.version_number AS latest_version_number,
                       lv.filename AS latest_filename,
                       lv.file_size AS latest_file_size,
                       lv.mime_type AS latest_mime_type,
                       lv.sha256_hash AS latest_sha256_hash,
                       lv.review_status AS latest_review_status,
                       lv.created_at AS latest_uploaded_at,
                       u.name AS latest_uploaded_by_name
                FROM carbon_project_documents d
                LEFT JOIN carbon_document_versions lv ON lv.id = (
                    SELECT v2.id FROM carbon_document_versions v2
                    WHERE v2.document_id = d.id
                    ORDER BY v2.id DESC LIMIT 1
                )
                LEFT JOIN admin_users u ON u.id = lv.uploaded_by
                WHERE {$whereClause}
                ORDER BY d.created_at DESC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Find single document by ID with project metadata.
     */
    public function find(int $docId): ?array
    {
        $sql = "SELECT d.*,
                       cp.project_code,
                       cp.title AS project_title,
                       cp.client_organization_id
                FROM carbon_project_documents d
                JOIN carbon_projects cp ON cp.id = d.project_id
                WHERE d.id = :id
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['id' => $docId]);
        $doc = $stmt->fetch(PDO::FETCH_ASSOC);

        return $doc ?: null;
    }

    /**
     * Get all version revisions for a document.
     */
    public function getVersions(int $docId): array
    {
        $sql = "SELECT v.*,
                       u.name AS uploaded_by_name,
                       u.role AS uploaded_by_role,
                       ru.name AS reviewed_by_name
                FROM carbon_document_versions v
                LEFT JOIN admin_users u ON u.id = v.uploaded_by
                LEFT JOIN admin_users ru ON ru.id = v.reviewed_by
                WHERE v.document_id = :doc_id
                ORDER BY v.id DESC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['doc_id' => $docId]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Find single version by ID.
     */
    public function findVersion(int $versionId): ?array
    {
        $sql = "SELECT v.*,
                       d.project_id,
                       d.title AS document_title,
                       d.confidentiality,
                       cp.client_organization_id
                FROM carbon_document_versions v
                JOIN carbon_project_documents d ON d.id = v.document_id
                JOIN carbon_projects cp ON cp.id = d.project_id
                WHERE v.id = :id
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['id' => $versionId]);
        $version = $stmt->fetch(PDO::FETCH_ASSOC);

        return $version ?: null;
    }

    /**
     * Create a document record.
     */
    public function createDocument(array $data): int
    {
        $sql = "INSERT INTO carbon_project_documents (
                    project_id, title, category, confidentiality,
                    current_version, status, due_date
                ) VALUES (
                    :project_id, :title, :category, :confidentiality,
                    :current_version, :status, :due_date
                )";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([
            'project_id'      => (int)$data['project_id'],
            'title'           => $data['title'],
            'category'        => $data['category'],
            'confidentiality' => $data['confidentiality'] ?? 'client_restricted',
            'current_version' => $data['current_version'] ?? '1.0',
            'status'          => $data['status'] ?? 'uploaded',
            'due_date'        => !empty($data['due_date']) ? $data['due_date'] : null,
        ]);

        return (int)$this->pdo->lastInsertId();
    }

    /**
     * Add a version revision to a document.
     */
    public function addVersion(int $docId, array $versionData): int
    {
        $sql = "INSERT INTO carbon_document_versions (
                    document_id, version_number, file_path, filename,
                    mime_type, file_size, sha256_hash, uploaded_by,
                    review_status, reviewer_notes
                ) VALUES (
                    :document_id, :version_number, :file_path, :filename,
                    :mime_type, :file_size, :sha256_hash, :uploaded_by,
                    :review_status, :reviewer_notes
                )";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([
            'document_id'    => $docId,
            'version_number' => $versionData['version_number'] ?? '1.0',
            'file_path'      => $versionData['file_path'],
            'filename'       => $versionData['filename'],
            'mime_type'      => $versionData['mime_type'],
            'file_size'      => (int)$versionData['file_size'],
            'sha256_hash'    => $versionData['sha256_hash'],
            'uploaded_by'    => !empty($versionData['uploaded_by']) ? (int)$versionData['uploaded_by'] : null,
            'review_status'  => $versionData['review_status'] ?? 'pending',
            'reviewer_notes' => $versionData['reviewer_notes'] ?? null,
        ]);

        $versionId = (int)$this->pdo->lastInsertId();

        // Update document current_version and status
        $updateStmt = $this->pdo->prepare("UPDATE carbon_project_documents
            SET current_version = :ver, status = 'uploaded', updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");
        $updateStmt->execute([
            'ver' => $versionData['version_number'] ?? '1.0',
            'id'  => $docId,
        ]);

        return $versionId;
    }

    /**
     * Update review status on a document version.
     */
    public function updateReview(int $versionId, string $status, ?string $notes, int $reviewerId): bool
    {
        $sql = "UPDATE carbon_document_versions SET
                    review_status = :status,
                    reviewer_notes = :notes,
                    reviewed_by = :reviewer_id,
                    reviewed_at = CURRENT_TIMESTAMP
                WHERE id = :id";

        $stmt = $this->pdo->prepare($sql);
        $success = $stmt->execute([
            'status'      => $status,
            'notes'       => $notes,
            'reviewer_id' => $reviewerId,
            'id'          => $versionId,
        ]);

        if ($success) {
            // Also update parent document status
            $docStmt = $this->pdo->prepare("UPDATE carbon_project_documents d
                JOIN carbon_document_versions v ON v.document_id = d.id
                SET d.status = :status
                WHERE v.id = :vid");
            $docStatus = ($status === 'approved') ? 'accepted' : (($status === 'rejected') ? 'rejected' : 'under_review');
            $docStmt->execute(['status' => $docStatus, 'vid' => $versionId]);
        }

        return $success;
    }

    /**
     * Delete document and return all file paths for storage cleanup.
     */
    public function delete(int $docId): array
    {
        $versions = $this->getVersions($docId);
        $filePaths = array_filter(array_column($versions, 'file_path'));

        $stmt = $this->pdo->prepare("DELETE FROM carbon_project_documents WHERE id = :id");
        $stmt->execute(['id' => $docId]);

        return $filePaths;
    }
}
