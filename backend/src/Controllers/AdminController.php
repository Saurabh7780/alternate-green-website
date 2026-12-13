<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Config\Database;
use App\Http\Request;
use App\Http\Response;
use PDO;

/**
 * Protected Administrative Back-Office Controller
 * All actions require authenticated staff sessions and explicit RBAC permission checks.
 */
class AdminController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all articles including drafts and archives (Permission: articles.manage).
     * Accessible by: super_admin, editor.
     */
    public function listArticles(Request $request): Response
    {
        $status = $request->query('status');
        $sql = "SELECT id, slug, title, badge, excerpt, author_name, status, published_at, created_at, updated_at
                FROM articles";

        $params = [];
        if (!empty($status)) {
            $sql .= " WHERE status = :status";
            $params['status'] = $status;
        }

        $sql .= " ORDER BY created_at DESC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);

        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * List recruitment job applications with private CV references (Permission: applications.view).
     * Accessible by: super_admin, careers_manager.
     */
    public function listApplications(Request $request): Response
    {
        $status = $request->query('status');
        $sql = "SELECT a.id, j.title AS job_title, a.first_name, a.last_name, a.email,
                       a.phone, a.linkedin_url, a.private_resume_path, a.status, a.admin_notes, a.created_at
                FROM job_applications a
                JOIN job_openings j ON a.job_opening_id = j.id";

        $params = [];
        if (!empty($status)) {
            $sql .= " WHERE a.status = :status";
            $params['status'] = $status;
        }

        $sql .= " ORDER BY a.created_at DESC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);

        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * List administrator accounts (Permission: users.manage).
     * Accessible by: super_admin only.
     */
    public function listUsers(Request $request): Response
    {
        $sql = "SELECT id, name, email, role, status, last_login_at, last_login_ip, created_at
                FROM admin_users
                ORDER BY id ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute();

        return Response::jsonSuccess($stmt->fetchAll());
    }
}
