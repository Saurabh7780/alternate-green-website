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
use App\Utils\HtmlSanitizer;
use App\Utils\SlugHelper;
use PDO;

class AdminJobController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all job postings.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT id, slug, title, sector, location, employment_type,
            application_deadline, status, sort_order, created_at, updated_at
            FROM job_openings
            ORDER BY sort_order ASC, id ASC");
        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * Show single job opening by ID.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM job_openings WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $job = $stmt->fetch();

        if (!$job) {
            throw new NotFoundException("Job opening with ID {$id} not found.");
        }

        return Response::jsonSuccess($job);
    }

    /**
     * Create job opening.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();
        $title = trim((string)($body['title'] ?? ''));
        $rawSlug = trim((string)($body['slug'] ?? ''));
        $sector = trim((string)($body['sector'] ?? ''));
        $location = trim((string)($body['location'] ?? ''));
        $description = trim((string)($body['description'] ?? ''));

        if (empty($title) || empty($sector) || empty($location) || empty($description)) {
            throw new ValidationException(['fields' => ['Title, sector, location, and description are required.']]);
        }

        $slug = !empty($rawSlug) ? SlugHelper::slugify($rawSlug) : SlugHelper::slugify($title);
        if (!SlugHelper::isUnique($this->pdo, 'job_openings', $slug)) {
            throw new ApiException("Slug '{$slug}' is already taken.", 409, 'SLUG_EXISTS');
        }

        $cleanDesc = HtmlSanitizer::clean($description);
        $cleanReq = isset($body['requirements']) ? HtmlSanitizer::clean((string)$body['requirements']) : null;
        $cleanBen = isset($body['benefits']) ? HtmlSanitizer::clean((string)$body['benefits']) : null;

        $type = in_array($body['employment_type'] ?? '', ['Full-time', 'Part-time', 'Contract', 'Hybrid', 'Remote'], true) 
            ? $body['employment_type'] : 'Full-time';
        $status = in_array($body['status'] ?? '', ['draft', 'open', 'closed', 'archived'], true) ? $body['status'] : 'open';

        $stmt = $this->pdo->prepare("INSERT INTO job_openings (
            slug, title, sector, location, employment_type, description,
            requirements, benefits, application_deadline, status, sort_order
        ) VALUES (
            :slug, :title, :sector, :location, :type, :description,
            :requirements, :benefits, :deadline, :status, :sort_order
        )");

        $stmt->execute([
            'slug'         => $slug,
            'title'        => $title,
            'sector'       => $sector,
            'location'     => $location,
            'type'         => $type,
            'description'  => $cleanDesc,
            'requirements' => $cleanReq,
            'benefits'     => $cleanBen,
            'deadline'     => $body['application_deadline'] ?? null,
            'status'       => $status,
            'sort_order'   => (int)($body['sort_order'] ?? 0),
        ]);

        $jobId = (int)$this->pdo->lastInsertId();

        ActivityLogger::log('job.created', 'JobOpening', $jobId, ['title' => $title, 'slug' => $slug], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['id' => $jobId, 'slug' => $slug, 'message' => 'Job opening created successfully.'], 201);
    }

    /**
     * Update job opening.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM job_openings WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $existing = $stmt->fetch();

        if (!$existing) {
            throw new NotFoundException("Job opening with ID {$id} not found.");
        }

        $body = $request->body();
        $title = trim((string)($body['title'] ?? $existing['title']));
        $rawSlug = trim((string)($body['slug'] ?? $existing['slug']));
        $slug = SlugHelper::slugify($rawSlug);

        if (!SlugHelper::isUnique($this->pdo, 'job_openings', $slug, $id)) {
            throw new ApiException("Slug '{$slug}' is already taken.", 409, 'SLUG_EXISTS');
        }

        $cleanDesc = isset($body['description']) ? HtmlSanitizer::clean((string)$body['description']) : $existing['description'];
        $cleanReq = isset($body['requirements']) ? HtmlSanitizer::clean((string)$body['requirements']) : $existing['requirements'];
        $cleanBen = isset($body['benefits']) ? HtmlSanitizer::clean((string)$body['benefits']) : $existing['benefits'];

        $update = $this->pdo->prepare("UPDATE job_openings SET
            slug = :slug,
            title = :title,
            sector = :sector,
            location = :location,
            employment_type = :type,
            description = :description,
            requirements = :requirements,
            benefits = :benefits,
            application_deadline = :deadline,
            status = :status,
            sort_order = :sort_order,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

        $update->execute([
            'slug'         => $slug,
            'title'        => $title,
            'sector'       => $body['sector'] ?? $existing['sector'],
            'location'     => $body['location'] ?? $existing['location'],
            'type'         => $body['employment_type'] ?? $existing['employment_type'],
            'description'  => $cleanDesc,
            'requirements' => $cleanReq,
            'benefits'     => $cleanBen,
            'deadline'     => $body['application_deadline'] ?? $existing['application_deadline'],
            'status'       => $body['status'] ?? $existing['status'],
            'sort_order'   => isset($body['sort_order']) ? (int)$body['sort_order'] : (int)$existing['sort_order'],
            'id'           => $id,
        ]);

        ActivityLogger::log('job.updated', 'JobOpening', $id, ['slug' => $slug], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Job opening updated successfully.']);
    }

    /**
     * Delete job opening.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $this->pdo->prepare("DELETE FROM job_openings WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('job.deleted', 'JobOpening', $id, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Job opening deleted successfully.']);
    }

    /**
     * Publish/toggle status of job opening.
     */
    public function publish(Request $request): Response
    {
        $id = (int)$request->param('id');
        $body = $request->body();
        $targetStatus = in_array($body['status'] ?? '', ['open', 'closed', 'draft'], true) ? $body['status'] : 'open';

        $this->pdo->prepare("UPDATE job_openings SET status = :status, updated_at = CURRENT_TIMESTAMP WHERE id = :id")
            ->execute(['status' => $targetStatus, 'id' => $id]);

        ActivityLogger::log("job.status_{$targetStatus}", 'JobOpening', $id, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => "Job opening status set to {$targetStatus}.", 'status' => $targetStatus]);
    }
}
