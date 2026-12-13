<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Exceptions\ApiException;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\FindingRepository;
use App\Repositories\CarbonProjectRepository;
use App\Services\ActivityLogger;
use App\Auth\SessionManager;
use PDO;

class AdminFindingController
{
    private FindingRepository $findingRepo;
    private CarbonProjectRepository $projectRepo;
    private PDO $pdo;

    public function __construct(
        ?FindingRepository $findingRepo = null,
        ?CarbonProjectRepository $projectRepo = null,
        ?PDO $pdo = null
    ) {
        $this->pdo = $pdo ?? Database::getConnection();
        $this->findingRepo = $findingRepo ?? new FindingRepository($this->pdo);
        $this->projectRepo = $projectRepo ?? new CarbonProjectRepository($this->pdo);
    }

    /**
     * List findings with multi-criteria filtering.
     */
    public function index(Request $request): Response
    {
        $filters = [
            'search'     => $request->query('search'),
            'category'   => $request->query('category'),
            'severity'   => $request->query('severity'),
            'status'     => $request->query('status'),
            'project_id' => $request->query('project_id'),
        ];

        $page = max(1, (int)($request->query('page') ?? 1));
        $limit = min(100, max(5, (int)($request->query('limit') ?? 20)));

        $result = $this->findingRepo->paginate($filters, $page, $limit);

        return Response::jsonSuccess([
            'items'      => $result['data'],
            'pagination' => [
                'page'        => $result['page'],
                'per_page'    => $result['per_page'],
                'total'       => $result['total'],
                'total_pages' => $result['last_page'],
            ],
            'filters'    => $filters,
        ]);
    }

    /**
     * Get single finding details.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $finding = $this->findingRepo->findById($id);

        if (!$finding) {
            throw new NotFoundException("Finding with ID {$id} not found.");
        }

        return Response::jsonSuccess(['finding' => $finding]);
    }

    /**
     * Get findings summary statistics for a project.
     */
    public function summary(Request $request): Response
    {
        $projectId = (int)$request->param('id');
        $project = $this->projectRepo->find($projectId);

        if (!$project) {
            throw new NotFoundException("Carbon project with ID {$projectId} not found.");
        }

        $summary = $this->findingRepo->getSummaryByProject($projectId);

        return Response::jsonSuccess([
            'project_id' => $projectId,
            'summary'    => $summary,
        ]);
    }

    /**
     * Issue a new CAR / CL / FAR / NIR finding.
     */
    public function store(Request $request): Response
    {
        $body = $request->json();
        $errors = [];

        if (empty($body['project_id'])) {
            $errors['project_id'] = 'Carbon project selection is required.';
        } else {
            $project = $this->projectRepo->find((int)$body['project_id']);
            if (!$project) {
                $errors['project_id'] = 'Specified carbon project does not exist.';
            }
        }

        $category = strtoupper($body['category'] ?? 'CAR');
        if (!in_array($category, ['CAR', 'CL', 'FAR', 'NIR'], true)) {
            $errors['category'] = 'Category must be CAR, CL, FAR, or NIR.';
        }

        if (empty($body['standard_reference']) || trim($body['standard_reference']) === '') {
            $errors['standard_reference'] = 'Standard or methodology clause reference is required.';
        }

        if (empty($body['description']) || trim($body['description']) === '') {
            $errors['description'] = 'Finding statement and non-conformity description is required.';
        }

        $severity = strtolower($body['severity'] ?? 'major');
        if (!in_array($severity, ['critical', 'major', 'minor', 'observation'], true)) {
            $errors['severity'] = 'Severity must be critical, major, minor, or observation.';
        }

        if (empty($body['due_date']) || !strtotime($body['due_date'])) {
            $errors['due_date'] = 'A valid response due date (YYYY-MM-DD) is required.';
        }

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Finding issuance validation failed.');
        }

        $currentUser = SessionManager::getUser();
        $creatorId = $currentUser ? (int)$currentUser['id'] : null;

        $findingId = $this->findingRepo->create([
            'project_id'         => (int)$body['project_id'],
            'finding_code'       => !empty($body['finding_code']) ? trim($body['finding_code']) : null,
            'category'           => $category,
            'standard_reference' => trim($body['standard_reference']),
            'description'        => trim($body['description']),
            'evidence_reference' => !empty($body['evidence_reference']) ? trim($body['evidence_reference']) : null,
            'severity'           => $severity,
            'status'             => $body['status'] ?? 'issued',
            'due_date'           => $body['due_date'],
            'created_by'         => $creatorId,
        ]);

        $finding = $this->findingRepo->findById($findingId);

