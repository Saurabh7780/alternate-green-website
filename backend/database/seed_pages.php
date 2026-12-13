<?php

declare(strict_types=1);

require dirname(__DIR__) . '/bootstrap.php';

use App\Config\Database;

$pdo = Database::getConnection();

$count = (int)$pdo->query("SELECT COUNT(*) FROM pages")->fetchColumn();
if ($count === 0) {
    $pages = [
        [
            'title' => 'Home',
            'slug' => 'home',
            'template' => 'home',
            'seo_title' => 'Alternate Green | Carbon Offsetting & Environmental Audits',
            'seo_description' => 'Alternate Green provides accredited GHG validation, ISO 14064 verification, and high-integrity carbon market advisory.',
            'status' => 'published',
            'blocks' => [
                [
                    'block_type' => 'hero',
                    'block_title' => 'Hero Banner',
                    'content' => [
                        'heading' => 'Accelerating Net-Zero Through Rigorous Carbon Assurance',
                        'subheading' => 'Independent ISO 14064-2/3 validation & verification for industrial decarbonization, afforestation, and clean energy projects worldwide.',
                        'cta_text' => 'Explore Assurance Services',
                        'cta_url' => '/services',
                    ],
                    'sort_order' => 1,
                ],
                [
                    'block_type' => 'statement',
                    'block_title' => 'Integrity Statement',
                    'content' => [
                        'text' => 'We safeguard climate capital through transparent, scientifically defensible carbon accounting and unbiased verification audits.',
                    ],
                    'sort_order' => 2,
                ],
                [
                    'block_type' => 'solutions_grid',
                    'block_title' => 'Solutions Showcase Grid',
                    'content' => [
                        'title' => 'Comprehensive Climate Assurance Capabilities',
                    ],
                    'sort_order' => 3,
                ],
                [
                    'block_type' => 'paradise_fishing',
                    'block_title' => 'Environmental Intelligence Showcase',
                    'content' => [
                        'title' => 'Inspiration in Climate Action',
                    ],
                    'sort_order' => 4,
                ],
                [
                    'block_type' => 'cta',
                    'block_title' => 'Audit Consultation CTA',
                    'content' => [
                        'headline' => 'Ready to Certify Your Carbon Removal Project?',
                        'button_text' => 'Contact Lead Validator',
                        'button_url' => '/contact',
                    ],
                    'sort_order' => 5,
                ],
            ],
        ],
        [
            'title' => 'About Us',
            'slug' => 'about',
            'template' => 'about',
            'seo_title' => 'About Alternate Green | Accredited Environmental Auditing',
            'seo_description' => 'Learn about Alternate Green’s mission, carbon auditing credentials, and governance structure.',
            'status' => 'published',
            'blocks' => [
                [
                    'block_type' => 'hero',
                    'block_title' => 'About Hero',
                    'content' => [
                        'heading' => 'Defending Climate Integrity Since 2018',
                        'subheading' => 'A team of accredited greenhouse gas verifiers, forestry modelers, and industrial energy auditors.',
                    ],
                    'sort_order' => 1,
                ],
                [
                    'block_type' => 'cards',
                    'block_title' => 'Core Values',
                    'content' => [
                        'title' => 'Our Auditing Principles',
                    ],
                    'sort_order' => 2,
                ],
            ],
        ],
        [
            'title' => 'Carbon Validation & Verification',
            'slug' => 'carbon-validation-verification',
            'template' => 'service-detail',
            'seo_title' => 'Carbon Validation & Verification | Alternate Green',
            'seo_description' => 'End-to-end ISO 14064 and carbon registry verification services.',
            'status' => 'published',
            'blocks' => [
                [
                    'block_type' => 'hero',
                    'block_title' => 'Service Hero',
                    'content' => [
                        'heading' => 'Carbon Validation & Verification',
                        'subheading' => 'Accredited third-party verification ensuring your project meets Verra VCS, Gold Standard, and compliance standards.',
                    ],
                    'sort_order' => 1,
                ],
                [
                    'block_type' => 'audit_lifecycle',
                    'block_title' => 'Audit Lifecycle 6-Stage Process',
                    'content' => [
                        'title' => 'How We Work: 6-Stage Verification Pathway',
                    ],
                    'sort_order' => 2,
                ],
                [
                    'block_type' => 'faq',
                    'block_title' => 'Technical Audit FAQs',
                    'content' => [
                        'title' => 'Frequently Asked Technical Questions',
                    ],
                    'sort_order' => 3,
                ],
            ],
        ],
        [
            'title' => 'Contact Us',
            'slug' => 'contact',
            'template' => 'contact',
            'seo_title' => 'Contact Alternate Green | Desk Reviews & Inquiries',
            'seo_description' => 'Connect directly with accredited GHG validators and audit leads.',
            'status' => 'published',
            'blocks' => [
                [
                    'block_type' => 'contact_form',
                    'block_title' => 'Inquiry & Desk Review Form',
                    'content' => [
                        'heading' => 'How can we help you today?',
                        'subheading' => 'Connect directly with our accredited GHG validators and carbon registry specialists.',
                    ],
                    'sort_order' => 1,
                ],
            ],
        ],
    ];

    $pageStmt = $pdo->prepare("INSERT INTO pages (title, slug, template, seo_title, seo_description, status, published_at, created_by) VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, 1)");
    $blockStmt = $pdo->prepare("INSERT INTO page_blocks (page_id, block_type, block_title, content, sort_order, is_active) VALUES (?, ?, ?, ?, ?, 1)");

    foreach ($pages as $p) {
        $pageStmt->execute([
            $p['title'],
            $p['slug'],
            $p['template'],
            $p['seo_title'],
            $p['seo_description'],
            $p['status'],
        ]);
        $pageId = (int)$pdo->lastInsertId();

        foreach ($p['blocks'] as $b) {
            $blockStmt->execute([
                $pageId,
                $b['block_type'],
                $b['block_title'],
                json_encode($b['content']),
                $b['sort_order'],
            ]);
        }
    }

    echo "Seeded " . count($pages) . " pages with corresponding blocks successfully!\n";
} else {
    echo "Pages already seeded ({$count} existing).\n";
}

