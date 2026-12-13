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

class AdminSectionController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all blocks with page metadata.
     */
    public function index(Request $request): Response
    {
        $pageId = $request->query('page_id');
        $where = [];
        $params = [];

        if (!empty($pageId)) {
            $where[] = "b.page_id = :page_id";
            $params['page_id'] = (int)$pageId;
        }

        $whereClause = !empty($where) ? 'WHERE ' . implode(' AND ', $where) : '';

        $sql = "SELECT b.id, b.page_id, b.block_type, b.block_title, b.content, b.sort_order, b.is_active, b.created_at, b.updated_at,
                       p.title AS page_title, p.slug AS page_slug
                FROM page_blocks b
                LEFT JOIN pages p ON p.id = b.page_id
                {$whereClause}
                ORDER BY p.id ASC, b.sort_order ASC, b.id ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        $blocks = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $parsed = array_map(function ($b) {
            $b['content'] = is_string($b['content']) ? json_decode($b['content'], true) : ($b['content'] ?? []);
            return $b;
        }, $blocks);

        return Response::jsonSuccess($parsed);
    }

    /**
     * Duplicate a section block.
     */
    public function duplicate(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM page_blocks WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $existing = $stmt->fetch();

        if (!$existing) {
            throw new NotFoundException("Block #{$id} not found.");
        }

        $newTitle = ($existing['block_title'] ?? $existing['block_type']) . ' (Copy)';
        $newOrder = (int)$existing['sort_order'] + 1;

        $insert = $this->pdo->prepare("INSERT INTO page_blocks (
            page_id, block_type, block_title, content, sort_order, is_active
        ) VALUES (
            :page_id, :block_type, :block_title, :content, :sort_order, :is_active
        )");

        $insert->execute([
            'page_id'     => $existing['page_id'],
            'block_type'  => $existing['block_type'],
            'block_title' => $newTitle,
            'content'     => is_string($existing['content']) ? $existing['content'] : json_encode($existing['content']),
            'sort_order'  => $newOrder,
            'is_active'   => (int)$existing['is_active'],
        ]);

        $newId = (int)$this->pdo->lastInsertId();

        ActivityLogger::log('page_block.duplicated', 'PageBlock', $newId, ['source_id' => $id], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['id' => $newId, 'message' => 'Section block duplicated successfully.'], 201);
    }

    /**
     * Toggle section visibility.
     */
    public function toggleStatus(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT id, is_active FROM page_blocks WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch();

        if (!$row) {
            throw new NotFoundException("Block #{$id} not found.");
        }

        $newActive = $row['is_active'] ? 0 : 1;
        $this->pdo->prepare("UPDATE page_blocks SET is_active = :act, updated_at = CURRENT_TIMESTAMP WHERE id = :id")
            ->execute(['act' => $newActive, 'id' => $id]);

        return Response::jsonSuccess([
            'id' => $id,
            'is_active' => (bool)$newActive,
            'message' => $newActive ? 'Section enabled.' : 'Section disabled.',
        ]);
    }

    /**
     * Bulk reorder blocks.
     */
    public function reorder(Request $request): Response
    {
        $body = $request->body();
        $orders = $body['orders'] ?? []; // array of ['id' => x, 'sort_order' => y]

        if (!is_array($orders)) {
            throw new ValidationException(['orders' => ['Orders must be an array of id and sort_order.']]);
        }

        $stmt = $this->pdo->prepare("UPDATE page_blocks SET sort_order = :ord, updated_at = CURRENT_TIMESTAMP WHERE id = :id");
        foreach ($orders as $item) {
            if (isset($item['id'], $item['sort_order'])) {
                $stmt->execute(['ord' => (int)$item['sort_order'], 'id' => (int)$item['id']]);
            }
        }

        return Response::jsonSuccess(['message' => 'Section order updated successfully.']);
    }

    /**
     * Update section block content, heading, title, status, etc.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM page_blocks WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $existing = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$existing) {
            throw new NotFoundException("Section block with ID {$id} not found.");
        }

        $body = $request->body();
        $blockTitle = $body['block_title'] ?? $existing['block_title'];
        $blockType = $body['block_type'] ?? $existing['block_type'];
        $sortOrder = isset($body['sort_order']) ? (int)$body['sort_order'] : (int)$existing['sort_order'];
        $isActive = isset($body['is_active']) ? ($body['is_active'] ? 1 : 0) : (int)$existing['is_active'];

        $content = $existing['content'];
        if (isset($body['content'])) {
            $content = is_array($body['content']) ? json_encode($body['content'], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) : (string)$body['content'];
        }

        $update = $this->pdo->prepare("UPDATE page_blocks SET
            block_type = :block_type,
            block_title = :block_title,
            content = :content,
            sort_order = :sort_order,
            is_active = :is_active,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

        $update->execute([
            'block_type'  => $blockType,
            'block_title' => $blockTitle,
            'content'     => $content,
            'sort_order'  => $sortOrder,
            'is_active'   => $isActive,
            'id'          => $id,
        ]);

        ActivityLogger::log('section.updated', 'PageBlock', $id, [
            'block_title' => $blockTitle,
        ], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess([
            'id' => $id,
            'block_title' => $blockTitle,
            'block_type' => $blockType,
            'content' => is_string($content) ? json_decode($content, true) : $content,
            'sort_order' => $sortOrder,
            'is_active' => $isActive,
            'message' => 'Section block updated successfully.',
        ]);
    }
}

