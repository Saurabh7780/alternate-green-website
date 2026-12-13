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

class AdminTestimonialController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all testimonials.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT id, client_name, designation, company, content, rating, avatar_media_id, avatar_url, status, sort_order, is_featured, created_at, updated_at
            FROM testimonials
            ORDER BY sort_order ASC, id ASC");
        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * Show single testimonial.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM testimonials WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch();

        if (!$row) {
            throw new NotFoundException("Testimonial #{$id} not found.");
        }

        return Response::jsonSuccess($row);
    }

    /**
     * Create testimonial.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();
        $clientName = trim((string)($body['client_name'] ?? ''));
        $content = trim((string)($body['content'] ?? ''));

        if (empty($clientName) || empty($content)) {
            throw new ValidationException([
                'client_name' => empty($clientName) ? ['Client name is required.'] : [],
                'content'     => empty($content) ? ['Content is required.'] : [],
            ]);
        }

        $stmt = $this->pdo->prepare("INSERT INTO testimonials (
            client_name, designation, company, content, rating, avatar_media_id, avatar_url, status, sort_order, is_featured
        ) VALUES (
            :client_name, :designation, :company, :content, :rating, :avatar_media_id, :avatar_url, :status, :sort_order, :is_featured
        )");

        $stmt->execute([
            'client_name'     => $clientName,
            'designation'     => $body['designation'] ?? null,
            'company'         => $body['company'] ?? null,
            'content'         => $content,
            'rating'          => (int)($body['rating'] ?? 5),
            'avatar_media_id' => !empty($body['avatar_media_id']) ? (int)$body['avatar_media_id'] : null,
            'avatar_url'      => $body['avatar_url'] ?? null,
            'status'          => in_array($body['status'] ?? '', ['draft', 'published', 'archived'], true) ? $body['status'] : 'published',
            'sort_order'      => (int)($body['sort_order'] ?? 0),
            'is_featured'     => !empty($body['is_featured']) ? 1 : 0,
        ]);

        $id = (int)$this->pdo->lastInsertId();

        ActivityLogger::log('testimonial.created', 'Testimonial', $id, ['client_name' => $clientName], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['id' => $id, 'message' => 'Testimonial created successfully.'], 201);
    }

    /**
     * Update testimonial.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM testimonials WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $existing = $stmt->fetch();

        if (!$existing) {
            throw new NotFoundException("Testimonial #{$id} not found.");
        }

        $body = $request->body();
        $clientName = trim((string)($body['client_name'] ?? $existing['client_name']));
        $content = trim((string)($body['content'] ?? $existing['content']));

        $update = $this->pdo->prepare("UPDATE testimonials SET
            client_name = :client_name,
            designation = :designation,
            company = :company,
            content = :content,
            rating = :rating,
            avatar_media_id = :avatar_media_id,
            avatar_url = :avatar_url,
            status = :status,
            sort_order = :sort_order,
            is_featured = :is_featured,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

        $update->execute([
            'client_name'     => $clientName,
            'designation'     => $body['designation'] ?? $existing['designation'],
            'company'         => $body['company'] ?? $existing['company'],
            'content'         => $content,
            'rating'          => isset($body['rating']) ? (int)$body['rating'] : (int)$existing['rating'],
            'avatar_media_id' => isset($body['avatar_media_id']) ? (!empty($body['avatar_media_id']) ? (int)$body['avatar_media_id'] : null) : $existing['avatar_media_id'],
            'avatar_url'      => $body['avatar_url'] ?? $existing['avatar_url'],
            'status'          => in_array($body['status'] ?? '', ['draft', 'published', 'archived'], true) ? $body['status'] : $existing['status'],
            'sort_order'      => isset($body['sort_order']) ? (int)$body['sort_order'] : (int)$existing['sort_order'],
            'is_featured'     => isset($body['is_featured']) ? (!empty($body['is_featured']) ? 1 : 0) : (int)$existing['is_featured'],
            'id'              => $id,
        ]);

        ActivityLogger::log('testimonial.updated', 'Testimonial', $id, ['client_name' => $clientName], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Testimonial updated successfully.']);
    }

    /**
     * Delete testimonial.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT id, client_name FROM testimonials WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch();

        if (!$row) {
            throw new NotFoundException("Testimonial #{$id} not found.");
        }

        $this->pdo->prepare("DELETE FROM testimonials WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('testimonial.deleted', 'Testimonial', $id, ['client_name' => $row['client_name']], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Testimonial deleted successfully.']);
    }
}

