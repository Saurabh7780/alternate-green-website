<?php

declare(strict_types=1);

/**
 * Alternate Green CLI Migration & Rollback Runner
 *
 * Usage:
 *   php database/migrate.php           (Runs all pending migrations forward)
 *   php database/migrate.php --rollback (Rolls back the most recent migration batch)
 *   php database/migrate.php --seed     (Applies seed data)
 */

require dirname(__DIR__) . '/bootstrap.php';

use App\Config\Database;

try {
    $pdo = Database::getConnection();
} catch (\Throwable $e) {
    fwrite(STDERR, "[ERROR] Cannot connect to database: " . $e->getMessage() . "\n");
    exit(1);
}

// Ensure migrations tracking table exists
$pdo->exec("CREATE TABLE IF NOT EXISTS migrations (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    migration VARCHAR(255) NOT NULL UNIQUE,
    batch INT UNSIGNED NOT NULL DEFAULT 1,
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

$migrationsDir = __DIR__ . '/migrations';
$action = $argv[1] ?? '--migrate';

if ($action === '--rollback') {
    echo "=== Running Database Rollback ===\n";

    $stmt = $pdo->query("SELECT MAX(batch) AS max_batch FROM migrations");
    $maxBatch = (int)$stmt->fetchColumn();

    if ($maxBatch === 0) {
        echo "No migrations to roll back.\n";
        exit(0);
    }

    $stmt = $pdo->prepare("SELECT migration FROM migrations WHERE batch = :batch ORDER BY id DESC");
    $stmt->execute(['batch' => $maxBatch]);
    $toRollback = $stmt->fetchAll(PDO::FETCH_COLUMN);

    foreach ($toRollback as $migName) {
        $downFile = $migrationsDir . '/' . str_replace('.sql', '_down.sql', $migName);
        if (!file_exists($downFile)) {
            echo "[-] Skipping {$migName}: Down migration file not found ({$downFile})\n";
            continue;
        }

        echo "[*] Rolling back: {$migName}... ";
        $sql = file_get_contents($downFile);
        $pdo->exec($sql);

        $delStmt = $pdo->prepare("DELETE FROM migrations WHERE migration = :mig");
        $delStmt->execute(['mig' => $migName]);
        echo "DONE\n";
    }

    echo "=== Rollback complete for batch {$maxBatch} ===\n";
    exit(0);
}

if ($action === '--seed') {
    \Database\Seeders\DatabaseSeeder::run($pdo);
    exit(0);
}

// Forward Migration (Default)
echo "=== Running Database Migrations ===\n";

$applied = $pdo->query("SELECT migration FROM migrations")->fetchAll(PDO::FETCH_COLUMN);
$files = glob($migrationsDir . '/*.sql');
sort($files);

$pending = [];
foreach ($files as $file) {
    $baseName = basename($file);
    if (str_ends_with($baseName, '_down.sql')) {
        continue;
    }
    if (!in_array($baseName, $applied, true)) {
        $pending[] = ['file' => $file, 'name' => $baseName];
    }
}

if (empty($pending)) {
    echo "All migrations are already up to date. Nothing to run.\n";
    exit(0);
}

$stmt = $pdo->query("SELECT COALESCE(MAX(batch), 0) + 1 FROM migrations");
$nextBatch = (int)$stmt->fetchColumn();

$recordStmt = $pdo->prepare("INSERT INTO migrations (migration, batch) VALUES (:mig, :batch)");

foreach ($pending as $item) {
    echo "[*] Migrating: {$item['name']}... ";
    $sql = file_get_contents($item['file']);
    $pdo->exec($sql);
    $recordStmt->execute(['mig' => $item['name'], 'batch' => $nextBatch]);
    echo "DONE\n";
}

echo "=== Migrations complete! Applied " . count($pending) . " migration(s) (Batch {$nextBatch}) ===\n";
