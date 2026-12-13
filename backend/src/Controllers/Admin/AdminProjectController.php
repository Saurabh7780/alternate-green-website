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
use App\Utils\SlugHelper;
use PDO;

class AdminProjectController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all projects.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT id, title, slug, category, country, applicable_standards,
            impact_metrics, is_featured, sort_order, status, created_at, updated_at
            FROM projects
            ORDER BY sort_order ASC, id ASC");
        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * Show single project by ID.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM projects WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $project = $stmt->fetch();

        if (!$project) {
            throw new NotFoundException("Project with ID {$id} not found.");
        }

        return Response::jsonSuccess($project);
    }

    /**
     * Create project.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();
        $title = trim((string)($body['title'] ?? ''));
        $rawSlug = trim((string)($body['slug'] ?? ''));
        $category = trim((string)($body['category'] ?? ''));
        $country = trim((string)($body['country'] ?? ''));
        $description = trim((string)($body['project_description'] ?? ''));
        $standards = trim((string)($body['applicable_standards'] ?? ''));
        $metrics = trim((string)($body['impact_metrics'] ?? ''));
        $imageUrl = trim((string)($body['image_url'] ?? ''));

        if (empty($title) || empty($category) || empty($country) || empty($description) || empty($standards) || empty($metrics) || empty($imageUrl)) {
            throw new ValidationException(['fields' => ['All primary project fields are required.']]);
        }

        $slug = !empty($rawSlug) ? SlugHelper::slugify($rawSlug) : SlugHelper::slugify($title);
        if (!SlugHelper::isUnique($this->pdo, 'projects', $slug)) {
            throw new ApiException("Slug '{$slug}' is already taken.", 409, 'SLUG_EXISTS');
        }

        $status = in_array($body['status'] ?? '', ['draft', 'published', 'archived'], true) ? $body['status'] : 'published';
        $publishedAt = ($status === 'published') ? date('Y-m-d H:i:s') : null;

        $stmt = $this->pdo->prepare("INSERT INTO projects (
            title, slug, category, country, project_description, methodology,
            applicable_standards, impact_metrics, image_url, is_featured,
            sort_order, status, published_at
        ) VALUES (
            :title, :slug, :category, :country, :description, :methodology,
            :standards, :metrics, :image_url, :is_featured,
            :sort_order, :status, :published_at
        )");

        $stmt->execute([
            'title'        => $title,
            'slug'         => $slug,
            'category'     => $category,
            'country'      => $country,
            'description'  => $description,
            'methodology'  => $body['methodology'] ?? null,
            'standards'    => $standards,
            'metrics'      => $metrics,
            'image_url'    => $imageUrl,
            'is_featured'  => (int)($body['is_featured'] ?? 0),
            'sort_order'   => (int)($body['sort_order'] ?? 0),
            'status'       => $status,
            'published_at' => $publishedAt,
        ]);

        $projectId = (int)$this->pdo->lastInsertId();

        ActivityLogger::log('project.created', 'Project', $projectId, [
            'slug'  => $slug,
            'title' => $title,
        ], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess([
            'id'      => $projectId,
            'slug'    => $slug,
            'message' => 'Project created successfully.',
        ], 201);
    }

    /**
     * Update project.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM projects WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $existing = $stmt->fetch();

        if (!$existing) {
            throw new NotFoundException("Project with ID {$id} not found.");
        }

        $body = $request->body();
        $title = trim((string)($body['title'] ?? $existing['title']));
        $rawSlug = trim((string)($body['slug'] ?? $existing['slug']));
        $slug = SlugHelper::slugify($rawSlug);

        if (!SlugHelper::isUnique($this->pdo, 'projects', $slug, $id)) {
            throw new ApiException("Slug '{$slug}' is already taken.", 409, 'SLUG_EXISTS');
        }

        $status = in_array($body['status'] ?? '', ['draft', 'published', 'archived'], true) ? $body['status'] : $existing['status'];
        $publishedAt = $existing['published_at'];
        if ($status === 'published' && empty($publishedAt)) {
            $publishedAt = date('Y-m-d H:i:s');
        }

        $update = $this->pdo->prepare("UPDATE projects SET
            title = :title,
            slug = :slug,
            category = :category,
            country = :country,
            project_description = :description,
            methodology = :methodology,
            applicable_standards = :standards,
            impact_metrics = :metrics,
            image_url = :image_url,
            is_featured = :is_featured,
            sort_order = :sort_order,
            status = :status,
            published_at = :published_at,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

        $update->execute([
            'title'        => $title,
            'slug'         => $slug,
            'category'     => $body['category'] ?? $existing['category'],
            'country'      => $body['country'] ?? $existing['country'],
            'description'  => $body['project_description'] ?? $existing['project_description'],
            'methodology'  => $body['methodology'] ?? $existing['methodology'],
            'standards'    => $body['applicable_standards'] ?? $existing['applicable_standards'],
            'metrics'      => $body['impact_metrics'] ?? $existing['impact_metrics'],
            'image_url'    => $body['image_url'] ?? $existing['image_url'],
            'is_featured'  => isset($body['is_featured']) ? (int)$body['is_featured'] : (int)$existing['is_featured'],
            'sort_order'   => isset($body['sort_order']) ? (int)$body['sort_order'] : (int)$existing['sort_order'],
            'status'       => $status,
            'published_at' => $publishedAt,
            'id'           => $id,
        ]);

        ActivityLogger::log('project.updated', 'Project', $id, ['slug' => $slug], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Project updated successfully.']);
    }

    /**
     * Delete project.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $this->pdo->prepare("DELETE FROM projects WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('project.deleted', 'Project', $id, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Project deleted successfully.']);
    }

    /**
     * Publish/unpublish project.
     */
    public function publish(Request $request): Response
    {
        $id = (int)$request->param('id');
        $body = $request->body();
        $targetStatus = ($body['status'] ?? 'published') === 'published' ? 'published' : 'draft';

        $publishedAt = ($targetStatus === 'published') ? date('Y-m-d H:i:s') : null;
        $this->pdo->prepare("UPDATE projects SET status = :status, published_at = :pub, updated_at = CURRENT_TIMESTAMP WHERE id = :id")
            ->execute(['status' => $targetStatus, 'pub' => $publishedAt, 'id' => $id]);

        ActivityLogger::log("project.{$targetStatus}", 'Project', $id, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => "Project status updated to {$targetStatus}.", 'status' => $targetStatus]);
    }
}
