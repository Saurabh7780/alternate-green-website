<?php
require dirname(__DIR__) . '/bootstrap.php';
$pdo = \App\Config\Database::getConnection();

$hash = password_hash('Admin@123456', PASSWORD_BCRYPT, ['cost' => 12]);

$stmt = $pdo->prepare("UPDATE admin_users SET password_hash = :hash WHERE email IN ('admin@alternategreen.com', 'admin@alternategreen.test')");
$stmt->execute(['hash' => $hash]);

echo "Updated admin accounts password to: Admin@123456\n";

