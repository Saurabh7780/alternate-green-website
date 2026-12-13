<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Services\ActivityLogger;
use App\Utils\Paginator;
use PDO;

class AdminInquiryController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List contact inquiries with status filter and pagination.
     */
    public function index(Request $request): Response
    {
        $status = $request->query('status');
        $page = (int)$request->query('page', 1);
        $perPage = (int)$request->query('per_page', 20);

        $where = [];
        $params = [];

        if (!empty($status)) {
            $where[] = "status = :status";
            $params['status'] = $status;
        }

        $whereClause = !empty($where) ? 'WHERE ' . implode(' AND ', $where) : '';

        $countStmt = $this->pdo->prepare("SELECT COUNT(*) FROM contact_inquiries {$whereClause}");
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        $paginator = new Paginator($page, $perPage, $total);

        $sql = "SELECT id, name, email, phone, organization, service_interest,
                       status, admin_notes, created_at
                FROM contact_inquiries
                {$whereClause}
                ORDER BY created_at DESC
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
     * Show single contact inquiry by ID.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM contact_inquiries WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $inquiry = $stmt->fetch();

        if (!$inquiry) {
            throw new NotFoundException("Contact inquiry with ID {$id} not found.");
        }

        // Auto mark as read if currently unread
        if ($inquiry['status'] === 'unread') {
            $this->pdo->prepare("UPDATE contact_inquiries SET status = 'read', updated_at = CURRENT_TIMESTAMP WHERE id = :id")
                ->execute(['id' => $id]);
            $inquiry['status'] = 'read';
        }

        return Response::jsonSuccess($inquiry);
    }

    /**
     * Update contact inquiry status and internal admin notes.
     */
    public function updateStatus(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT id, status FROM contact_inquiries WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $inquiry = $stmt->fetch();

        if (!$inquiry) {
            throw new NotFoundException("Contact inquiry with ID {$id} not found.");
        }

        $body = $request->body();
        $status = $body['status'] ?? null;
        $notes = $body['admin_notes'] ?? null;

        $validStatuses = ['unread', 'read', 'in_progress', 'resolved', 'archived'];
        if ($status !== null && !in_array($status, $validStatuses, true)) {
            throw new ValidationException(['status' => ['Invalid inquiry status. Valid values: ' . implode(', ', $validStatuses)]]);
        }

        $newStatus = $status ?? $inquiry['status'];

        $update = $this->pdo->prepare("UPDATE contact_inquiries 
            SET status = :status, admin_notes = COALESCE(:notes, admin_notes), updated_at = CURRENT_TIMESTAMP 
            WHERE id = :id");
        $update->execute([
            'status' => $newStatus,
            'notes'  => $notes,
            'id'     => $id,
        ]);

        ActivityLogger::log('inquiry.status_updated', 'ContactInquiry', $id, [
            'previous_status' => $inquiry['status'],
            'new_status'      => $newStatus,
        ], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess([
            'message' => 'Contact inquiry status updated successfully.',
            'status'  => $newStatus,
        ]);
    }

    /**
     * Delete contact inquiry.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $this->pdo->prepare("DELETE FROM contact_inquiries WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('inquiry.deleted', 'ContactInquiry', $id, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Contact inquiry deleted successfully.']);
    }
}
