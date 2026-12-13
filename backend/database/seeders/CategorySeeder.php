<?php

declare(strict_types=1);

namespace Database\Seeders;

use PDO;

class CategorySeeder
{
    public static function run(PDO $pdo): void
    {
        $categories = [
            ['name' => 'Sustainability', 'slug' => 'sustainability', 'color' => '#21865A', 'sort_order' => 1],
            ['name' => 'Carbon Credits', 'slug' => 'carbon-credits', 'color' => '#185C43', 'sort_order' => 2],
            ['name' => 'Agriculture', 'slug' => 'agriculture', 'color' => '#2E7D32', 'sort_order' => 3],
            ['name' => 'Clean Energy', 'slug' => 'clean-energy', 'color' => '#00897B', 'sort_order' => 4],
            ['name' => 'Climate Action', 'slug' => 'climate-action', 'color' => '#1565C0', 'sort_order' => 5],
            ['name' => 'Company News', 'slug' => 'company-news', 'color' => '#4E6E5D', 'sort_order' => 6],
        ];

        $stmt = $pdo->prepare("INSERT INTO categories (name, slug, color, sort_order)
            VALUES (:name, :slug, :color, :sort_order)
            ON DUPLICATE KEY UPDATE color = VALUES(color), sort_order = VALUES(sort_order)");

        foreach ($categories as $cat) {
            $stmt->execute($cat);
        }
    }
}
