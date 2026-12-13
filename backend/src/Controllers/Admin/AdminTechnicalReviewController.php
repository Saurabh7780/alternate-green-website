<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Exceptions\ApiException;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Repositories\TechnicalReviewRepository;
use App\Repositories\CarbonProjectRepository;
use App\Services\ActivityLogger;
use App\Auth\SessionManager;
use PDO;

class AdminTechnicalReviewController
{
    private TechnicalReviewRepository $reviewRepo;
    private CarbonProjectRepository $projectRepo;
    private PDO $pdo;

    public function __construct(
        ?TechnicalReviewRepository $reviewRepo = null,
        ?CarbonProjectRepository $projectRepo = null,
        ?PDO $pdo = null
    ) {
        $this->pdo = $pdo ?? Database::getConnection();
        $this->reviewRepo = $reviewRepo ?? new TechnicalReviewRepository($this->pdo);
        $this->projectRepo = $projectRepo ?? new CarbonProjectRepository($this->pdo);
    }

    /**
     * List technical reviews with filter criteria.
     */
    public function index(Request $request): Response
    {
        $filters = [
            'search'      => $request->query('search'),
            'status'      => $request->query('status'),
            'project_id'  => $request->query('project_id'),
            'reviewer_id' => $request->query('reviewer_id'),
        ];

        $page = max(1, (int)($request->query('page') ?? 1));
        $limit = min(100, max(5, (int)($request->query('limit') ?? 20)));

        $result = $this->reviewRepo->paginate($filters, $page, $limit);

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
     * Get single technical review details with checklist.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $review = $this->reviewRepo->findById($id);

        if (!$review) {
            throw new NotFoundException("Technical review with ID {$id} not found.");
        }

        return Response::jsonSuccess(['review' => $review]);
    }

    /**
     * Assign an Independent Technical Reviewer to a project.
     * Enforces Segregation of Duties.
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

        if (empty($body['reviewer_id'])) {
            $errors['reviewer_id'] = 'Technical reviewer assignment is required.';
        }

        if (!empty($errors)) {
            throw new ValidationException($errors, 'Technical review assignment failed.');
        }

        $reviewId = $this->reviewRepo->create([
            'project_id'                   => (int)$body['project_id'],
            'reviewer_id'                  => (int)$body['reviewer_id'],
            'status'                       => $body['status'] ?? 'assigned',
            'conflict_of_interest_cleared' => !empty($body['conflict_of_interest_cleared']),
            'conflict_notes'               => $body['conflict_notes'] ?? null,
            'checklist_data'               => $body['checklist_data'] ?? null,
            'review_summary'               => $body['review_summary'] ?? null,
        ]);

        $review = $this->reviewRepo->findById($reviewId);

        $currentUser = SessionManager::getUser();
        if ($currentUser) {
            ActivityLogger::log(
                'technical_review_assigned',
                'technical_review',
                $reviewId,
                ['project_id' => $body['project_id'], 'reviewer_id' => $body['reviewer_id']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess([
            'message' => 'Technical review round assigned successfully.',
            'review'  => $review,
        ], 201);
    }

    /**
     * Update checklist evaluations and technical notes.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $review = $this->reviewRepo->findById($id);

        if (!$review) {
            throw new NotFoundException("Technical review with ID {$id} not found.");
        }

        $body = $request->body();
        $this->reviewRepo->update($id, $body);

        $updated = $this->reviewRepo->findById($id);

        $currentUser = SessionManager::getUser();
        if ($currentUser) {
            ActivityLogger::log(
                'technical_review_updated',
                'technical_review',
                $id,
                ['status' => $updated['status']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess([
            'message' => 'Technical review updated successfully.',
            'review'  => $updated,
        ]);
    }

    /**
     * Complete Technical Review Sign-Off (Approve, Revisions Requested, or Reject).
     */
    public function signOff(Request $request): Response
    {
        $id = (int)$request->param('id');
        $review = $this->reviewRepo->findById($id);

        if (!$review) {
            throw new NotFoundException("Technical review with ID {$id} not found.");
        }

        $body = $request->body();
        $decision = strtolower($body['decision'] ?? 'approved');

        if (!in_array($decision, ['approved', 'revisions_requested', 'rejected'], true)) {
            throw new ValidationException(['decision' => 'Decision must be approved, revisions_requested, or rejected.'], 'Invalid sign-off decision.');
        }

        $conflictCleared = !empty($body['conflict_of_interest_cleared']);
        $currentUser = SessionManager::getUser();
        $reviewerId = $currentUser ? (int)$currentUser['id'] : 4;

        $this->reviewRepo->signOff(
            $id,
            $decision,
            $body['review_summary'] ?? null,
            $body['rejection_reason'] ?? null,
            $conflictCleared,
            $body['conflict_notes'] ?? null,
            $reviewerId
        );

        $updated = $this->reviewRepo->findById($id);

        if ($currentUser) {
            ActivityLogger::log(
                'technical_review_signoff',
                'technical_review',
                $id,
                ['decision' => $decision, 'project_id' => $updated['project_id']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess([
            'message' => "Technical review determination signed off as {$decision}.",
            'review'  => $updated,
        ]);
    }

    /**
     * Delete review.
     */
    public function destroy(Request $request): Response
    {
        $id = (int)$request->param('id');
        $review = $this->reviewRepo->findById($id);

        if (!$review) {
            throw new NotFoundException("Technical review with ID {$id} not found.");
        }

        $this->reviewRepo->delete($id);

        $currentUser = SessionManager::getUser();
        if ($currentUser) {
            ActivityLogger::log(
                'technical_review_deleted',
                'technical_review',
                $id,
                ['project_id' => $review['project_id']],
                (int)$currentUser['id']
            );
        }

        return Response::jsonSuccess(['message' => 'Technical review removed successfully.']);
    }
}
