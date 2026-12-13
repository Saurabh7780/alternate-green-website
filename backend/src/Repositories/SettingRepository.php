<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class SettingRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get all public settings as a key-value dictionary with type casting.
     */
    public function getPublicSettings(): array
    {
        $sql = "SELECT setting_key, setting_value, setting_type, setting_group
                FROM site_settings
                WHERE is_public = 1
                ORDER BY setting_group ASC, setting_key ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute();
        $rows = $stmt->fetchAll();

        $settings = [];
        foreach ($rows as $row) {
            $key = (string)$row['setting_key'];
            $val = $this->castValue($row['setting_value'], (string)$row['setting_type']);
            $settings[$key] = $val;
        }

        return $settings;
    }

    private function castValue(?string $val, string $type): mixed
    {
        if ($val === null) {
            return null;
        }

        return match ($type) {
            'boolean' => in_array(strtolower($val), ['1', 'true', 'yes', 'on'], true),
            'integer' => (int)$val,
            'json'    => json_decode($val, true) ?? $val,
            default   => $val,
        };
    }
}
