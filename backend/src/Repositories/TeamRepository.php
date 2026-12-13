<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class TeamRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get active team members, optionally filtered by type.
     */
    public function getTeamMembers(?string $type = null): array
    {
        $sql = "SELECT id, name, role, credentials, bio, type,
                       committee_title, committee_scope, image_url AS image, sort_order
                FROM team_members
                WHERE is_active = 1";

        $params = [];
        if (!empty($type) && strtolower($type) !== 'all') {
            $sql .= " AND LOWER(type) = :type";
            $params['type'] = strtolower($type);
        }

        $sql .= " ORDER BY sort_order ASC, id ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);

        return $stmt->fetchAll();
    }

    /**
     * Backwards-compatibility helper for legacy frontend structure:
     * returns ['leadership' => [...], 'technical_committees' => [...]]
     */
    public function getGroupedTeam(): array
    {
        $all = $this->getTeamMembers();
        $leadership = [];
        $committees = [];

        foreach ($all as $member) {
            if ($member['type'] === 'leadership') {
                $leadership[] = [
                    'name'        => $member['name'],
                    'role'        => $member['role'],
                    'credentials' => $member['credentials'],
                    'bio'         => $member['bio'],
                    'image'       => $member['image'],
                ];
            } elseif ($member['type'] === 'committee_head') {
                $committees[] = [
                    'title' => $member['committee_title'] ?: $member['role'],
                    'head'  => $member['name'] . ($member['credentials'] ? ' (' . $member['credentials'] . ')' : ''),
                    'scope' => $member['committee_scope'] ?: $member['bio'],
                ];
            }
        }

        return [
            'leadership'           => $leadership,
            'technical_committees' => $committees,
        ];
    }
}
