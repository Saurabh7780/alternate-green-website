<?php
require dirname(__DIR__) . '/bootstrap.php';
$pdo = \App\Config\Database::getConnection();
$stmt = $pdo->query("SELECT id, name, email, role, status FROM admin_users");
echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC), JSON_PRETTY_PRINT);

