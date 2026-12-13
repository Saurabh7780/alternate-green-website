<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Services\ActivityLogger;
use PDO;

class AdminTeamController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all team members.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT id, name, role, credentials, type, committee_title,
            image_url, sort_order, is_active, created_at, updated_at
            FROM team_members
            ORDER BY sort_order ASC, id ASC");
        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * Show single team member by ID.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM team_members WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $member = $stmt->fetch();

        if (!$member) {
            throw new NotFoundException("Team member with ID {$id} not found.");
        }

        return Response::jsonSuccess($member);
    }

    /**
     * Create team member.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();
        $name = trim((string)($body['name'] ?? ''));
        $role = trim((string)($body['role'] ?? ''));
        $credentials = trim((string)($body['credentials'] ?? ''));
        $bio = trim((string)($body['bio'] ?? ''));
        $imageUrl = trim((string)($body['image_url'] ?? ''));

        if (empty($name) || empty($role) || empty($credentials) || empty($bio) || empty($imageUrl)) {
            throw new ValidationException(['fields' => ['Name, role, credentials, bio, and image_url are required.']]);
        }

        $type = in_array($body['type'] ?? '', ['leadership', 'committee_head', 'auditor', 'advisor'], true) ? $body['type'] : 'leadership';

        $stmt = $this->pdo->prepare("INSERT INTO team_members (
            name, role, credentials, bio, type, committee_title,
            committee_scope, image_url, sort_order, is_active
        ) VALUES (
            :name, :role, :credentials, :bio, :type, :committee_title,
            :committee_scope, :image_url, :sort_order, :is_active
        )");

        $stmt->execute([
            'name'            => $name,
            'role'            => $role,
            'credentials'     => $credentials,
            'bio'             => $bio,
            'type'            => $type,
            'committee_title' => $body['committee_title'] ?? null,
            'committee_scope' => $body['committee_scope'] ?? null,
            'image_url'       => $imageUrl,
            'sort_order'      => (int)($body['sort_order'] ?? 0),
            'is_active'       => (int)($body['is_active'] ?? 1),
        ]);

        $memberId = (int)$this->pdo->lastInsertId();

        ActivityLogger::log('team_member.created', 'TeamMember', $memberId, ['name' => $name, 'role' => $role], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['id' => $memberId, 'message' => 'Team member created successfully.'], 201);
    }

    /**
     * Update team member.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM team_members WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $existing = $stmt->fetch();

        if (!$existing) {
            throw new NotFoundException("Team member with ID {$id} not found.");
        }

        $body = $request->body();
        $name = trim((string)($body['name'] ?? $existing['name']));
        $role = trim((string)($body['role'] ?? $existing['role']));

        $update = $this->pdo->prepare("UPDATE team_members SET
            name = :name,
            role = :role,
            credentials = :credentials,
            bio = :bio,
            type = :type,
            committee_title = :committee_title,
            committee_scope = :committee_scope,
            image_url = :image_url,
            sort_order = :sort_order,
            is_active = :is_active,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

        $update->execute([
            'name'            => $name,
            'role'            => $role,
            'credentials'     => $body['credentials'] ?? $existing['credentials'],
            'bio'             => $body['bio'] ?? $existing['bio'],
            'type'            => $body['type'] ?? $existing['type'],
            'committee_title' => $body['committee_title'] ?? $existing['committee_title'],
            'committee_scope' => $body['committee_scope'] ?? $existing['committee_scope'],
            'image_url'       => $body['image_url'] ?? $existing['image_url'],
            'sort_order'      => isset($body['sort_order']) ? (int)$body['sort_order'] : (int)$existing['sort_order'],
            'is_active'       => isset($body['is_active']) ? (int)$body['is_active'] : (int)$existing['is_active'],
            'id'              => $id,
        ]);

        ActivityLogger::log('team_member.updated', 'TeamMember', $id, ['name' => $name], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Team member updated successfully.']);
    }

    /**
     * Delete team member.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $this->pdo->prepare("DELETE FROM team_members WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('team_member.deleted', 'TeamMember', $id, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Team member deleted successfully.']);
    }
}
