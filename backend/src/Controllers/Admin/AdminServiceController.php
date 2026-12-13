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

class AdminServiceController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all services.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT id, slug, title, badge, summary, icon_name, sort_order, status, created_at, updated_at
            FROM services
            ORDER BY sort_order ASC, id ASC");
        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * Show service by ID with decoded steps, standards, faqs.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM services WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $service = $stmt->fetch();

        if (!$service) {
            throw new NotFoundException("Service with ID {$id} not found.");
        }

        $service['steps'] = is_string($service['steps']) ? json_decode($service['steps'], true) : ($service['steps'] ?? []);
        $service['standards'] = is_string($service['standards']) ? json_decode($service['standards'], true) : ($service['standards'] ?? []);
        $service['faqs'] = is_string($service['faqs']) ? json_decode($service['faqs'], true) : ($service['faqs'] ?? []);

        return Response::jsonSuccess($service);
    }

    /**
     * Create service.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();
        $title = trim((string)($body['title'] ?? ''));
        $rawSlug = trim((string)($body['slug'] ?? ''));
        $summary = trim((string)($body['summary'] ?? ''));

        if (empty($title) || empty($summary)) {
            throw new ValidationException(['fields' => ['Service title and summary are required.']]);
        }

        $slug = !empty($rawSlug) ? SlugHelper::slugify($rawSlug) : SlugHelper::slugify($title);
        if (!SlugHelper::isUnique($this->pdo, 'services', $slug)) {
            throw new ApiException("Slug '{$slug}' is already taken.", 409, 'SLUG_EXISTS');
        }

        $status = in_array($body['status'] ?? '', ['draft', 'published', 'archived'], true) ? $body['status'] : 'published';

        $stmt = $this->pdo->prepare("INSERT INTO services (
            slug, title, badge, summary, icon_name, steps, standards, faqs,
            seo_title, seo_description, sort_order, status
        ) VALUES (
            :slug, :title, :badge, :summary, :icon_name, :steps, :standards, :faqs,
            :seo_title, :seo_description, :sort_order, :status
        )");

        $stmt->execute([
            'slug'            => $slug,
            'title'           => $title,
            'badge'           => $body['badge'] ?? null,
            'summary'         => $summary,
            'icon_name'       => $body['icon_name'] ?? null,
            'steps'           => isset($body['steps']) ? json_encode($body['steps']) : null,
            'standards'       => isset($body['standards']) ? json_encode($body['standards']) : null,
            'faqs'            => isset($body['faqs']) ? json_encode($body['faqs']) : null,
            'seo_title'       => $body['seo_title'] ?? null,
            'seo_description' => $body['seo_description'] ?? null,
            'sort_order'      => (int)($body['sort_order'] ?? 0),
            'status'          => $status,
        ]);

        $serviceId = (int)$this->pdo->lastInsertId();

        ActivityLogger::log('service.created', 'Service', $serviceId, ['slug' => $slug, 'title' => $title], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['id' => $serviceId, 'slug' => $slug, 'message' => 'Service created successfully.'], 201);
    }

    /**
     * Update service.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM services WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $existing = $stmt->fetch();

        if (!$existing) {
            throw new NotFoundException("Service with ID {$id} not found.");
        }

        $body = $request->body();
        $title = trim((string)($body['title'] ?? $existing['title']));
        $rawSlug = trim((string)($body['slug'] ?? $existing['slug']));
        $slug = SlugHelper::slugify($rawSlug);

        if (!SlugHelper::isUnique($this->pdo, 'services', $slug, $id)) {
            throw new ApiException("Slug '{$slug}' is already taken.", 409, 'SLUG_EXISTS');
        }

        $update = $this->pdo->prepare("UPDATE services SET
            slug = :slug,
            title = :title,
            badge = :badge,
            summary = :summary,
            icon_name = :icon_name,
            steps = :steps,
            standards = :standards,
            faqs = :faqs,
            seo_title = :seo_title,
            seo_description = :seo_description,
            sort_order = :sort_order,
            status = :status,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

        $update->execute([
            'slug'            => $slug,
            'title'           => $title,
            'badge'           => $body['badge'] ?? $existing['badge'],
            'summary'         => $body['summary'] ?? $existing['summary'],
            'icon_name'       => $body['icon_name'] ?? $existing['icon_name'],
            'steps'           => isset($body['steps']) ? json_encode($body['steps']) : $existing['steps'],
            'standards'       => isset($body['standards']) ? json_encode($body['standards']) : $existing['standards'],
            'faqs'            => isset($body['faqs']) ? json_encode($body['faqs']) : $existing['faqs'],
            'seo_title'       => $body['seo_title'] ?? $existing['seo_title'],
            'seo_description' => $body['seo_description'] ?? $existing['seo_description'],
            'sort_order'      => isset($body['sort_order']) ? (int)$body['sort_order'] : (int)$existing['sort_order'],
            'status'          => $body['status'] ?? $existing['status'],
            'id'              => $id,
        ]);

        ActivityLogger::log('service.updated', 'Service', $id, ['slug' => $slug], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Service updated successfully.']);
    }

    /**
     * Delete service.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $this->pdo->prepare("DELETE FROM services WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('service.deleted', 'Service', $id, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Service deleted successfully.']);
    }

    /**
     * Publish/unpublish service.
     */
    public function publish(Request $request): Response
    {
        $id = (int)$request->param('id');
        $body = $request->body();
        $targetStatus = ($body['status'] ?? 'published') === 'published' ? 'published' : 'draft';

        $this->pdo->prepare("UPDATE services SET status = :status, updated_at = CURRENT_TIMESTAMP WHERE id = :id")
            ->execute(['status' => $targetStatus, 'id' => $id]);

        ActivityLogger::log("service.{$targetStatus}", 'Service', $id, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => "Service status updated to {$targetStatus}.", 'status' => $targetStatus]);
    }
}
