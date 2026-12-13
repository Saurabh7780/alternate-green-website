<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Auth\Role;
use App\Config\Database;
use App\Exceptions\ApiException;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Services\ActivityLogger;
use PDO;

class AdminUserController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List administrative users.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT id, name, email, role, status, last_login_at, last_login_ip, created_at, updated_at
            FROM admin_users
            ORDER BY id ASC");
        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * Show single user by ID.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT id, name, email, role, status, last_login_at, last_login_ip, created_at, updated_at
            FROM admin_users
            WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $user = $stmt->fetch();

        if (!$user) {
            throw new NotFoundException("Admin user with ID {$id} not found.");
        }

        return Response::jsonSuccess($user);
    }

    /**
     * Provision new administrative user.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();
        $name = trim((string)($body['name'] ?? ''));
        $email = strtolower(trim((string)($body['email'] ?? '')));
        $password = (string)($body['password'] ?? '');
        $role = (string)($body['role'] ?? Role::EDITOR);
        $status = in_array($body['status'] ?? '', ['active', 'inactive', 'suspended'], true) ? $body['status'] : 'active';

        if (empty($name) || empty($email) || empty($password)) {
            throw new ValidationException(['fields' => ['Name, email, and password are required.']]);
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new ValidationException(['email' => ['A valid email address is required.']]);
        }

        if (mb_strlen($password) < 12) {
            throw new ValidationException(['password' => ['Password must be at least 12 characters long.']]);
        }

        if (!Role::isValid($role)) {
            throw new ValidationException(['role' => ['Invalid role specified.']]);
        }

        // Check duplicate email
        $check = $this->pdo->prepare("SELECT id FROM admin_users WHERE email = :email LIMIT 1");
        $check->execute(['email' => $email]);
        if ($check->fetch()) {
            throw new ApiException("An administrator with email '{$email}' already exists.", 409, 'EMAIL_EXISTS');
        }

        $hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

        $stmt = $this->pdo->prepare("INSERT INTO admin_users (
            name, email, password_hash, role, status
        ) VALUES (
            :name, :email, :password_hash, :role, :status
        )");

        $stmt->execute([
            'name'          => $name,
            'email'         => $email,
            'password_hash' => $hash,
            'role'          => $role,
            'status'        => $status,
        ]);

        $newId = (int)$this->pdo->lastInsertId();

        ActivityLogger::log('user.created', 'AdminUser', $newId, [
            'email' => $email,
            'role'  => $role,
        ], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess([
            'id'      => $newId,
            'name'    => $name,
            'email'   => $email,
            'role'    => $role,
            'status'  => $status,
            'message' => 'Administrator user created successfully.',
        ], 201);
    }

    /**
     * Update administrative user details, role, or status.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $currentUser = $request->user();

        $stmt = $this->pdo->prepare("SELECT * FROM admin_users WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $targetUser = $stmt->fetch();

        if (!$targetUser) {
            throw new NotFoundException("Admin user with ID {$id} not found.");
        }

        $body = $request->body();
        $name = trim((string)($body['name'] ?? $targetUser['name']));
        $email = strtolower(trim((string)($body['email'] ?? $targetUser['email'])));
        $role = (string)($body['role'] ?? $targetUser['role']);
        $status = (string)($body['status'] ?? $targetUser['status']);

        if (!Role::isValid($role)) {
            throw new ValidationException(['role' => ['Invalid role specified.']]);
        }

        // Safety Rule 1: Prevent current user from changing their own status to inactive/suspended
        if ($currentUser && (int)$currentUser['id'] === $id && $status !== 'active') {
            throw new ApiException("You cannot deactivate or suspend your own administrator account.", 400, 'SELF_DEACTIVATION_FORBIDDEN');
        }

        // Safety Rule 2: Ensure at least one active super_admin always exists
        if ($targetUser['role'] === Role::SUPER_ADMIN && ($role !== Role::SUPER_ADMIN || $status !== 'active')) {
            $superCount = (int)$this->pdo->query("SELECT COUNT(*) FROM admin_users WHERE role = 'super_admin' AND status = 'active'")->fetchColumn();
            if ($superCount <= 1) {
                throw new ApiException("Cannot demote or deactivate the last active Super Administrator.", 400, 'LAST_SUPER_ADMIN_PROTECTED');
            }
        }

        // Check email uniqueness if modified
        if ($email !== strtolower((string)$targetUser['email'])) {
            $check = $this->pdo->prepare("SELECT id FROM admin_users WHERE email = :email AND id != :id LIMIT 1");
            $check->execute(['email' => $email, 'id' => $id]);
            if ($check->fetch()) {
                throw new ApiException("Email '{$email}' is already in use by another administrator.", 409, 'EMAIL_EXISTS');
            }
        }

        $update = $this->pdo->prepare("UPDATE admin_users SET
            name = :name,
            email = :email,
            role = :role,
            status = :status,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

        $update->execute([
            'name'   => $name,
            'email'  => $email,
            'role'   => $role,
            'status' => $status,
            'id'     => $id,
        ]);

        ActivityLogger::log('user.updated', 'AdminUser', $id, [
            'email'  => $email,
            'role'   => $role,
            'status' => $status,
        ], $currentUser['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Administrator user updated successfully.']);
    }

    /**
     * Reset password for an administrator account.
     */
    public function resetPassword(Request $request): Response
    {
        $id = (int)$request->param('id');
        $body = $request->body();
        $newPassword = (string)($body['new_password'] ?? '');

        if (mb_strlen($newPassword) < 12) {
            throw new ValidationException(['new_password' => ['Password must be at least 12 characters long.']]);
        }

        $stmt = $this->pdo->prepare("SELECT id, email FROM admin_users WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $user = $stmt->fetch();

        if (!$user) {
            throw new NotFoundException("Admin user with ID {$id} not found.");
        }

        $hash = password_hash($newPassword, PASSWORD_BCRYPT, ['cost' => 12]);
        $this->pdo->prepare("UPDATE admin_users SET password_hash = :hash, updated_at = CURRENT_TIMESTAMP WHERE id = :id")
            ->execute(['hash' => $hash, 'id' => $id]);

        ActivityLogger::log('user.password_reset_by_admin', 'AdminUser', $id, [
            'email' => $user['email'],
        ], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Administrator password reset successfully.']);
    }

    /**
     * Delete an administrator account.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $currentUser = $request->user();

        if ($currentUser && (int)$currentUser['id'] === $id) {
            throw new ApiException("You cannot delete your own administrator account.", 400, 'SELF_DELETION_FORBIDDEN');
        }

        $stmt = $this->pdo->prepare("SELECT id, email, role FROM admin_users WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $target = $stmt->fetch();

        if (!$target) {
            throw new NotFoundException("Admin user with ID {$id} not found.");
        }

        if ($target['role'] === Role::SUPER_ADMIN) {
            $superCount = (int)$this->pdo->query("SELECT COUNT(*) FROM admin_users WHERE role = 'super_admin'")->fetchColumn();
            if ($superCount <= 1) {
                throw new ApiException("Cannot delete the only remaining Super Administrator account.", 400, 'LAST_SUPER_ADMIN_PROTECTED');
            }
        }

        $this->pdo->prepare("DELETE FROM admin_users WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('user.deleted', 'AdminUser', $id, [
            'email' => $target['email'],
        ], $currentUser['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Administrator account deleted successfully.']);
    }
}
