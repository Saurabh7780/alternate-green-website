<?php
declare(strict_types=1);

/**
 * Runner for Phase 2 Assurance Migrations
 */

require dirname(__DIR__) . '/bootstrap.php';

use App\Config\Database;

echo "========================================================\n";
echo " Alternate Green — Phase 2 Assurance Migrations Runner\n";
echo "========================================================\n\n";

try {
    $pdo = Database::getConnection();
} catch (\Throwable $e) {
    fwrite(STDERR, "[ERROR] Database connection failed: " . $e->getMessage() . "\n");
    exit(1);
}

$migrations = [
    'deployment/migrations/002_carbon_assurance_schema.sql',
    'deployment/migrations/003_carbon_assurance_seed.sql',
];

foreach ($migrations as $file) {
    $fullPath = dirname(__DIR__, 2) . '/' . $file;
    if (!file_exists($fullPath)) {
        fwrite(STDERR, "[ERROR] Migration file not found: {$fullPath}\n");
        exit(1);
    }

    echo "[*] Applying: {$file}...\n";
    $sql = file_get_contents($fullPath);
    try {
        $pdo->exec($sql);
        echo "  [✓] Successfully executed {$file}\n\n";
    } catch (\Throwable $e) {
        fwrite(STDERR, "  [FAIL] Error executing {$file}: " . $e->getMessage() . "\n");
        exit(1);
    }
}

// Verification: Check newly created tables
echo "========================================================\n";
echo " Migration Verification: Table Inventory\n";
echo "========================================================\n";

$stmt = $pdo->query("SHOW TABLES");
$tables = $stmt->fetchAll(PDO::FETCH_COLUMN);

$expectedNewTables = [
    'client_organizations',
    'client_users',
    'standards_methodologies',
    'carbon_projects',
    'carbon_project_workflow_history',
    'carbon_project_documents',
    'carbon_document_versions',
    'audit_schedules',
    'carbon_project_findings',
    'technical_reviews',
    'verification_reports',
    'user_notifications',
];

$allFound = true;
foreach ($expectedNewTables as $table) {
    $found = in_array($table, $tables, true);
    if ($found) {
        $countStmt = $pdo->query("SELECT COUNT(*) FROM `{$table}`");
        $rowCount = (int)$countStmt->fetchColumn();
        echo sprintf("  [✓] Table: %-35s (Rows: %d)\n", $table, $rowCount);
    } else {
        echo sprintf("  [✗] MISSING Table: %-35s\n", $table);
        $allFound = false;
    }
}

echo "\nTotal tables in database: " . count($tables) . "\n";
echo "Status: " . ($allFound ? "PHASE 2 MIGRATION 100% COMPLETE AND VERIFIED\n" : "MIGRATION INCOMPLETE\n");
