<?php

declare(strict_types=1);

namespace Database\Seeders;

use PDO;

class ArticleSeeder
{
    public static function run(PDO $pdo): void
    {
        // 1. Fetch category IDs mapped by slug
        $stmt = $pdo->query("SELECT slug, id FROM categories");
        $categoryMap = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);

        $articles = [
            [
                'slug'            => 'nature-based-solutions-healthier-planet',
                'title'           => 'The Rise of Nature-Based Solutions for a Healthier Planet',
                'category_slug'   => 'sustainability',
                'badge'           => 'FEATURED ARTICLE',
                'excerpt'         => 'Discover how nature-based solutions can restore ecosystems, capture carbon and create long-term value for communities around the world.',
                'author_name'     => 'Sarah Green',
                'author_role'     => 'Head of Nature-Based Systems',
                'author_avatar'   => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80',
                'author_bio'      => 'Environmental scientist and auditor with over 14 years of experience leading biological carbon sequestration and mangrove wetland restoration projects under VCS and Gold Standard frameworks across Africa and Southeast Asia.',
                'date_display'    => 'Mar 12, 2024',
                'read_time'       => '8 min read',
                'image_url'       => 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&auto=format&fit=crop&q=80',
                'image_caption'   => 'High-altitude canopy survey of restored mangrove biosphere reserves, Alternate Green field audit.',
                'tags'            => ['Nature-Based Solutions', 'Carbon Removal', 'Verra VCS', 'Biodiversity', 'Ecosystem Restoration'],
                'seo_title'       => 'The Rise of Nature-Based Solutions for a Healthier Planet | Alternate Green',
                'seo_description' => 'Learn how nature-based solutions (NbS) restore ecosystems, quantify carbon sinks with satellite and LiDAR, and generate high-integrity carbon credits.',
                'toc'             => [
                    ['id' => 'introduction', 'title' => 'The Pivotal Role of Biological Carbon'],
                    ['id' => 'technological-rigor', 'title' => 'Quantification: From Satellites to Soil Cores'],
                    ['id' => 'methodology-standards', 'title' => 'VCS & Gold Standard Methodologies'],
                ],
                'sections'        => [
                    ['type' => 'paragraph', 'text' => 'As global carbon markets undergo intense scrutiny and regulatory formalization, Nature-Based Solutions (NbS) have solidified their standing as the cornerstone of credible corporate net-zero roadmaps. From tropical mangrove restorations across the Coral Triangle to agroforestry systems woven through Sub-Saharan smallholder networks, safeguarding and re-establishing organic carbon sinks constitutes more than 30% of the cost-effective emissions mitigation necessary by 2030 to uphold the Paris Agreement target.'],
                    ['type' => 'heading2', 'id' => 'introduction', 'text' => 'The Pivotal Role of Biological Carbon'],
                    ['type' => 'paragraph', 'text' => 'Unlike mechanical direct air capture (DAC) and chemical scrubbing systems—technologies that remain capital-intensive and energy-hungry—nature-based systems deliver immediate ecological dividends.'],
                    ['type' => 'blockquote', 'quote' => 'Carbon credits cannot exist in an ecological vacuum. True climate integrity demands that atmospheric removal is inseparable from biodiversity preservation and community tenure.', 'author' => 'Sarah Green', 'role' => 'Head of Nature-Based Systems, Alternate Green'],
                ],
                'related_slugs'   => ['article-6-paris-agreement-audit-readiness', 'complete-guide-carbon-credits-2024'],
                'published_at'    => '2024-03-12 10:00:00',
            ],
            [
                'slug'            => 'complete-guide-carbon-credits-2024',
                'title'           => 'A Complete Guide to Carbon Credits in 2024',
                'category_slug'   => 'clean-energy',
                'badge'           => null,
                'excerpt'         => 'Understand how carbon credits work, their benefits for businesses and what the future holds for voluntary carbon markets.',
                'author_name'     => 'James Wilson',
                'author_role'     => 'Senior Carbon Markets Lead',
                'author_avatar'   => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80',
                'author_bio'      => 'Senior emissions auditor specializing in Article 6 mechanisms, bilateral ITMO frameworks, and renewable energy verification across 30+ countries.',
                'date_display'    => 'Mar 8, 2024',
                'read_time'       => '8 min read',
                'image_url'       => 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200&auto=format&fit=crop&q=80',
                'image_caption'   => 'Offshore wind installation and technical telemetry verification site.',
                'tags'            => ['Carbon Markets', 'VCS', 'Gold Standard', 'Net Zero', 'Article 6'],
                'seo_title'       => 'A Complete Guide to Carbon Credits in 2024 | Alternate Green',
                'seo_description' => 'Explore credit generation lifecycles, additionality rules, and Designated Operational Entity (DOE) audit verification milestones.',
                'toc'             => [
                    ['id' => 'what-are-credits', 'title' => 'What Are Carbon Credits?'],
                    ['id' => 'methodology', 'title' => 'Validation vs Verification'],
                ],
                'sections'        => [
                    ['type' => 'paragraph', 'text' => 'Carbon markets are undergoing fundamental structural evolution. With the operationalization of Article 6 mechanisms and stricter registry standards, understanding additionality and corresponding adjustments has become essential.'],
                ],
                'related_slugs'   => ['nature-based-solutions-healthier-planet'],
                'published_at'    => '2024-03-08 09:30:00',
            ],
            [
                'slug'            => 'soil-carbon-regenerative-agriculture',
                'title'           => 'Regenerative Agriculture: Transforming Topsoil into Carbon Sinks',
                'category_slug'   => 'agriculture',
                'badge'           => null,
                'excerpt'         => 'Analyzing VM0042 methodology updates and digital MRV systems empowering smallholder farming communities.',
                'author_name'     => 'Dr. Aruna Sen',
                'author_role'     => 'AFOLU & Agronomy Lead',
                'author_avatar'   => 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=160&auto=format&fit=crop&q=80',
                'author_bio'      => 'Soil microbiologist and agricultural auditor leading regenerative farming and biochar carbon sequestration protocols under Verra VM0042.',
                'date_display'    => 'Feb 26, 2024',
                'read_time'       => '7 min read',
                'image_url'       => 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&auto=format&fit=crop&q=80',
                'image_caption'   => 'Topsoil stratification and biochar amendment testing at Alternate Green field audit.',
                'tags'            => ['Regenerative Agriculture', 'Soil Carbon', 'VM0042', 'Smallholder Farmers', 'MRV'],
                'seo_title'       => 'Regenerative Agriculture & Soil Carbon | Alternate Green',
                'seo_description' => 'How digital MRV, remote sensing and soil core stratifications unlock carbon revenue for farmer producer organizations.',
                'toc'             => [
                    ['id' => 'soil-dynamics', 'title' => 'Soil Organic Carbon Dynamics'],
                    ['id' => 'digital-mrv', 'title' => 'Digital MRV & Stratification'],
                ],
                'sections'        => [
                    ['type' => 'paragraph', 'text' => 'Soil organic carbon (SOC) sequestration offers one of the most promising agricultural pathways for emissions reduction. Combining remote-sensing soil moisture analysis with physical stratifications allows farmer producer organizations (FPOs) to verify carbon credits while improving long-term agricultural resilience.'],
                ],
                'related_slugs'   => ['nature-based-solutions-healthier-planet'],
                'published_at'    => '2024-02-26 14:15:00',
            ],
            [
                'slug'            => 'article-6-paris-agreement-audit-readiness',
                'title'           => 'Article 6 & Corresponding Adjustments: 2024 Audit Guidelines',
                'category_slug'   => 'carbon-credits',
                'badge'           => null,
                'excerpt'         => 'What project developers must know about host country authorizations, ITMO transfers, and double-counting avoidance.',
                'author_name'     => 'Kaviraj Singh',
                'author_role'     => 'Managing Director & Founder',
                'author_avatar'   => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&auto=format&fit=crop&q=80',
                'author_bio'      => 'Lead Greenhouse Gas Auditor with 20+ years expertise in UNFCCC CDM, Verra, Gold Standard, and international carbon governance.',
                'date_display'    => 'Feb 19, 2024',
                'read_time'       => '6 min read',
                'image_url'       => 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80',
                'image_caption'   => 'Global satellite telemetry infrastructure monitoring carbon registries.',
                'tags'            => ['Article 6', 'Paris Agreement', 'ITMO', 'Carbon Audit', 'Corresponding Adjustments'],
                'seo_title'       => 'Article 6 & Corresponding Adjustments: Audit Guidelines | Alternate Green',
                'seo_description' => 'What project developers must know about host country authorizations, ITMO transfers, and double-counting avoidance.',
                'toc'             => [
                    ['id' => 'host-authorizations', 'title' => 'Host Country Letters of Authorization'],
                    ['id' => 'double-counting', 'title' => 'Avoiding Double-Counting Risks'],
                ],
                'sections'        => [
                    ['type' => 'paragraph', 'text' => 'Bilateral carbon trade under Article 6.2 demands host-country letters of authorization and verified corresponding adjustments. This technical advisory outlines DOE audit workflows, registry integrations, and risk-mitigation strategies for project sponsors.'],
                ],
                'related_slugs'   => ['complete-guide-carbon-credits-2024'],
                'published_at'    => '2024-02-19 11:00:00',
            ],
        ];

