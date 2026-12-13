<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class PageRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Find single published page by slug, along with its active content blocks.
     */
    public function findPublishedPageWithBlocks(string $slug): ?array
    {
        $slugAliases = [
            'esg-sustainability-advisory' => 'esg-sustainability',
            'climate-change-carbon' => 'carbon-validation-verification',
            'carbon-credits-climate-projects' => 'carbon-credits',
            'agriculture-fpo-advisory' => 'agriculture-fpo',
            'net-zero' => 'net-zero-decarbonization',
            'net-zero-decarbonization-pathways' => 'net-zero-decarbonization',
            'environmental-services-due-diligence' => 'environmental-due-diligence',
            'due-diligence' => 'environmental-due-diligence',
            'energy-resource-audits' => 'energy-audits',
            'energy-and-resource-audits' => 'energy-audits',
        ];
        if (isset($slugAliases[$slug])) {
            $slug = $slugAliases[$slug];
        }

        $sql = "SELECT id, title, slug, template, seo_title, seo_description,
                       metadata, published_at, created_at, updated_at
                FROM pages
                WHERE slug = :slug AND status = 'published'
                LIMIT 1";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute(['slug' => $slug]);
        $page = $stmt->fetch();

        if (!$page) {
            return null;
        }

        // Fetch active page blocks
        $blockStmt = $this->pdo->prepare("SELECT id, block_type, block_title, content, sort_order
            FROM page_blocks
            WHERE page_id = :page_id AND is_active = 1
            ORDER BY sort_order ASC, id ASC");
        $blockStmt->execute(['page_id' => $page['id']]);
        $blocks = $blockStmt->fetchAll();

        $formattedBlocks = array_map(function ($b) {
            return [
                'id'          => (int)$b['id'],
                'block_type'  => (string)$b['block_type'],
                'block_title' => $b['block_title'] ?: null,
                'content'     => is_string($b['content']) ? json_decode($b['content'], true) : ($b['content'] ?? []),
                'sort_order'  => (int)$b['sort_order'],
            ];
        }, $blocks);

        return [
            'id'              => (int)$page['id'],
            'title'           => (string)$page['title'],
            'slug'            => (string)$page['slug'],
            'template'        => (string)$page['template'],
            'seo_title'       => $page['seo_title'] ?: null,
            'seo_description' => $page['seo_description'] ?: null,
            'metadata'        => is_string($page['metadata']) ? json_decode($page['metadata'], true) : ($page['metadata'] ?? []),
            'published_at'    => $page['published_at'],
            'blocks'          => $formattedBlocks,
        ];
    }
}
