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

class AdminCategoryController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all categories.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT id, name, slug, description, color, sort_order, created_at, updated_at
            FROM categories
            ORDER BY sort_order ASC, name ASC");
        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * Show single category by ID.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM categories WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $category = $stmt->fetch();

        if (!$category) {
            throw new NotFoundException("Category with ID {$id} not found.");
        }

        return Response::jsonSuccess($category);
    }

    /**
     * Create category.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();
        $name = trim((string)($body['name'] ?? ''));
        $rawSlug = trim((string)($body['slug'] ?? ''));

        if (empty($name)) {
            throw new ValidationException(['name' => ['Category name is required.']]);
        }

        $slug = !empty($rawSlug) ? SlugHelper::slugify($rawSlug) : SlugHelper::slugify($name);
        if (!SlugHelper::isUnique($this->pdo, 'categories', $slug)) {
            throw new ApiException("Category slug '{$slug}' is already taken.", 409, 'SLUG_EXISTS');
        }

        $stmt = $this->pdo->prepare("INSERT INTO categories (
            name, slug, description, color, sort_order
        ) VALUES (
            :name, :slug, :description, :color, :sort_order
        )");

        $stmt->execute([
            'name'        => $name,
            'slug'        => $slug,
            'description' => $body['description'] ?? null,
            'color'       => $body['color'] ?? '#21865A',
            'sort_order'  => (int)($body['sort_order'] ?? 0),
        ]);

        $catId = (int)$this->pdo->lastInsertId();

        ActivityLogger::log('category.created', 'Category', $catId, ['name' => $name, 'slug' => $slug], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['id' => $catId, 'slug' => $slug, 'message' => 'Category created successfully.'], 201);
    }

    /**
     * Update category.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM categories WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $existing = $stmt->fetch();

        if (!$existing) {
            throw new NotFoundException("Category with ID {$id} not found.");
        }

        $body = $request->body();
        $name = trim((string)($body['name'] ?? $existing['name']));
        $rawSlug = trim((string)($body['slug'] ?? $existing['slug']));
        $slug = SlugHelper::slugify($rawSlug);

        if (!SlugHelper::isUnique($this->pdo, 'categories', $slug, $id)) {
            throw new ApiException("Category slug '{$slug}' is already taken.", 409, 'SLUG_EXISTS');
        }

        $update = $this->pdo->prepare("UPDATE categories SET
            name = :name,
            slug = :slug,
            description = :description,
            color = :color,
            sort_order = :sort_order,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

        $update->execute([
            'name'        => $name,
            'slug'        => $slug,
            'description' => $body['description'] ?? $existing['description'],
            'color'       => $body['color'] ?? $existing['color'],
            'sort_order'  => isset($body['sort_order']) ? (int)$body['sort_order'] : (int)$existing['sort_order'],
            'id'          => $id,
        ]);

        ActivityLogger::log('category.updated', 'Category', $id, ['name' => $name], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Category updated successfully.']);
    }

    /**
     * Delete category.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $this->pdo->prepare("DELETE FROM categories WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('category.deleted', 'Category', $id, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Category deleted successfully.']);
    }
}