        $artStmt = $pdo->prepare("INSERT INTO articles (
            slug, title, badge, excerpt, cover_image_url, image_caption,
            author_name, author_role, author_avatar, author_bio, read_time,
            tags, toc, sections, related_slugs, seo_title, seo_description,
            status, published_at
        ) VALUES (
            :slug, :title, :badge, :excerpt, :cover_image_url, :image_caption,
            :author_name, :author_role, :author_avatar, :author_bio, :read_time,
            :tags, :toc, :sections, :related_slugs, :seo_title, :seo_description,
            'published', :published_at
        ) ON DUPLICATE KEY UPDATE
            title = VALUES(title),
            excerpt = VALUES(excerpt),
            published_at = VALUES(published_at)");

        $pivotStmt = $pdo->prepare("INSERT INTO article_categories (article_id, category_id, is_primary)
            VALUES (:article_id, :category_id, 1)
            ON DUPLICATE KEY UPDATE is_primary = 1");

        foreach ($articles as $art) {
            $catSlug = $art['category_slug'];
            $catId = $categoryMap[$catSlug] ?? 1;

            $artStmt->execute([
                'slug'            => $art['slug'],
                'title'           => $art['title'],
                'badge'           => $art['badge'],
                'excerpt'         => $art['excerpt'],
                'cover_image_url' => $art['image_url'],
                'image_caption'   => $art['image_caption'],
                'author_name'     => $art['author_name'],
                'author_role'     => $art['author_role'],
                'author_avatar'   => $art['author_avatar'],
                'author_bio'      => $art['author_bio'],
                'read_time'       => $art['read_time'],
                'tags'            => json_encode($art['tags']),
                'toc'             => json_encode($art['toc']),
                'sections'        => json_encode($art['sections']),
                'related_slugs'   => json_encode($art['related_slugs']),
                'seo_title'       => $art['seo_title'],
                'seo_description' => $art['seo_description'],
                'published_at'    => $art['published_at'],
            ]);

            $articleId = (int)$pdo->lastInsertId();
            if ($articleId === 0) {
                $idLookup = $pdo->prepare("SELECT id FROM articles WHERE slug = :slug");
                $idLookup->execute(['slug' => $art['slug']]);
                $articleId = (int)$idLookup->fetchColumn();
            }

            if ($articleId > 0) {
                $pivotStmt->execute([
                    'article_id'  => $articleId,
                    'category_id' => $catId,
                ]);
            }
        }
    }
}
