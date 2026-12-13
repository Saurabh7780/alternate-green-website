<?php
require dirname(__DIR__) . '/bootstrap.php';
$pdo = \App\Config\Database::getConnection();
$stmt = $pdo->query("SELECT id, title, image_url FROM projects");
echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC), JSON_PRETTY_PRINT);

