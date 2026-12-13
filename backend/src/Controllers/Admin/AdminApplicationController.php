<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\AppConfig;
use App\Config\Database;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Services\ActivityLogger;
use App\Utils\Paginator;
use PDO;

class AdminApplicationController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List job applications with job and status filters and pagination.
     */
    public function index(Request $request): Response
    {
        $status = $request->query('status');
        $jobId = $request->query('job_id');
        $page = (int)$request->query('page', 1);
        $perPage = (int)$request->query('per_page', 20);

        $where = [];
        $params = [];

        if (!empty($status)) {
            $where[] = "a.status = :status";
            $params['status'] = $status;
        }

        if (!empty($jobId)) {
            $where[] = "a.job_opening_id = :job_id";
            $params['job_id'] = (int)$jobId;
        }

        $whereClause = !empty($where) ? 'WHERE ' . implode(' AND ', $where) : '';

        $countStmt = $this->pdo->prepare("SELECT COUNT(*) FROM job_applications a {$whereClause}");
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        $paginator = new Paginator($page, $perPage, $total);

        $sql = "SELECT a.id, a.job_opening_id, j.title AS job_title, j.sector AS job_sector,
                       a.first_name, a.last_name, a.email, a.phone, a.linkedin_url,
                       a.private_resume_path, a.status, a.admin_notes, a.created_at
                FROM job_applications a
                JOIN job_openings j ON a.job_opening_id = j.id
                {$whereClause}
                ORDER BY a.created_at DESC
                LIMIT :limit OFFSET :offset";

        $stmt = $this->pdo->prepare($sql);
        foreach ($params as $k => $v) {
            $stmt->bindValue($k, $v);
        }
        $stmt->bindValue('limit', $paginator->getPerPage(), PDO::PARAM_INT);
        $stmt->bindValue('offset', $paginator->getOffset(), PDO::PARAM_INT);
        $stmt->execute();

        return Response::jsonSuccess($stmt->fetchAll(), 200, ['pagination' => $paginator->toArray()]);
    }

    /**
     * Show single application by ID with job details.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT a.*, j.title AS job_title, j.sector AS job_sector, j.location AS job_location
            FROM job_applications a
            JOIN job_openings j ON a.job_opening_id = j.id
            WHERE a.id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $app = $stmt->fetch();

        if (!$app) {
            throw new NotFoundException("Job application with ID {$id} not found.");
        }

        return Response::jsonSuccess($app);
    }

    /**
     * Update job application review status and internal notes.
     */
    public function updateStatus(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT id, status, email FROM job_applications WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $app = $stmt->fetch();

        if (!$app) {
            throw new NotFoundException("Job application with ID {$id} not found.");
        }

        $body = $request->body();
        $status = $body['status'] ?? null;
        $notes = $body['admin_notes'] ?? null;

        $validStatuses = ['submitted', 'under_review', 'interview_scheduled', 'rejected', 'hired'];
        if ($status !== null && !in_array($status, $validStatuses, true)) {
            throw new ValidationException(['status' => ['Invalid application status. Valid values: ' . implode(', ', $validStatuses)]]);
        }

        $newStatus = $status ?? $app['status'];

        $update = $this->pdo->prepare("UPDATE job_applications 
            SET status = :status, admin_notes = COALESCE(:notes, admin_notes), updated_at = CURRENT_TIMESTAMP 
            WHERE id = :id");
        $update->execute([
            'status' => $newStatus,
            'notes'  => $notes,
            'id'     => $id,
        ]);

        ActivityLogger::log('application.status_updated', 'JobApplication', $id, [
            'previous_status' => $app['status'],
            'new_status'      => $newStatus,
        ], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess([
            'message' => 'Job application status updated successfully.',
            'status'  => $newStatus,
        ]);
    }

    /**
     * Delete job application and clean up resume file.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT id, private_resume_path FROM job_applications WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $app = $stmt->fetch();

        if (!$app) {
            throw new NotFoundException("Job application with ID {$id} not found.");
        }

        $resumePath = AppConfig::resolveStoragePath((string)($app['private_resume_path'] ?? ''));
        if ($resumePath !== '' && file_exists($resumePath)) {
            @unlink($resumePath);
        }

        $this->pdo->prepare("DELETE FROM job_applications WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('application.deleted', 'JobApplication', $id, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Job application deleted successfully.']);
    }

    /**
     * Authorized download of candidate private CV/Resume document.
     */
    public function downloadResume(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT id, first_name, last_name, private_resume_path FROM job_applications WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $app = $stmt->fetch();

        if (!$app) {
            throw new NotFoundException("Job application with ID {$id} not found.");
        }

        $filePath = AppConfig::resolveStoragePath((string)($app['private_resume_path'] ?? ''));
        if (empty($filePath) || !file_exists($filePath)) {
            throw new NotFoundException("Resume document file not found on server.");
        }

        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $mimeType = $finfo ? finfo_file($finfo, $filePath) : 'application/octet-stream';
        if ($finfo) {
            finfo_close($finfo);
        }

        $ext = pathinfo($filePath, PATHINFO_EXTENSION);
        $downloadName = preg_replace('/[^a-zA-Z0-9_-]/', '_', $app['first_name'] . '_' . $app['last_name']) . '_Resume.' . $ext;

        ActivityLogger::log('application.resume_downloaded', 'JobApplication', $id, [
            'file' => basename($filePath)
        ], $request->user()['id'] ?? null, $request->getIp());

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
}
