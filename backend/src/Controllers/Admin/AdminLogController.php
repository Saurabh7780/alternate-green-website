<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Http\Request;
use App\Http\Response;
use App\Utils\Paginator;
use PDO;

class AdminLogController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List activity audit logs with filters and pagination.
     */
    public function index(Request $request): Response
    {
        $action = $request->query('action');
        $entityType = $request->query('entity_type');
        $adminId = $request->query('admin_user_id');
        $page = (int)$request->query('page', 1);
        $perPage = (int)$request->query('per_page', 50);

        $where = [];
        $params = [];

        if (!empty($action)) {
            $where[] = "l.action = :action";
            $params['action'] = $action;
        }

        if (!empty($entityType)) {
            $where[] = "l.entity_type = :entity_type";
            $params['entity_type'] = $entityType;
        }

        if (!empty($adminId)) {
            $where[] = "l.admin_user_id = :admin_id";
            $params['admin_id'] = (int)$adminId;
        }

        $whereClause = !empty($where) ? 'WHERE ' . implode(' AND ', $where) : '';

        $countStmt = $this->pdo->prepare("SELECT COUNT(*) FROM activity_logs l {$whereClause}");
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        $paginator = new Paginator($page, $perPage, $total);

        $sql = "SELECT l.id, l.admin_user_id, u.name AS admin_name, u.email AS admin_email,
                       l.action, l.entity_type, l.entity_id, l.ip_address, l.user_agent,
                       l.details, l.created_at
                FROM activity_logs l
                LEFT JOIN admin_users u ON l.admin_user_id = u.id
                {$whereClause}
                ORDER BY l.created_at DESC
                LIMIT :limit OFFSET :offset";

        $stmt = $this->pdo->prepare($sql);
        foreach ($params as $k => $v) {
            $stmt->bindValue($k, $v);
        }
        $stmt->bindValue('limit', $paginator->getPerPage(), PDO::PARAM_INT);
        $stmt->bindValue('offset', $paginator->getOffset(), PDO::PARAM_INT);
        $stmt->execute();

        $rows = $stmt->fetchAll();
        $logs = array_map(function ($row) {
            $row['details'] = is_string($row['details']) ? json_decode($row['details'], true) : ($row['details'] ?? []);
            return $row;
        }, $rows);

        return Response::jsonSuccess($logs, 200, ['pagination' => $paginator->toArray()]);
    }
}
