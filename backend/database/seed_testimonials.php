<?php

declare(strict_types=1);

require dirname(__DIR__) . '/bootstrap.php';

use App\Config\Database;

$pdo = Database::getConnection();

$count = (int)$pdo->query("SELECT COUNT(*) FROM testimonials")->fetchColumn();
if ($count === 0) {
    $stmt = $pdo->prepare("INSERT INTO testimonials (client_name, designation, company, content, rating, status, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $items = [
        [
            'Dr. Aris Thorne',
            'Chief Sustainability Officer',
            'Nordic Biofuels AS',
            'Alternate Green delivered impeccable ISO 14064-2 validation for our methanation facility. Their rigor and speed accelerated our carbon credit registry approval by two months.',
            5,
            'published',
            1
        ],
        [
            'Elena Rostova',
            'VP of Environmental Markets',
            'Alpine Agroforestry',
            'The technical audit depth of the Alternate Green team is world-class. Transparent CAR/CL resolution and clear guidance throughout the verification cycle.',
            5,
            'published',
            2
        ],
        [
            'Marcus Vance',
            'Managing Director',
            'Apex Clean Energy',
            'Their assurance reports satisfied even the most demanding institutional carbon fund investors. A truly indispensable partner in high-integrity carbon credits.',
            5,
            'published',
            3
        ]
    ];

    foreach ($items as $item) {
        $stmt->execute($item);
    }
    echo "Testimonials seeded successfully: " . count($items) . " records.\n";
} else {
    echo "Testimonials already exist: {$count} records.\n";
}

