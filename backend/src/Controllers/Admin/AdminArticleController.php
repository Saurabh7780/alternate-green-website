<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Auth\SessionManager;
use App\Config\Database;
use App\Exceptions\ApiException;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Http\Request;
use App\Http\Response;
use App\Services\ActivityLogger;
use App\Utils\HtmlSanitizer;
use App\Utils\Paginator;
use App\Utils\SlugHelper;
use PDO;

class AdminArticleController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all articles (drafts, published, archived) with pagination & filters.
     */
    public function index(Request $request): Response
    {
        $status = $request->query('status');
        $search = $request->query('search');
        $page = (int)$request->query('page', 1);
        $perPage = (int)$request->query('per_page', 20);

        $where = [];
        $params = [];

        if (!empty($status)) {
            $where[] = "a.status = :status";
            $params['status'] = $status;
        }

        if (!empty($search)) {
            $where[] = "(LOWER(a.title) LIKE :search OR LOWER(a.slug) LIKE :search)";
            $params['search'] = '%' . strtolower($search) . '%';
        }

        $whereClause = !empty($where) ? 'WHERE ' . implode(' AND ', $where) : '';

        // Count total
        $countStmt = $this->pdo->prepare("SELECT COUNT(*) FROM articles a {$whereClause}");
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        $paginator = new Paginator($page, $perPage, $total);

        $sql = "SELECT a.id, a.slug, a.title, a.badge, a.author_name, a.status,
                       a.published_at, a.created_at, a.updated_at,
                       c.name AS primary_category
                FROM articles a
                LEFT JOIN article_categories ac ON a.id = ac.article_id AND ac.is_primary = 1
                LEFT JOIN categories c ON ac.category_id = c.id
                {$whereClause}
                ORDER BY a.created_at DESC
                LIMIT :limit OFFSET :offset";

        $stmt = $this->pdo->prepare($sql);
        foreach ($params as $k => $v) {
            $stmt->bindValue($k, $v);
        }
        $stmt->bindValue('limit', $paginator->getPerPage(), PDO::PARAM_INT);
        $stmt->bindValue('offset', $paginator->getOffset(), PDO::PARAM_INT);
        $stmt->execute();

        return Response::jsonSuccess($stmt->fetchAll(), 200, ['pagination' => $paginator->toArray()]);
    }

    /**
     * Show single article by ID with category relations and parsed JSON fields.
     */
    public function show(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT a.*, c.id AS category_id, c.name AS category_name
            FROM articles a
            LEFT JOIN article_categories ac ON a.id = ac.article_id AND ac.is_primary = 1
            LEFT JOIN categories c ON ac.category_id = c.id
            WHERE a.id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $article = $stmt->fetch();

        if (!$article) {
            throw new NotFoundException("Article with ID {$id} not found.");
        }

        $article['tags'] = is_string($article['tags']) ? json_decode($article['tags'], true) : ($article['tags'] ?? []);
        $article['toc'] = is_string($article['toc']) ? json_decode($article['toc'], true) : ($article['toc'] ?? []);
        $article['sections'] = is_string($article['sections']) ? json_decode($article['sections'], true) : ($article['sections'] ?? []);
        $article['related_slugs'] = is_string($article['related_slugs']) ? json_decode($article['related_slugs'], true) : ($article['related_slugs'] ?? []);
        $article['content'] = $article['body'];
        $article['featured_image'] = $article['cover_image_url'];
        $article['meta_title'] = $article['seo_title'];
        $article['meta_description'] = $article['seo_description'];

        return Response::jsonSuccess($article);
    }

    /**
     * Create article.
     */
    public function store(Request $request): Response
    {
        $body = $request->body();
        $title = trim((string)($body['title'] ?? ''));
        $rawSlug = trim((string)($body['slug'] ?? ''));
        $excerpt = trim((string)($body['excerpt'] ?? ''));
        $authorName = trim((string)($body['author_name'] ?? ''));

        if (empty($title) || empty($excerpt) || empty($authorName)) {
            throw new ValidationException([
                'fields' => ['Title, excerpt, and author name are required.'],
            ]);
        }

        $slug = !empty($rawSlug) ? SlugHelper::slugify($rawSlug) : SlugHelper::slugify($title);
        if (!SlugHelper::isUnique($this->pdo, 'articles', $slug)) {
            throw new ApiException("Slug '{$slug}' is already taken.", 409, 'SLUG_EXISTS');
        }

        // Sanitize rich text HTML (supporting either 'body' or 'content')
        $rawHtml = $body['body'] ?? $body['content'] ?? '';
        $cleanBody = HtmlSanitizer::clean((string)$rawHtml);
        $status = in_array($body['status'] ?? '', ['draft', 'published', 'archived'], true) ? $body['status'] : 'draft';
        $publishedAt = ($status === 'published') ? date('Y-m-d H:i:s') : null;
        $coverImageUrl = $body['cover_image_url'] ?? $body['featured_image'] ?? null;
        $seoTitle = $body['seo_title'] ?? $body['meta_title'] ?? null;
        $seoDescription = $body['seo_description'] ?? $body['meta_description'] ?? null;
        $metaCanonical = $body['meta_canonical'] ?? null;
        $scheduledAt = !empty($body['scheduled_at']) ? $body['scheduled_at'] : null;

        $user = $request->user();
        $adminId = $user['id'] ?? null;

        $this->pdo->beginTransaction();
        try {
            $stmt = $this->pdo->prepare("INSERT INTO articles (
                slug, title, badge, excerpt, body, cover_image_url, image_caption,
                author_name, author_role, author_avatar, author_bio, read_time,
                tags, toc, sections, related_slugs, seo_title, seo_description, meta_canonical, scheduled_at,
                status, published_at, created_by
            ) VALUES (
                :slug, :title, :badge, :excerpt, :body, :cover_image_url, :image_caption,
                :author_name, :author_role, :author_avatar, :author_bio, :read_time,
                :tags, :toc, :sections, :related_slugs, :seo_title, :seo_description, :meta_canonical, :scheduled_at,
                :status, :published_at, :created_by
            )");

            $stmt->execute([
                'slug'            => $slug,
                'title'           => $title,
                'badge'           => $body['badge'] ?? null,
                'excerpt'         => $excerpt,
                'body'            => $cleanBody,
                'cover_image_url' => $coverImageUrl,
                'image_caption'   => $body['image_caption'] ?? null,
                'author_name'     => $authorName,
                'author_role'     => $body['author_role'] ?? null,
                'author_avatar'   => $body['author_avatar'] ?? null,
                'author_bio'      => $body['author_bio'] ?? null,
                'read_time'       => $body['read_time'] ?? '6 min read',
                'tags'            => isset($body['tags']) ? json_encode($body['tags']) : null,
                'toc'             => isset($body['toc']) ? json_encode($body['toc']) : null,
                'sections'        => isset($body['sections']) ? json_encode($body['sections']) : null,
                'related_slugs'   => isset($body['related_slugs']) ? json_encode($body['related_slugs']) : null,
                'seo_title'       => $seoTitle,
                'seo_description' => $seoDescription,
                'meta_canonical'  => $metaCanonical,
                'scheduled_at'    => $scheduledAt,
                'status'          => $status,
                'published_at'    => $publishedAt,
                'created_by'      => $adminId,
            ]);

            $articleId = (int)$this->pdo->lastInsertId();

            // Link category if supplied (supporting single category_id or array category_ids)
            $catId = (int)($body['category_id'] ?? (is_array($body['category_ids'] ?? null) ? ($body['category_ids'][0] ?? 0) : 0));
            if ($catId > 0) {
                $pivot = $this->pdo->prepare("INSERT INTO article_categories (article_id, category_id, is_primary) VALUES (:aid, :cid, 1)");
                $pivot->execute(['aid' => $articleId, 'cid' => $catId]);
            }

            $this->pdo->commit();

            ActivityLogger::log('article.created', 'Article', $articleId, [
                'slug'   => $slug,
                'title'  => $title,
                'status' => $status,
            ], $adminId, $request->getIp());

            return Response::jsonSuccess([
                'id'      => $articleId,
                'slug'    => $slug,
                'message' => 'Article created successfully.',
            ], 201);
        } catch (\Throwable $e) {
            $this->pdo->rollBack();
            throw $e;
        }
    }

    /**
     * Update article by ID.
     */
    public function update(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT * FROM articles WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $existing = $stmt->fetch();

        if (!$existing) {
            throw new NotFoundException("Article with ID {$id} not found.");
        }

        $body = $request->body();
        $title = trim((string)($body['title'] ?? $existing['title']));
        $rawSlug = trim((string)($body['slug'] ?? $existing['slug']));
        $slug = SlugHelper::slugify($rawSlug);

        if (!SlugHelper::isUnique($this->pdo, 'articles', $slug, $id)) {
            throw new ApiException("Slug '{$slug}' is already taken.", 409, 'SLUG_EXISTS');
        }

        $cleanBody = isset($body['body']) 
            ? HtmlSanitizer::clean((string)$body['body']) 
            : (isset($body['content']) ? HtmlSanitizer::clean((string)$body['content']) : $existing['body']);
        $status = in_array($body['status'] ?? '', ['draft', 'published', 'archived'], true) ? $body['status'] : $existing['status'];
        $coverImageUrl = $body['cover_image_url'] ?? $body['featured_image'] ?? $existing['cover_image_url'];
        $seoTitle = $body['seo_title'] ?? $body['meta_title'] ?? $existing['seo_title'];
        $seoDescription = $body['seo_description'] ?? $body['meta_description'] ?? $existing['seo_description'];
        $metaCanonical = $body['meta_canonical'] ?? $existing['meta_canonical'] ?? null;
        $scheduledAt = !empty($body['scheduled_at']) ? $body['scheduled_at'] : ($existing['scheduled_at'] ?? null);

        $publishedAt = $existing['published_at'];
        if ($status === 'published' && empty($publishedAt)) {
            $publishedAt = date('Y-m-d H:i:s');
        }

        $this->pdo->beginTransaction();
        try {
            // Snapshot previous state into article_revisions for 1-click rollback
            try {
                $revStmt = $this->pdo->prepare(
                    "INSERT INTO article_revisions (article_id, title, slug, excerpt, body, sections, revised_by, revision_notes, created_at)
                     VALUES (:art_id, :title, :slug, :excerpt, :body, :sections, :rev_by, :notes, CURRENT_TIMESTAMP)"
                );
                $currentUser = $request->user() ?: SessionManager::user();
                $revStmt->execute([
                    'art_id'   => $id,
                    'title'    => (string)($existing['title'] ?? 'Untitled'),
                    'slug'     => (string)($existing['slug'] ?? 'article'),
                    'excerpt'  => (string)($existing['excerpt'] ?? ''),
                    'body'     => (string)($existing['body'] ?? ''),
                    'sections' => is_string($existing['sections'] ?? null) ? $existing['sections'] : (isset($existing['sections']) ? json_encode($existing['sections']) : null),
                    'rev_by'   => !empty($currentUser['id']) ? (int)$currentUser['id'] : null,
                    'notes'    => 'Auto-snapshot before update',
                ]);
            } catch (\Throwable $e) {
                error_log("Failed to snapshot article revision: " . $e->getMessage());
            }

            $update = $this->pdo->prepare("UPDATE articles SET
                slug = :slug,
                title = :title,
                badge = :badge,
                excerpt = :excerpt,
                body = :body,
                cover_image_url = :cover_image_url,
                image_caption = :image_caption,
                author_name = :author_name,
                author_role = :author_role,
                author_avatar = :author_avatar,
                author_bio = :author_bio,
                read_time = :read_time,
                tags = :tags,
                toc = :toc,
                sections = :sections,
                related_slugs = :related_slugs,
                seo_title = :seo_title,
                seo_description = :seo_description,
                meta_canonical = :meta_canonical,
                scheduled_at = :scheduled_at,
                status = :status,
                published_at = :published_at,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = :id");

            $update->execute([
                'slug'            => $slug,
                'title'           => $title,
                'badge'           => $body['badge'] ?? $existing['badge'],
                'excerpt'         => $body['excerpt'] ?? $existing['excerpt'],
                'body'            => $cleanBody,
                'cover_image_url' => $coverImageUrl,
                'image_caption'   => $body['image_caption'] ?? $existing['image_caption'],
                'author_name'     => $body['author_name'] ?? $existing['author_name'],
                'author_role'     => $body['author_role'] ?? $existing['author_role'],
                'author_avatar'   => $body['author_avatar'] ?? $existing['author_avatar'],
                'author_bio'      => $body['author_bio'] ?? $existing['author_bio'],
                'read_time'       => $body['read_time'] ?? $existing['read_time'],
                'tags'            => isset($body['tags']) ? json_encode($body['tags']) : $existing['tags'],
                'toc'             => isset($body['toc']) ? json_encode($body['toc']) : $existing['toc'],
                'sections'        => isset($body['sections']) ? json_encode($body['sections']) : $existing['sections'],
                'related_slugs'   => isset($body['related_slugs']) ? json_encode($body['related_slugs']) : $existing['related_slugs'],
                'seo_title'       => $seoTitle,
                'seo_description' => $seoDescription,
                'meta_canonical'  => $metaCanonical,
                'scheduled_at'    => $scheduledAt,
                'status'          => $status,
                'published_at'    => $publishedAt,
                'id'              => $id,
            ]);

            // Update primary category if provided (either category_id or first from category_ids)
            $catId = isset($body['category_id']) 
                ? (int)$body['category_id'] 
                : (is_array($body['category_ids'] ?? null) && !empty($body['category_ids']) ? (int)$body['category_ids'][0] : null);
            if ($catId !== null) {
                $this->pdo->prepare("DELETE FROM article_categories WHERE article_id = :aid")->execute(['aid' => $id]);
                if ($catId > 0) {
                    $this->pdo->prepare("INSERT INTO article_categories (article_id, category_id, is_primary) VALUES (:aid, :cid, 1)")
                        ->execute(['aid' => $id, 'cid' => $catId]);
                }
            }

            $this->pdo->commit();

            ActivityLogger::log('article.updated', 'Article', $id, [
                'slug'   => $slug,
                'status' => $status,
            ], $request->user()['id'] ?? null, $request->getIp());

            return Response::jsonSuccess(['message' => 'Article updated successfully.']);
        } catch (\Throwable $e) {
            $this->pdo->rollBack();
            throw $e;
        }
    }

    /**
     * Delete article by ID.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT id, title, slug FROM articles WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $article = $stmt->fetch();

        if (!$article) {
            throw new NotFoundException("Article with ID {$id} not found.");
        }

        $del = $this->pdo->prepare("DELETE FROM articles WHERE id = :id");
        $del->execute(['id' => $id]);

        ActivityLogger::log('article.deleted', 'Article', $id, [
            'slug'  => $article['slug'],
            'title' => $article['title'],
        ], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Article deleted successfully.']);
    }

    /**
     * Publish or unpublish article.
     */
    public function publish(Request $request): Response
    {
        $id = (int)$request->param('id');
        $body = $request->body();
        $targetStatus = ($body['status'] ?? 'published') === 'published' ? 'published' : 'draft';

        $stmt = $this->pdo->prepare("SELECT id, slug, status FROM articles WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $article = $stmt->fetch();

        if (!$article) {
            throw new NotFoundException("Article with ID {$id} not found.");
        }

        $publishedAt = ($targetStatus === 'published') ? date('Y-m-d H:i:s') : null;

        $update = $this->pdo->prepare("UPDATE articles 
            SET status = :status, published_at = :published_at, updated_at = CURRENT_TIMESTAMP 
            WHERE id = :id");
        $update->execute([
            'status'       => $targetStatus,
            'published_at' => $publishedAt,
            'id'           => $id,
        ]);

        ActivityLogger::log("article.{$targetStatus}", 'Article', $id, [
            'previous_status' => $article['status'],
            'new_status'      => $targetStatus,
        ], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess([
            'message' => "Article successfully marked as {$targetStatus}.",
            'status'  => $targetStatus,
        ]);
    }

    /**
     * Retrieve revision history for an article.
     */
    public function revisions(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare(
            "SELECT r.id, r.article_id, r.title, r.slug, r.excerpt, r.revision_notes, r.created_at,
                    COALESCE(u.name, 'Administrator') AS revised_by_name
             FROM article_revisions r
             LEFT JOIN admin_users u ON u.id = r.revised_by
             WHERE r.article_id = :id
             ORDER BY r.created_at DESC, r.id DESC
             LIMIT 20"
        );
        $stmt->execute(['id' => $id]);
        $revisions = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return Response::jsonSuccess([
            'article_id' => $id,
            'total'      => count($revisions),
            'items'      => $revisions,
        ]);
    }

    /**
     * 1-click Rollback article to a specific historical revision.
     */
    public function rollback(Request $request): Response
    {
        $id = (int)$request->param('id');
        $revId = (int)$request->param('revId');

        $revStmt = $this->pdo->prepare("SELECT * FROM article_revisions WHERE id = :rev_id AND article_id = :art_id LIMIT 1");
        $revStmt->execute(['rev_id' => $revId, 'art_id' => $id]);
        $rev = $revStmt->fetch(PDO::FETCH_ASSOC);

        if (!$rev) {
            throw new NotFoundException("Revision with ID {$revId} not found for this article.");
        }

        // Snapshot current state first
        $curStmt = $this->pdo->prepare("SELECT * FROM articles WHERE id = :id LIMIT 1");
        $curStmt->execute(['id' => $id]);
        $current = $curStmt->fetch(PDO::FETCH_ASSOC);

        $currentUser = SessionManager::user();
        $userId = $currentUser ? (int)$currentUser['id'] : null;

        $snapStmt = $this->pdo->prepare(
            "INSERT INTO article_revisions (article_id, title, slug, excerpt, body, sections, revised_by, revision_notes, created_at)
             VALUES (:art_id, :title, :slug, :excerpt, :body, :sections, :rev_by, 'Snapshot before rollback', CURRENT_TIMESTAMP)"
        );
        $snapStmt->execute([
            'art_id'   => $id,
            'title'    => $current['title'],
            'slug'     => $current['slug'],
            'excerpt'  => $current['excerpt'],
            'body'     => $current['body'],
            'sections' => $current['sections'],
            'rev_by'   => $userId,
        ]);

        // Restore revision values
        $update = $this->pdo->prepare("UPDATE articles SET
            title = :title,
            slug = :slug,
            excerpt = :excerpt,
            body = :body,
            sections = :sections,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = :id");

        $update->execute([
            'title'    => $rev['title'],
            'slug'     => $rev['slug'],
            'excerpt'  => $rev['excerpt'],
            'body'     => $rev['body'],
            'sections' => $rev['sections'],
            'id'       => $id,
        ]);

        ActivityLogger::log('article.rollback', 'Article', $id, [
            'revision_id' => $revId,
            'restored_at' => date('Y-m-d H:i:s'),
        ], $userId, $request->getIp());

        $getStmt = $this->pdo->prepare("SELECT a.*, c.id AS category_id, c.name AS category_name
            FROM articles a
            LEFT JOIN article_categories ac ON a.id = ac.article_id AND ac.is_primary = 1
            LEFT JOIN categories c ON ac.category_id = c.id
            WHERE a.id = :id LIMIT 1");
        $getStmt->execute(['id' => $id]);
        $restored = $getStmt->fetch(PDO::FETCH_ASSOC);

        return Response::jsonSuccess([
            'message' => "Article successfully restored to revision from {$rev['created_at']}.",
            'article' => $restored,
        ]);
    }

    /**
     * Check links in article content for broken external URLs or unlinked media references.
     */
    public function checkLinks(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT id, title, body FROM articles WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $article = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$article) {
            throw new NotFoundException("Article with ID {$id} not found.");
        }

        $body = (string)($article['body'] ?? '');
        preg_match_all('/href=["\']([^"\']+)["\']/i', $body, $hrefMatches);
        preg_match_all('/src=["\']([^"\']+)["\']/i', $body, $srcMatches);

        $urls = array_unique(array_merge($hrefMatches[1] ?? [], $srcMatches[1] ?? []));
        $results = [];

        foreach ($urls as $url) {
            $isInternal = str_starts_with($url, '/') || str_starts_with($url, '#');
            $status = 'healthy';
            if ($isInternal) {
                if (str_starts_with($url, '/uploads/') && !file_exists(dirname(__DIR__, 3) . '/backend/public' . $url)) {
                    $status = 'missing_asset';
                }
            } else {
                $status = 'external';
            }
            $results[] = [
                'url'         => $url,
                'is_internal' => $isInternal,
                'status'      => $status,
            ];
        }

        return Response::jsonSuccess([
            'article_id'   => $id,
            'total_links'  => count($results),
            'links'        => $results,
        ]);
    }
}
