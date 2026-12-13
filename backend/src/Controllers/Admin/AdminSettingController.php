<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Exceptions\ApiException;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Services\ActivityLogger;
use PDO;

class AdminSettingController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all settings.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT id, setting_key, setting_value, setting_type, setting_group, is_public, description, updated_at
            FROM site_settings
            ORDER BY setting_group ASC, setting_key ASC");
        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * Create new setting.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();
        $key = strtolower(trim((string)($body['setting_key'] ?? '')));

        if (empty($key)) {
            throw new ValidationException(['setting_key' => ['Setting key is required.']]);
        }

        $check = $this->pdo->prepare("SELECT id FROM site_settings WHERE setting_key = :k LIMIT 1");
        $check->execute(['k' => $key]);
        if ($check->fetch()) {
            throw new ApiException("Setting '{$key}' already exists.", 409, 'SETTING_EXISTS');
        }

        $type = in_array($body['setting_type'] ?? '', ['string', 'boolean', 'integer', 'json', 'text'], true)
            ? $body['setting_type'] : 'string';
        $group = trim((string)($body['setting_group'] ?? 'general'));
        $val = isset($body['setting_value']) ? (is_array($body['setting_value']) ? json_encode($body['setting_value']) : (string)$body['setting_value']) : null;

        $stmt = $this->pdo->prepare("INSERT INTO site_settings (
            setting_key, setting_value, setting_type, setting_group, is_public, description
        ) VALUES (
            :setting_key, :setting_value, :setting_type, :setting_group, :is_public, :description
        )");

        $stmt->execute([
            'setting_key'   => $key,
            'setting_value' => $val,
            'setting_type'  => $type,
            'setting_group' => $group,
            'is_public'     => (int)($body['is_public'] ?? 1),
            'description'   => $body['description'] ?? null,
        ]);

        ActivityLogger::log('setting.created', 'SiteSetting', null, ['key' => $key], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Setting created successfully.', 'key' => $key], 201);
    }

    /**
     * Update settings (supports both batch dictionary { "settings": { "key": "val" } } or single setting).
     */
    public function update(Request $request): Response
    {
        $body = $request->body();
        $user = $request->user();

        // 1. Batch settings update: { "settings": { "site_name": "...", "contact_email": "..." } }
        if (isset($body['settings']) && is_array($body['settings'])) {
            $this->pdo->beginTransaction();
            try {
                $update = $this->pdo->prepare("UPDATE site_settings 
                    SET setting_value = :val, updated_at = CURRENT_TIMESTAMP 
                    WHERE setting_key = :key");

                foreach ($body['settings'] as $k => $v) {
                    $valStr = is_array($v) ? json_encode($v) : (is_bool($v) ? ($v ? '1' : '0') : (string)$v);
                    $update->execute(['val' => $valStr, 'key' => strtolower((string)$k)]);
                }

                $this->pdo->commit();
                ActivityLogger::log('settings.batch_updated', 'SiteSetting', null, ['keys' => array_keys($body['settings'])], $user['id'] ?? null, $request->getIp());

                return Response::jsonSuccess(['message' => 'Settings updated successfully.']);
            } catch (\Throwable $e) {
                $this->pdo->rollBack();
                throw $e;
            }
        }

        // 2. Single setting update: { "key": "site_name", "value": "..." }
        $key = strtolower(trim((string)($body['key'] ?? $body['setting_key'] ?? '')));
        if (empty($key)) {
            throw new ValidationException(['key' => ['Setting key is required.']]);
        }

        $val = isset($body['value']) ? (is_array($body['value']) ? json_encode($body['value']) : (string)$body['value']) : null;
        $isPublic = isset($body['is_public']) ? (int)$body['is_public'] : null;

        $sql = "UPDATE site_settings SET setting_value = :val";
        $params = ['val' => $val, 'key' => $key];

        if ($isPublic !== null) {
            $sql .= ", is_public = :is_pub";
            $params['is_pub'] = $isPublic;
        }

        $sql .= ", updated_at = CURRENT_TIMESTAMP WHERE setting_key = :key";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);

        ActivityLogger::log('setting.updated', 'SiteSetting', null, ['key' => $key], $user['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => "Setting '{$key}' updated successfully."]);
    }

    /**
     * Delete setting by key.
     */
    public function delete(Request $request): Response
    {
        $key = strtolower(trim((string)$request->param('key')));
        $del = $this->pdo->prepare("DELETE FROM site_settings WHERE setting_key = :key");
        $del->execute(['key' => $key]);

        ActivityLogger::log('setting.deleted', 'SiteSetting', null, ['key' => $key], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => "Setting '{$key}' deleted successfully."]);
    }
}