        if ($currentUser) {
            ActivityLogger::log(
                'finding_issued',
                'carbon_project_finding',
                $findingId,
                ['code' => $finding['finding_code'], 'category' => $category, 'project_id' => $body['project_id']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess([
            'message' => 'Finding recorded and issued successfully.',
            'finding' => $finding,
        ], 201);
    }

    /**
     * Update finding metadata (standard ref, description, due date).
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $finding = $this->findingRepo->findById($id);

        if (!$finding) {
            throw new NotFoundException("Finding with ID {$id} not found.");
        }

        $body = $request->json();
        $errors = [];

        if (isset($body['category']) && !in_array(strtoupper($body['category']), ['CAR', 'CL', 'FAR', 'NIR'], true)) {
            $errors['category'] = 'Category must be CAR, CL, FAR, or NIR.';
        }

        if (isset($body['severity']) && !in_array(strtolower($body['severity']), ['critical', 'major', 'minor', 'observation'], true)) {
            $errors['severity'] = 'Severity must be critical, major, minor, or observation.';
        }

        if (isset($body['due_date']) && !strtotime($body['due_date'])) {
            $errors['due_date'] = 'Due date must be a valid date.';
        }

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Finding update validation failed.');
        }

        $this->findingRepo->update($id, $body);

        $updatedFinding = $this->findingRepo->findById($id);

        $currentUser = SessionManager::getUser();
        if ($currentUser) {
            ActivityLogger::log(
                'finding_updated',
                'carbon_project_finding',
                $id,
                ['code' => $updatedFinding['finding_code']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess([
            'message' => 'Finding updated successfully.',
            'finding' => $updatedFinding,
        ]);
    }

    /**
     * Submit client response to a finding.
     */
    public function respond(Request $request): Response
    {
        $id = (int)$request->param('id');
        $finding = $this->findingRepo->findById($id);

        if (!$finding) {
            throw new NotFoundException("Finding with ID {$id} not found.");
        }

        $body = $request->json();
        if (empty($body['client_response']) || trim($body['client_response']) === '') {
            throw new ValidationException(['client_response' => 'Client corrective response description is required.'], 'Response validation failed.');
        }

        $currentUser = SessionManager::getUser();
        $userId = $currentUser ? (int)$currentUser['id'] : null;

        $this->findingRepo->recordClientResponse($id, trim($body['client_response']), $userId);

        $updated = $this->findingRepo->findById($id);

        if ($currentUser) {
            ActivityLogger::log(
                'finding_client_response',
                'carbon_project_finding',
                $id,
                ['code' => $updated['finding_code']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess([
            'message' => 'Corrective response registered successfully.',
            'finding' => $updated,
        ]);
    }

    /**
     * Review client response (Auditor decision: close, request clarification, or reject).
     */
    public function review(Request $request): Response
    {
        $id = (int)$request->param('id');
        $finding = $this->findingRepo->findById($id);

        if (!$finding) {
            throw new NotFoundException("Finding with ID {$id} not found.");
        }

        $body = $request->json();
        $decision = strtolower($body['decision'] ?? '');

        if (!in_array($decision, ['close', 'accepted', 'clarify', 'clarification_needed', 'reopen'], true)) {
            throw new ValidationException(['decision' => 'Decision must be close, clarify, or reopen.'], 'Review validation failed.');
        }

        if (($decision === 'close' || $decision === 'accepted') && empty($body['closure_rationale'])) {
            // Require closure rationale for audit trail integrity
            throw new ValidationException(['closure_rationale' => 'Auditor closure rationale is required to formally close a finding.'], 'Closure rationale required.');
        }

        $currentUser = SessionManager::getUser();
        $auditorId = $currentUser ? (int)$currentUser['id'] : 1;

        $this->findingRepo->reviewFinding(
            $id,
            $decision,
            $body['reviewer_comments'] ?? null,
            $body['closure_rationale'] ?? null,
            $auditorId
        );

        $updated = $this->findingRepo->findById($id);

        if ($currentUser) {
            ActivityLogger::log(
                'finding_reviewed',
                'carbon_project_finding',
                $id,
                ['code' => $updated['finding_code'], 'decision' => $decision],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess([
            'message' => "Finding {$updated['finding_code']} status updated to {$updated['status']}.",
            'finding' => $updated,
        ]);
    }

    /**
     * Delete a finding (only allowed if in draft or by administrator).
     */
    public function destroy(Request $request): Response
    {
        $id = (int)$request->param('id');
        $finding = $this->findingRepo->findById($id);

        if (!$finding) {
            throw new NotFoundException("Finding with ID {$id} not found.");
        }

        $this->findingRepo->delete($id);

        $currentUser = SessionManager::getUser();
        if ($currentUser) {
            ActivityLogger::log(
                'finding_deleted',
                'carbon_project_finding',
                $id,
                ['code' => $finding['finding_code']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess(['message' => 'Finding removed successfully.']);
    }
}
