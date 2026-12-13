<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Http\Request;
use App\Http\Response;
use App\Services\ActivityLogger;
use PDO;

class AdminSeoController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get SEO configurations.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT setting_key, setting_value FROM site_settings WHERE setting_group = 'seo'");
        $raw = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);

        $defaultSeo = [
            'meta_title' => $raw['seo_default_title'] ?? 'Alternate Green | Carbon Offsetting & Environmental Audits',
            'meta_description' => $raw['seo_default_description'] ?? 'Alternate Green provides accredited GHG validation, ISO 14064 verification, and high-integrity carbon market advisory.',
            'canonical_base' => $raw['seo_canonical_base'] ?? 'https://alternategreen.com',
            'og_image' => $raw['seo_default_og_image'] ?? '/assets/images/og-share.jpg',
            'robots_indexing' => $raw['seo_robots_indexing'] ?? 'index, follow',
            'google_analytics_id' => $raw['seo_ga_id'] ?? '',
            'sitemap_auto' => $raw['seo_sitemap_auto'] ?? '1',
        ];

        return Response::jsonSuccess($defaultSeo);
    }

    /**
     * Update SEO configurations.
     */
    public function update(Request $request): Response
    {
        $body = $request->body();
        $fields = [
            'seo_default_title'       => $body['meta_title'] ?? '',
            'seo_default_description' => $body['meta_description'] ?? '',
            'seo_canonical_base'      => $body['canonical_base'] ?? '',
            'seo_default_og_image'    => $body['og_image'] ?? '',
            'seo_robots_indexing'     => $body['robots_indexing'] ?? 'index, follow',
            'seo_ga_id'               => $body['google_analytics_id'] ?? '',
            'seo_sitemap_auto'        => !empty($body['sitemap_auto']) ? '1' : '0',
        ];

        $stmt = $this->pdo->prepare("INSERT INTO site_settings (setting_key, setting_value, setting_type, setting_group, is_public)
            VALUES (:key, :val, 'string', 'seo', 1)
            ON DUPLICATE KEY UPDATE setting_value = :val2, updated_at = CURRENT_TIMESTAMP");

        foreach ($fields as $k => $v) {
            $stmt->execute(['key' => $k, 'val' => (string)$v, 'val2' => (string)$v]);
        }

        ActivityLogger::log('seo.updated', 'SiteSettings', null, [], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'SEO settings updated successfully.']);
    }

    /**
     * Preview sitemap URLs.
     */
    public function sitemapPreview(Request $request): Response
    {
        $base = 'https://alternategreen.com';

        $entries = [
            ['url' => $base . '/', 'changefreq' => 'weekly', 'priority' => '1.0'],
            ['url' => $base . '/services', 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['url' => $base . '/projects', 'changefreq' => 'weekly', 'priority' => '0.8'],
            ['url' => $base . '/blog', 'changefreq' => 'daily', 'priority' => '0.8'],
            ['url' => $base . '/about', 'changefreq' => 'monthly', 'priority' => '0.7'],
            ['url' => $base . '/contact', 'changefreq' => 'monthly', 'priority' => '0.7'],
        ];

        // Published pages
        $pages = $this->pdo->query("SELECT slug, updated_at FROM pages WHERE status = 'published'")->fetchAll();
        foreach ($pages as $p) {
            $entries[] = [
                'url' => $base . '/' . ltrim($p['slug'], '/'),
                'lastmod' => $p['updated_at'],
                'changefreq' => 'weekly',
                'priority' => '0.8',
            ];
        }

        // Published articles
        $articles = $this->pdo->query("SELECT slug, updated_at FROM articles WHERE status = 'published'")->fetchAll();
        foreach ($articles as $a) {
            $entries[] = [
                'url' => $base . '/blog/' . $a['slug'],
                'lastmod' => $a['updated_at'],
                'changefreq' => 'monthly',
                'priority' => '0.7',
            ];
        }

        return Response::jsonSuccess([
            'total' => count($entries),
            'entries' => $entries,
        ]);
    }
}

