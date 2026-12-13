<?php
declare(strict_types=1);

require dirname(__DIR__, 2) . '/backend/bootstrap.php';

use App\Config\Database;

try {
    $pdo = Database::getConnection();
    echo "Connected to MariaDB.\n";

    $sql = file_get_contents(__DIR__ . '/004_standards_and_methodologies.sql');
    $pdo->exec($sql);

    echo "Migration 004 successfully executed!\n";

    // Verify row counts
    $stdCount = $pdo->query("SELECT COUNT(*) FROM assurance_standards")->fetchColumn();
    $methCount = $pdo->query("SELECT COUNT(*) FROM assurance_methodologies")->fetchColumn();
    echo "Standards count: {$stdCount}, Methodologies count: {$methCount}\n";
} catch (\Throwable $e) {
    echo "Error: " . $e->getMessage() . "\n";
    exit(1);
}
