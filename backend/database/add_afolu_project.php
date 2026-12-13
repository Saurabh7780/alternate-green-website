<?php

declare(strict_types=1);

require dirname(__DIR__) . '/bootstrap.php';

use App\Config\Database;

$pdo = Database::getConnection();

// Check if already exists
$check = $pdo->prepare("SELECT id FROM projects WHERE slug = :s LIMIT 1");
$check->execute(['s' => 'tropical-rainforest-redd-biodiversity-corridor']);
if (!$check->fetch()) {
    $stmt = $pdo->prepare("INSERT INTO projects (
        title, slug, category, country, applicable_standards, impact_metrics,
        project_description, methodology, image_url, is_featured, sort_order, status, published_at
    ) VALUES (
        :title, :slug, :category, :country, :applicable_standards, :impact_metrics,
        :project_description, :methodology, :image_url, :is_featured, :sort_order, 'published', CURRENT_TIMESTAMP
    )");

    $stmt->execute([
        'title' => 'Tropical Rainforest REDD+ & Biodiversity Corridor',
        'slug' => 'tropical-rainforest-redd-biodiversity-corridor',
        'category' => 'Nature-Based / AFOLU',
        'country' => 'Brazil (Amazon Basin)',
        'applicable_standards' => 'Verra VCS (VM0007) & CCB Gold',
        'impact_metrics' => '680,000 tCO2e / year',
        'project_description' => 'Comprehensive forest carbon stock validation, high-resolution satellite canopy modeling, and high-conservation-value wildlife corridor verification across 120,000 hectares.',
        'methodology' => 'VM0007 REDD Methodology Framework',
        'image_url' => '/images/forest_aerial_road.jpg',
        'is_featured' => 1,
        'sort_order' => 3,
    ]);

    echo "AFOLU project added successfully with ID: " . $pdo->lastInsertId() . "\n";
} else {
    echo "Project already exists.\n";
}

