<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Exceptions\ApiException;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\OrganizationRepository;
use App\Services\ActivityLogger;
use App\Auth\SessionManager;
use PDO;

class AdminOrganizationController
{
    private OrganizationRepository $repo;
    private PDO $pdo;

    public function __construct(?OrganizationRepository $repo = null, ?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
        $this->repo = $repo ?? new OrganizationRepository($this->pdo);
    }

    /**
     * List all client organizations with search and status filtering.
     */
    public function index(Request $request): Response
    {
        $search = $request->query('search');
        $status = $request->query('status');
        $page = max(1, (int)($request->query('page') ?? 1));
        $limit = min(100, max(5, (int)($request->query('limit') ?? 25)));
        $offset = ($page - 1) * $limit;

        $items = $this->repo->all($search, $status, $limit, $offset);
        $total = $this->repo->countAll($search, $status);

        return Response::jsonSuccess([
            'items' => $items,
            'pagination' => [
                'page' => $page,
                'per_page' => $limit,
                'total' => $total,
                'total_pages' => (int)ceil($total / $limit),
            ],
        ]);
    }

    /**
     * Show single organization details including projects and contacts.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $org = $this->repo->find($id);

        if (!$org) {
            throw new NotFoundException("Client organization with ID {$id} not found.");
        }

        $projects = $this->repo->getProjects($id);
        $users = $this->repo->getClientUsers($id);

        return Response::jsonSuccess([
            'organization' => $org,
            'projects'     => $projects,
            'client_users' => $users,
        ]);
    }

    /**
     * Create client organization.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();

        $errors = [];
        if (empty(trim((string)($body['legal_name'] ?? '')))) {
            $errors['legal_name'] = 'Legal entity name is required.';
        }
        if (empty(trim((string)($body['country'] ?? '')))) {
            $errors['country'] = 'Country of registration is required.';
        }

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Validation failed.');
        }

        $id = $this->repo->create($body);

        $currentUser = SessionManager::user();
        $userId = $currentUser ? (int)$currentUser['id'] : null;
        ActivityLogger::log('organization.created', 'ClientOrganization', $id, [
            'legal_name' => $body['legal_name'],
            'country'    => $body['country'],
        ], $userId, $request->getIp());

        $created = $this->repo->find($id);
        return Response::jsonSuccess($created, 201);
    }

    /**
     * Update client organization.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $existing = $this->repo->find($id);

        if (!$existing) {
            throw new NotFoundException("Client organization with ID {$id} not found.");
        }

        $body = $request->body();

        $errors = [];
        if (empty(trim((string)($body['legal_name'] ?? '')))) {
            $errors['legal_name'] = 'Legal entity name is required.';
        }
        if (empty(trim((string)($body['country'] ?? '')))) {
            $errors['country'] = 'Country is required.';
        }

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Validation failed.');
        }

        $this->repo->update($id, $body);

        $currentUser = SessionManager::user();
        $userId = $currentUser ? (int)$currentUser['id'] : null;
        ActivityLogger::log('organization.updated', 'ClientOrganization', $id, [
            'legal_name' => $body['legal_name'],
            'status'     => $body['status'] ?? $existing['status'],
        ], $userId, $request->getIp());

        $updated = $this->repo->find($id);
        return Response::jsonSuccess($updated);
    }

    /**
     * Delete client organization.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $existing = $this->repo->find($id);

        if (!$existing) {
            throw new NotFoundException("Client organization with ID {$id} not found.");
        }

        $projects = $this->repo->getProjects($id);
        if (!empty($projects)) {
            throw new ValidationException([
                'organization' => 'Organization is referenced by ' . count($projects) . ' carbon project(s).',
            ], 'Cannot delete organization with active or historical carbon projects.');
        }

        $this->repo->delete($id);

        $currentUser = SessionManager::user();
        $userId = $currentUser ? (int)$currentUser['id'] : null;
        ActivityLogger::log('organization.deleted', 'ClientOrganization', $id, [
            'legal_name' => $existing['legal_name'],
        ], $userId, $request->getIp());

        return Response::jsonSuccess(['message' => 'Organization deleted successfully.']);
    }

    /**
     * Provision a client portal login user for this organization.
     */
    public function provisionUser(Request $request): Response
    {
        $orgId = (int)$request->param('id');
        $org = $this->repo->find($orgId);

        if (!$org) {
            throw new NotFoundException("Client organization with ID {$orgId} not found.");
        }

        $body = $request->body();
        $name = trim((string)($body['name'] ?? ''));
        $email = trim((string)($body['email'] ?? ''));
        $password = (string)($body['password'] ?? '');
        $position = trim((string)($body['position'] ?? ''));
        $isPrimary = !empty($body['is_primary_contact']) ? 1 : 0;
        $canSign = !empty($body['can_sign_documents']) ? 1 : 0;
        $canSubmit = !empty($body['can_submit_evidence']) ? 1 : 1;

        $errors = [];
        if (empty($name)) {
            $errors['name'] = 'Full name is required.';
        }
        if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors['email'] = 'A valid email address is required.';
        }
        if (strlen($password) < 8) {
            $errors['password'] = 'Password must be at least 8 characters.';
        }

        if (!empty($errors)) {
            throw new ValidationException($errors, 'User validation failed.');
        }

        // Check if email already exists in admin_users
        $check = $this->pdo->prepare("SELECT id FROM admin_users WHERE email = :email LIMIT 1");
        $check->execute(['email' => $email]);
        if ($check->fetch()) {
            throw new ValidationException(['email' => 'An account with this email already exists.'], 'Email already in use.');
        }

        $this->pdo->beginTransaction();
        try {
            $hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);
            $userStmt = $this->pdo->prepare("INSERT INTO admin_users (name, email, password_hash, role, status)
                VALUES (:name, :email, :hash, 'client_user', 'active')");
            $userStmt->execute([
                'name'  => $name,
                'email' => $email,
                'hash'  => $hash,
            ]);
            $adminUserId = (int)$this->pdo->lastInsertId();

            $clientStmt = $this->pdo->prepare("INSERT INTO client_users (
                    organization_id, admin_user_id, position, is_primary_contact,
                    can_sign_documents, can_submit_evidence
                ) VALUES (
                    :org_id, :user_id, :position, :primary, :sign, :submit
                )");
            $clientStmt->execute([
                'org_id'   => $orgId,
                'user_id'  => $adminUserId,
                'position' => $position,
                'primary'  => $isPrimary,
                'sign'     => $canSign,
                'submit'   => $canSubmit,
            ]);

            $this->pdo->commit();

            $currentUser = SessionManager::user();
            $userId = $currentUser ? (int)$currentUser['id'] : null;
            ActivityLogger::log('client_user.provisioned', 'ClientUser', $adminUserId, [
                'organization_id' => $orgId,
                'email'           => $email,
                'position'        => $position,
            ], $userId, $request->getIp());

            return Response::jsonSuccess([
                'id'            => $adminUserId,
                'name'          => $name,
                'email'         => $email,
                'position'      => $position,
                'organization'  => $org['legal_name'],
            ], 201);
        } catch (\Throwable $e) {
            $this->pdo->rollBack();
            throw new ApiException("Failed to provision client user: " . $e->getMessage(), 500);
        }
    }
}
