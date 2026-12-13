<?php

declare(strict_types=1);

require __DIR__ . '/../bootstrap.php';

$pdo = \App\Config\Database::getConnection();

echo "[1/3] Ensuring 'services' page exists...\n";
$stmt = $pdo->prepare("SELECT id FROM pages WHERE slug = 'services' LIMIT 1");
$stmt->execute();
$servicesPage = $stmt->fetch();

if (!$servicesPage) {
    $insertPage = $pdo->prepare("INSERT INTO pages (title, slug, seo_title, seo_description, status, created_at, updated_at)
        VALUES ('Services', 'services', 'Our Services | Alternate Green', 'Explore Alternate Green climate, carbon, and sustainability consultancy services.', 'published', NOW(), NOW())");
    $insertPage->execute();
    $servicesPageId = (int)$pdo->lastInsertId();
    echo "  -> Created 'services' page with ID: {$servicesPageId}\n";
} else {
    $servicesPageId = (int)$servicesPage['id'];
    echo "  -> 'services' page already exists (ID: {$servicesPageId})\n";
}

// Check blocks for services page
$stmt = $pdo->prepare("SELECT COUNT(*) FROM page_blocks WHERE page_id = :page_id");
$stmt->execute(['page_id' => $servicesPageId]);
if ((int)$stmt->fetchColumn() === 0) {
    echo "  -> Seeding blocks for services page...\n";
    $blocks = [
        [
            'type' => 'hero',
            'title' => 'Services Hero',
            'sort' => 1,
            'content' => json_encode([
                'badge' => 'CLIMATE & ENVIRONMENTAL CONSULTANCY',
                'heading' => 'Comprehensive Climate & Carbon Advisory Solutions',
                'subheading' => 'Supporting organizations with carbon assessment, climate project verification, and sustainability assurance through rigorous analysis and practical expertise.',
                'cta_text' => 'Explore All Services',
                'cta_url' => '#services-grid'
            ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
        ],
        [
            'type' => 'intro',
            'title' => 'Services Overview Intro',
            'sort' => 2,
            'content' => json_encode([
                'badge' => 'OUR CORE AREAS',
                'heading' => 'Structured Technical Advisory for Credible Environmental Action',
                'description' => 'From initial carbon baseline analysis to regulatory compliance and voluntary market crediting, our multidisciplinary team ensures empirical accuracy at every phase.'
            ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
        ],
        [
            'type' => 'cta',
            'title' => 'Services Bottom CTA',
            'sort' => 3,
            'content' => json_encode([
                'eyebrow' => "LET'S WORK TOWARDS A BETTER FUTURE",
                'heading' => 'Ready to Advance Your Climate Initiatives?',
                'description' => 'Whether you require greenhouse gas verification, ESG reporting alignment, or project feasibility analysis, our accredited specialists are here to assist.',
                'primary_btn_text' => 'Discuss Your Requirements',
                'primary_btn_url' => '/contact'
            ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
        ]
    ];

    $blockStmt = $pdo->prepare("INSERT INTO page_blocks (page_id, block_type, block_title, content, sort_order, is_active, created_at, updated_at)
        VALUES (:page_id, :type, :title, :content, :sort, 1, NOW(), NOW())");
    foreach ($blocks as $b) {
        $blockStmt->execute([
            'page_id' => $servicesPageId,
            'type' => $b['type'],
            'title' => $b['title'],
            'content' => $b['content'],
            'sort' => $b['sort']
        ]);
    }
    echo "  -> Added " . count($blocks) . " blocks to services page.\n";
}

echo "[2/3] Ensuring 'projects' page exists...\n";
$stmt = $pdo->prepare("SELECT id FROM pages WHERE slug = 'projects' LIMIT 1");
$stmt->execute();
$projectsPage = $stmt->fetch();

if (!$projectsPage) {
    $insertPage = $pdo->prepare("INSERT INTO pages (title, slug, seo_title, seo_description, status, created_at, updated_at)
        VALUES ('Projects', 'projects', 'Projects & Case Studies | Alternate Green', 'Explore verified climate, renewable energy, and environmental projects by Alternate Green.', 'published', NOW(), NOW())");
    $insertPage->execute();
    $projectsPageId = (int)$pdo->lastInsertId();
    echo "  -> Created 'projects' page with ID: {$projectsPageId}\n";
} else {
    $projectsPageId = (int)$projectsPage['id'];
    echo "  -> 'projects' page already exists (ID: {$projectsPageId})\n";
}

// Check blocks for projects page
$stmt = $pdo->prepare("SELECT COUNT(*) FROM page_blocks WHERE page_id = :page_id");
$stmt->execute(['page_id' => $projectsPageId]);
if ((int)$stmt->fetchColumn() === 0) {
    echo "  -> Seeding blocks for projects page...\n";
    $blocks = [
        [
            'type' => 'hero',
            'title' => 'Projects Hero',
            'sort' => 1,
            'content' => json_encode([
                'badge' => 'GLOBAL VERIFIED PORTFOLIO',
                'heading' => 'Demonstrated Climate Impact Across Sustainable Sectors',
                'subheading' => 'Explore climate and environmental project categories across renewable energy, nature-based solutions, carbon management, and sustainability.',
                'cta_text' => 'View Projects Portfolio',
                'cta_url' => '#projects-portfolio'
            ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
        ],
        [
            'type' => 'intro',
            'title' => 'Projects Intro',
            'sort' => 2,
            'content' => json_encode([
                'badge' => 'PORTFOLIO HIGHLIGHTS',
                'heading' => 'A Track Record of Climate Integrity & Rigorous Verification',
                'description' => 'Our verified project portfolio spans multiple global registries, demonstrating technical precision and quantifiable environmental additionality.'
            ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
        ],
        [
            'type' => 'cta',
            'title' => 'Projects Bottom CTA',
            'sort' => 3,
            'content' => json_encode([
                'eyebrow' => 'REGISTER YOUR PROJECT',
                'heading' => 'Have a Climate or Decarbonization Project?',
                'description' => 'Connect with our accredited technical team to review your baseline data, eligible methodologies, and verification roadmap.',
                'primary_btn_text' => 'Submit Project Details',
                'primary_btn_url' => '/contact'
            ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
        ]
    ];

    $blockStmt = $pdo->prepare("INSERT INTO page_blocks (page_id, block_type, block_title, content, sort_order, is_active, created_at, updated_at)
        VALUES (:page_id, :type, :title, :content, :sort, 1, NOW(), NOW())");
    foreach ($blocks as $b) {
        $blockStmt->execute([
            'page_id' => $projectsPageId,
            'type' => $b['type'],
            'title' => $b['title'],
            'content' => $b['content'],
            'sort' => $b['sort']
        ]);
    }
    echo "  -> Added " . count($blocks) . " blocks to projects page.\n";
}

echo "[3/3] Done seeding pages and blocks!\n";
