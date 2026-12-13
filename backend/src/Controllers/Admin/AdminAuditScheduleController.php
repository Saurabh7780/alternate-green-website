<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Exceptions\ApiException;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\AuditScheduleRepository;
use App\Repositories\CarbonProjectRepository;
use App\Services\ActivityLogger;
use App\Auth\SessionManager;
use PDO;

class AdminAuditScheduleController
{
    private AuditScheduleRepository $auditRepo;
    private CarbonProjectRepository $projectRepo;
    private PDO $pdo;

    public function __construct(
        ?AuditScheduleRepository $auditRepo = null,
        ?CarbonProjectRepository $projectRepo = null,
        ?PDO $pdo = null
    ) {
        $this->pdo = $pdo ?? Database::getConnection();
        $this->auditRepo = $auditRepo ?? new AuditScheduleRepository($this->pdo);
        $this->projectRepo = $projectRepo ?? new CarbonProjectRepository($this->pdo);
    }

    /**
     * List audit schedules with filter criteria and pagination.
     */
    public function index(Request $request): Response
    {
        $filters = [
            'search'          => $request->query('search'),
            'status'          => $request->query('status'),
            'audit_type'      => $request->query('audit_type'),
            'project_id'      => $request->query('project_id'),
            'lead_auditor_id' => $request->query('lead_auditor_id'),
            'date_from'       => $request->query('date_from'),
            'date_to'         => $request->query('date_to'),
        ];

        $page = max(1, (int)($request->query('page') ?? 1));
        $limit = min(100, max(5, (int)($request->query('limit') ?? 20)));

        $result = $this->auditRepo->paginate($filters, $page, $limit);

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
     * Get single audit schedule details.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $audit = $this->auditRepo->findById($id);

        if (!$audit) {
            throw new NotFoundException("Audit schedule with ID {$id} not found.");
        }

        return Response::jsonSuccess(['audit' => $audit]);
    }

    /**
     * Schedule a new site visit or remote assessment.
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

        if (empty($body['audit_title']) || trim($body['audit_title']) === '') {
            $errors['audit_title'] = 'Audit title or assessment mission description is required.';
        }

        $auditType = $body['audit_type'] ?? 'on_site';
        if (!in_array($auditType, ['on_site', 'remote', 'hybrid'], true)) {
            $errors['audit_type'] = 'Audit type must be on_site, remote, or hybrid.';
        }

        if (empty($body['lead_auditor_id'])) {
            $errors['lead_auditor_id'] = 'Lead auditor assignment is required.';
        }

        if (empty($body['start_date']) || !strtotime($body['start_date'])) {
            $errors['start_date'] = 'Valid audit start date (YYYY-MM-DD) is required.';
        }

        if (empty($body['end_date']) || !strtotime($body['end_date'])) {
            $errors['end_date'] = 'Valid audit end date (YYYY-MM-DD) is required.';
        } elseif (!empty($body['start_date']) && strtotime($body['end_date']) < strtotime($body['start_date'])) {
            $errors['end_date'] = 'Audit end date cannot be earlier than start date.';
        }

        if (empty($body['scope_objectives']) || trim($body['scope_objectives']) === '') {
            $errors['scope_objectives'] = 'Audit scope and objective details are required.';
        }

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Audit schedule validation failed.');
        }

        $auditId = $this->auditRepo->create([
            'project_id'       => (int)$body['project_id'],
            'audit_title'      => trim($body['audit_title']),
            'audit_type'       => $auditType,
            'lead_auditor_id'  => (int)$body['lead_auditor_id'],
            'start_date'       => $body['start_date'],
            'end_date'         => $body['end_date'],
            'location'         => !empty($body['location']) ? trim($body['location']) : null,
            'scope_objectives' => trim($body['scope_objectives']),
            'status'           => $body['status'] ?? 'scheduled',
            'meeting_notes'    => !empty($body['meeting_notes']) ? trim($body['meeting_notes']) : null,
        ]);

        $audit = $this->auditRepo->findById($auditId);

        $currentUser = SessionManager::getUser();
        if ($currentUser) {
            ActivityLogger::log(
                'audit_scheduled',
                'audit_schedule',
                $auditId,
                ['title' => $audit['audit_title'], 'project_id' => $body['project_id']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess([
            'message' => 'Audit schedule recorded successfully.',
            'audit'   => $audit,
        ], 201);
    }

    /**
     * Update audit schedule, dates, status, or meeting notes.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $audit = $this->auditRepo->findById($id);

        if (!$audit) {
            throw new NotFoundException("Audit schedule with ID {$id} not found.");
        }

        $body = $request->json();
        $errors = [];

        if (isset($body['start_date']) && !strtotime($body['start_date'])) {
            $errors['start_date'] = 'Start date must be a valid date.';
        }

        if (isset($body['end_date']) && !strtotime($body['end_date'])) {
            $errors['end_date'] = 'End date must be a valid date.';
        }

        $startDate = $body['start_date'] ?? $audit['start_date'];
        $endDate = $body['end_date'] ?? $audit['end_date'];
        if (strtotime($endDate) < strtotime($startDate)) {
            $errors['end_date'] = 'End date cannot be earlier than start date.';
        }

        if (isset($body['audit_type']) && !in_array($body['audit_type'], ['on_site', 'remote', 'hybrid'], true)) {
            $errors['audit_type'] = 'Audit type must be on_site, remote, or hybrid.';
        }

        if (isset($body['status']) && !in_array($body['status'], ['scheduled', 'in_progress', 'completed', 'rescheduled', 'cancelled'], true)) {
            $errors['status'] = 'Invalid audit status.';
        }

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Audit update validation failed.');
        }

        $this->auditRepo->update($id, $body);

        $updatedAudit = $this->auditRepo->findById($id);

        $currentUser = SessionManager::getUser();
        if ($currentUser) {
            ActivityLogger::log(
                'audit_updated',
                'audit_schedule',
                $id,
                ['title' => $updatedAudit['audit_title'], 'status' => $updatedAudit['status']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess([
            'message' => 'Audit schedule updated successfully.',
            'audit'   => $updatedAudit,
        ]);
    }

    /**
     * Get calendar events across a date range.
     */
    public function calendar(Request $request): Response
    {
        $start = $request->query('start_date') ?? date('Y-m-01');
        $end = $request->query('end_date') ?? date('Y-m-t', strtotime('+1 month'));
        $projectId = $request->query('project_id') ? (int)$request->query('project_id') : null;

        $events = $this->auditRepo->getCalendarEvents($start, $end, $projectId);

        return Response::jsonSuccess([
            'events' => $events,
            'start'  => $start,
            'end'    => $end,
        ]);
    }

    /**
     * Delete an audit schedule.
     */
    public function destroy(Request $request): Response
    {
        $id = (int)$request->param('id');
        $audit = $this->auditRepo->findById($id);

        if (!$audit) {
            throw new NotFoundException("Audit schedule with ID {$id} not found.");
        }

        $this->auditRepo->delete($id);

        $currentUser = SessionManager::getUser();
        if ($currentUser) {
            ActivityLogger::log(
                'audit_deleted',
                'audit_schedule',
                $id,
                ['title' => $audit['audit_title']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess(['message' => 'Audit schedule deleted successfully.']);
    }
}
