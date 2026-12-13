<?php

declare(strict_types=1);

require dirname(__DIR__) . '/bootstrap.php';

use App\Config\Database;

$pdo = Database::getConnection();
$user = $pdo->query("SELECT id, email, role, status FROM admin_users LIMIT 1")->fetch(PDO::FETCH_ASSOC);

echo "--- Seeded Admin Account ---\n";
echo "ID: " . $user['id'] . "\n";
echo "Email: " . $user['email'] . "\n";
echo "Role: " . $user['role'] . "\n";
echo "Status: " . $user['status'] . "\n\n";

// Verify tables count
$tables = ['admin_users', 'pages', 'page_blocks', 'articles', 'services', 'projects', 'team_members', 'testimonials', 'newsletter_subscribers', 'contact_inquiries', 'site_settings', 'activity_logs'];
echo "--- Table Counts ---\n";
foreach ($tables as $t) {
    $count = $pdo->query("SELECT COUNT(*) FROM `{$t}`")->fetchColumn();
    echo str_pad($t, 25) . ": {$count} records\n";
}

