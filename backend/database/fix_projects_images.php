<?php

declare(strict_types=1);

require dirname(__DIR__) . '/bootstrap.php';

use App\Config\Database;

$pdo = Database::getConnection();

$updates = [
    1 => '/images/solar_wind_island.jpg',
    2 => '/images/nature_terrace.jpg',
    3 => '/images/alternate-green/hero_earth_landscape.jpg',
    4 => '/images/eco_tree_planting.jpg',
    5 => '/images/wind_turbines_landscape.jpg',
    6 => '/images/alternate-green/panoramic_forest_canopy.jpg',
];

$stmt = $pdo->prepare("UPDATE projects SET image_url = :img WHERE id = :id");
foreach ($updates as $id => $url) {
    $stmt->execute(['img' => $url, 'id' => $id]);
}

echo "Successfully updated " . count($updates) . " project image URLs in MySQL database!\n";

