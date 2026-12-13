<?php

declare(strict_types=1);

namespace App\Services;

use App\Auth\SessionManager;
use App\Config\Database;
use App\Utils\Logger;
use PDO;

/**
 * Administrative Activity Audit Logger
 * Records staff operations into activity_logs while strictly sanitizing passwords and private contents.
 */
class ActivityLogger
{
    private const EXCLUDED_DETAIL_KEYS = [
        'password',
        'password_hash',
        'current_password',
        'new_password',
        'token',
        'csrf_token',
        'secret',
        'resume_file',
        'cv_content',
    ];

    public static function log(
        string $action,
        string $entityType,
        ?int $entityId = null,
        array $details = [],
        ?int $adminUserId = null,
        ?string $ip = null,
        ?string $userAgent = null
    ): void {
        try {
            $pdo = Database::getConnection();

            if ($adminUserId === null) {
                $sessionUser = SessionManager::user();
                $adminUserId = $sessionUser['id'] ?? null;
            }

            if ($ip === null) {
                $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
            }

            if ($userAgent === null) {
                $userAgent = substr($_SERVER['HTTP_USER_AGENT'] ?? 'CLI', 0, 255);
            }

            $cleanDetails = self::sanitizeDetails($details);

            $stmt = $pdo->prepare("INSERT INTO activity_logs (
                admin_user_id, action, entity_type, entity_id, ip_address, user_agent, details
            ) VALUES (
                :admin_user_id, :action, :entity_type, :entity_id, :ip_address, :user_agent, :details
            )");

            $stmt->execute([
                'admin_user_id' => $adminUserId,
                'action'        => $action,
                'entity_type'   => $entityType,
                'entity_id'     => $entityId,
                'ip_address'    => $ip,
                'user_agent'    => $userAgent,
                'details'       => !empty($cleanDetails) ? json_encode($cleanDetails) : null,
            ]);
        } catch (\Throwable $e) {
            // Never let logging failure break user transactions; log to file
            Logger::error('Failed to write activity log: ' . $e->getMessage());
        }
    }

    private static function sanitizeDetails(array $data): array
    {
        $clean = [];
        foreach ($data as $key => $val) {
            $lowerKey = strtolower((string)$key);
            $isExcluded = false;
            foreach (self::EXCLUDED_DETAIL_KEYS as $excluded) {
                if (str_contains($lowerKey, $excluded)) {
                    $isExcluded = true;
                    break;
                }
            }

            if ($isExcluded) {
                continue; // Strip excluded secrets completely
            }

            if (is_array($val)) {
                $clean[$key] = self::sanitizeDetails($val);
            } else {
                $clean[$key] = $val;
            }
        }
        return $clean;
    }
}
