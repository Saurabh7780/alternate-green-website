<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Exceptions\ApiException;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\VerificationReportRepository;
use App\Repositories\CarbonProjectRepository;
use App\Services\ActivityLogger;
use App\Auth\SessionManager;
use PDO;

class AdminVerificationReportController
{
    private VerificationReportRepository $reportRepo;
    private CarbonProjectRepository $projectRepo;
    private PDO $pdo;

    public function __construct(
        ?VerificationReportRepository $reportRepo = null,
        ?CarbonProjectRepository $projectRepo = null,
        ?PDO $pdo = null
    ) {
        $this->pdo = $pdo ?? Database::getConnection();
        $this->reportRepo = $reportRepo ?? new VerificationReportRepository($this->pdo);
        $this->projectRepo = $projectRepo ?? new CarbonProjectRepository($this->pdo);
    }

    /**
     * List verification reports with filter criteria.
     */
    public function index(Request $request): Response
    {
        $filters = [
            'search'             => $request->query('search'),
            'status'             => $request->query('status'),
            'report_type'        => $request->query('report_type'),
            'decision_statement' => $request->query('decision_statement'),
            'project_id'         => $request->query('project_id'),
        ];

        $page = max(1, (int)($request->query('page') ?? 1));
        $limit = min(100, max(5, (int)($request->query('limit') ?? 20)));

        $result = $this->reportRepo->paginate($filters, $page, $limit);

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
     * Get single verification report details.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $report = $this->reportRepo->findById($id);

        if (!$report) {
            throw new NotFoundException("Verification report with ID {$id} not found.");
        }

        return Response::jsonSuccess(['report' => $report]);
    }

    /**
     * Create verification report draft.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();
        $errors = [];

        if (empty($body['project_id'])) {
            $errors['project_id'] = 'Carbon project selection is required.';
        } else {
            $project = $this->projectRepo->find((int)$body['project_id']);
            if (!$project) {
                $errors['project_id'] = 'Specified carbon project does not exist.';
            }
        }

        $reportType = $body['report_type'] ?? 'verification';
        if (!in_array($reportType, ['validation', 'verification', 'combined'], true)) {
            $errors['report_type'] = 'Report type must be validation, verification, or combined.';
        }

        if (empty($body['decision_rationale']) || trim($body['decision_rationale']) === '') {
            $errors['decision_rationale'] = 'Executive summary and technical rationale are required.';
        }

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Report draft creation failed.');
        }

        $reportId = $this->reportRepo->create([
            'project_id'                    => (int)$body['project_id'],
            'report_type'                   => $reportType,
            'report_number'                 => !empty($body['report_number']) ? trim($body['report_number']) : null,
            'version'                       => $body['version'] ?? '1.0',
            'status'                        => 'draft',
            'decision_statement'            => $body['decision_statement'] ?? 'positive_opinion',
            'decision_rationale'            => trim($body['decision_rationale']),
            'verified_ghg_reductions_tco2e' => isset($body['verified_ghg_reductions_tco2e']) ? (float)$body['verified_ghg_reductions_tco2e'] : null,
            'signatory_id'                  => !empty($body['signatory_id']) ? (int)$body['signatory_id'] : null,
        ]);

        $report = $this->reportRepo->findById($reportId);

        $currentUser = SessionManager::getUser();
        if ($currentUser) {
            ActivityLogger::log(
                'report_draft_created',
                'verification_report',
                $reportId,
                ['number' => $report['report_number'], 'project_id' => $body['project_id']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess([
            'message' => 'Verification report draft compiled successfully.',
            'report'  => $report,
        ], 201);
    }

    /**
     * Update report draft content.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $report = $this->reportRepo->findById($id);

        if (!$report) {
            throw new NotFoundException("Verification report with ID {$id} not found.");
        }

        if ($report['status'] === 'issued') {
            throw new ValidationException(['status' => 'Formally issued reports are cryptographically locked and cannot be edited. Create a new revision version.'], 'Report is locked.');
        }

        $body = $request->body();
        $this->reportRepo->update($id, $body);

        $updated = $this->reportRepo->findById($id);

        $currentUser = SessionManager::getUser();
        if ($currentUser) {
            ActivityLogger::log(
                'report_updated',
                'verification_report',
                $id,
                ['number' => $updated['report_number']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess([
            'message' => 'Verification report updated successfully.',
            'report'  => $updated,
        ]);
    }

    /**
     * Formally Issue Report & Final Assurance Opinion Statement.
     * NON-BYPASSABLE VVB GATE: Open Major CARs block positive opinions!
     */
    public function issue(Request $request): Response
    {
        $id = (int)$request->param('id');
        $report = $this->reportRepo->findById($id);

        if (!$report) {
            throw new NotFoundException("Verification report with ID {$id} not found.");
        }

        $body = $request->body();
        $decisionStatement = $body['decision_statement'] ?? 'positive_opinion';
        $decisionRationale = $body['decision_rationale'] ?? $report['decision_rationale'];
        $verifiedTco2e = isset($body['verified_ghg_reductions_tco2e'])
            ? (float)$body['verified_ghg_reductions_tco2e']
            : ($report['verified_ghg_reductions_tco2e'] ? (float)$report['verified_ghg_reductions_tco2e'] : null);

        $currentUser = SessionManager::getUser();
        $signatoryId = $currentUser ? (int)$currentUser['id'] : 5;

        // Execute issuance through repository gatekeeper
        $this->reportRepo->issueReport(
            $id,
            $decisionStatement,
            $decisionRationale,
            $verifiedTco2e,
            $signatoryId
        );

        $issued = $this->reportRepo->findById($id);

        if ($currentUser) {
            ActivityLogger::log(
                'report_issued',
                'verification_report',
                $id,
                ['number' => $issued['report_number'], 'opinion' => $decisionStatement],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess([
            'message' => "Verification Statement {$issued['report_number']} successfully issued with formal {$decisionStatement}.",
            'report'  => $issued,
        ]);
    }

    /**
     * Delete report (only if draft).
     */
    public function destroy(Request $request): Response
    {
        $id = (int)$request->param('id');
        $report = $this->reportRepo->findById($id);

        if (!$report) {
            throw new NotFoundException("Verification report with ID {$id} not found.");
        }

        if ($report['status'] === 'issued') {
            throw new ValidationException(['status' => 'Issued verification statements cannot be deleted due to audit trail preservation.'], 'Cannot delete issued statement.');
        }

        $this->reportRepo->delete($id);

        $currentUser = SessionManager::getUser();
        if ($currentUser) {
            ActivityLogger::log(
                'report_deleted',
                'verification_report',
                $id,
                ['number' => $report['report_number']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess(['message' => 'Report draft removed successfully.']);
    }
}
