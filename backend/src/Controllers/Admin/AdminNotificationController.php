<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Auth\SessionManager;
use App\Config\Database;
use App\Exceptions\ApiException;
use App\Http\Request;
use App\Http\Response;
use PDO;

class AdminNotificationController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List notifications for currently logged-in user with unread counter.
     */
    public function index(Request $request): Response
    {
        $user = SessionManager::user();
        $userId = (int)($user['id'] ?? 1);

        $limit = min(50, max(1, (int)($request->query('limit') ?? 20)));

        $stmt = $this->pdo->prepare(
            "SELECT id, user_id, title, message, link, type, is_read, created_at
             FROM user_notifications
             WHERE user_id = :user_id OR user_id = 1
             ORDER BY created_at DESC, id DESC
             LIMIT :limit"
        );
        $stmt->bindValue(':user_id', $userId, PDO::PARAM_INT);
        $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
        $stmt->execute();
        $notifications = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Normalize is_read boolean
        foreach ($notifications as &$n) {
            $n['id'] = (int)$n['id'];
            $n['is_read'] = (bool)$n['is_read'];
        }
        unset($n);

        // Count unread
        $countStmt = $this->pdo->prepare(
            "SELECT COUNT(*) FROM user_notifications 
             WHERE (user_id = :user_id OR user_id = 1) AND is_read = 0"
        );
        $countStmt->execute(['user_id' => $userId]);
        $unreadCount = (int)$countStmt->fetchColumn();

        return Response::jsonSuccess([
            'items'        => $notifications,
            'unread_count' => $unreadCount,
            'total'        => count($notifications),
        ]);
    }

    /**
     * Mark a single notification as read.
     */
    public function markRead(Request $request): Response
    {
        $id = (int)($request->param('id') ?? 0);
        $user = SessionManager::user();
        $userId = (int)($user['id'] ?? 1);

        $stmt = $this->pdo->prepare(
            "UPDATE user_notifications 
             SET is_read = 1 
             WHERE id = :id AND (user_id = :user_id OR user_id = 1)"
        );
        $stmt->execute(['id' => $id, 'user_id' => $userId]);

        return Response::jsonSuccess(['message' => 'Notification marked as read.']);
    }

    /**
     * Mark all notifications as read for current user.
     */
    public function markAllRead(Request $request): Response
    {
        $user = SessionManager::user();
        $userId = (int)($user['id'] ?? 1);

        $stmt = $this->pdo->prepare(
            "UPDATE user_notifications 
             SET is_read = 1 
             WHERE user_id = :user_id OR user_id = 1"
        );
        $stmt->execute(['user_id' => $userId]);

        return Response::jsonSuccess(['message' => 'All notifications marked as read.']);
    }

    /**
     * Static helper to dispatch a notification to a specific user.
     */
    public static function notify(int $userId, string $title, string $message, ?string $link = null, string $type = 'info'): void
    {
        try {
            $pdo = Database::getConnection();
            $stmt = $pdo->prepare(
                "INSERT INTO user_notifications (user_id, title, message, link, type, is_read, created_at)
                 VALUES (:user_id, :title, :message, :link, :type, 0, NOW())"
            );
            $stmt->execute([
                'user_id' => $userId,
                'title'   => $title,
                'message' => $message,
                'link'    => $link,
                'type'    => in_array($type, ['info', 'warning', 'urgent', 'success'], true) ? $type : 'info',
            ]);
        } catch (\Throwable $e) {
            // Silently fail notification write to prevent blocking critical paths
        }
    }
}
