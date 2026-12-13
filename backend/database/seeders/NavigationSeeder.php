<?php

declare(strict_types=1);

namespace Database\Seeders;

use PDO;

class NavigationSeeder
{
    public static function run(PDO $pdo): void
    {
        // 1. Header navigation root items
        $headerItems = [
            ['label' => 'Home', 'url' => '/', 'sort_order' => 1],
            ['label' => 'About Us', 'url' => '/about', 'sort_order' => 2],
            ['label' => 'Services', 'url' => '/services', 'sort_order' => 3],
            ['label' => 'Projects', 'url' => '/projects', 'sort_order' => 4],
            ['label' => 'Accreditations', 'url' => '/accreditations', 'sort_order' => 5],
            ['label' => 'Team', 'url' => '/team', 'sort_order' => 6],
            ['label' => 'Insights', 'url' => '/insights', 'sort_order' => 7],
            ['label' => 'Contact Us', 'url' => '/contact', 'sort_order' => 8],
        ];

        $stmt = $pdo->prepare("INSERT INTO navigation_items (
            menu_location, label, url, sort_order, is_active
        ) VALUES (
            'header', :label, :url, :sort_order, 1
        )");

        $subStmt = $pdo->prepare("INSERT INTO navigation_items (
            parent_id, menu_location, label, url, sort_order, is_active
        ) VALUES (
            :parent_id, 'header', :label, :url, :sort_order, 1
        )");

        foreach ($headerItems as $item) {
            $stmt->execute($item);
            $parentId = (int)$pdo->lastInsertId();

            if ($item['label'] === 'Services') {
                $subServices = [
                    ['label' => 'Carbon Validation & Verification', 'url' => '/services/climate-change-carbon', 'sort_order' => 1],
                    ['label' => 'ESG & Sustainability Advisory', 'url' => '/services/esg-sustainability', 'sort_order' => 2],
                    ['label' => 'Net Zero & Decarbonization', 'url' => '/services/net-zero-decarbonization', 'sort_order' => 3],
                    ['label' => 'Agriculture & FPO Advisory', 'url' => '/services/agriculture-fpo', 'sort_order' => 4],
                    ['label' => 'Carbon Credits & Climate Projects', 'url' => '/services/carbon-credits', 'sort_order' => 5],
                    ['label' => 'Environmental Services & Due Diligence', 'url' => '/services/environmental-due-diligence', 'sort_order' => 6],
                    ['label' => 'Energy & Resource Audits', 'url' => '/services/energy-audits', 'sort_order' => 7],
                ];
                foreach ($subServices as $sub) {
                    $subStmt->execute([
                        'parent_id'  => $parentId,
                        'label'      => $sub['label'],
                        'url'        => $sub['url'],
                        'sort_order' => $sub['sort_order'],
                    ]);
                }
            }
        }
    }
}
