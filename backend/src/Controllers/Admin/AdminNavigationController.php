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

class AdminNavigationController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all navigation items.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT id, parent_id, menu_location, label, url, target, sort_order, is_active, created_at, updated_at
            FROM navigation_items
            ORDER BY menu_location ASC, sort_order ASC, id ASC");
        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * Show navigation item by ID.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM navigation_items WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $item = $stmt->fetch();

        if (!$item) {
            throw new NotFoundException("Navigation item with ID {$id} not found.");
        }

        return Response::jsonSuccess($item);
    }

    /**
     * Create navigation item.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();
        $label = trim((string)($body['label'] ?? ''));
        $url = trim((string)($body['url'] ?? ''));

        if (empty($label) || empty($url)) {
            throw new ValidationException(['fields' => ['Navigation label and URL are required.']]);
        }

        $location = in_array($body['menu_location'] ?? '', ['header', 'footer_services', 'footer_company', 'mobile'], true) 
            ? $body['menu_location'] : 'header';
        $target = in_array($body['target'] ?? '', ['_self', '_blank'], true) ? $body['target'] : '_self';

        $stmt = $this->pdo->prepare("INSERT INTO navigation_items (
            parent_id, menu_location, label, url, target, sort_order, is_active
        ) VALUES (
            :parent_id, :menu_location, :label, :url, :target, :sort_order, :is_active
        )");

        $stmt->execute([
            'parent_id'     => !empty($body['parent_id']) ? (int)$body['parent_id'] : null,
            'menu_location' => $location,
            'label'         => $label,
            'url'           => $url,
            'target'        => $target,
            'sort_order'    => (int)($body['sort_order'] ?? 0),
            'is_active'     => (int)($body['is_active'] ?? 1),
        ]);

        $itemId = (int)$this->pdo->lastInsertId();

        ActivityLogger::log('navigation.created', 'NavigationItem', $itemId, ['label' => $label, 'url' => $url], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['id' => $itemId, 'message' => 'Navigation item created successfully.'], 201);
    }

    /**
     * Update navigation item.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM navigation_items WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $existing = $stmt->fetch();

        if (!$existing) {
            throw new NotFoundException("Navigation item with ID {$id} not found.");
        }

        $body = $request->body();
        $label = trim((string)($body['label'] ?? $existing['label']));
        $url = trim((string)($body['url'] ?? $existing['url']));

        $update = $this->pdo->prepare("UPDATE navigation_items SET
            parent_id = :parent_id,
            menu_location = :menu_location,
            label = :label,
            url = :url,
            target = :target,
            sort_order = :sort_order,
            is_active = :is_active,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

        $update->execute([
            'parent_id'     => isset($body['parent_id']) ? (!empty($body['parent_id']) ? (int)$body['parent_id'] : null) : $existing['parent_id'],
            'menu_location' => $body['menu_location'] ?? $existing['menu_location'],
            'label'         => $label,
            'url'           => $url,
            'target'        => $body['target'] ?? $existing['target'],
            'sort_order'    => isset($body['sort_order']) ? (int)$body['sort_order'] : (int)$existing['sort_order'],
            'is_active'     => isset($body['is_active']) ? (int)$body['is_active'] : (int)$existing['is_active'],
            'id'            => $id,
        ]);

        ActivityLogger::log('navigation.updated', 'NavigationItem', $id, ['label' => $label], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Navigation item updated successfully.']);
    }

    /**
     * Delete navigation item.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $this->pdo->prepare("DELETE FROM navigation_items WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('navigation.deleted', 'NavigationItem', $id, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Navigation item deleted successfully.']);
    }
}
