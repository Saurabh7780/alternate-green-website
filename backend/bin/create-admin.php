<?php

declare(strict_types=1);

/**
 * Alternate Green CLI Administrator Provisioning Tool
 *
 * Usage (Interactive):
 *   php bin/create-admin.php
 *
 * Usage (Scripted):
 *   php bin/create-admin.php --name="Admin Name" --email="admin@domain.com" --password="SecretPassword123!" --role="super_admin"
 */

require dirname(__DIR__) . '/bootstrap.php';

use App\Auth\Role;
use App\Config\Database;
use App\Services\ActivityLogger;

if (php_sapi_name() !== 'cli') {
    fwrite(STDERR, "[SECURITY ERROR] Administrator provisioning can only be run via CLI.\n");
    http_response_code(403);
    exit(1);
}

echo "========================================================\n";
echo " Alternate Green — CLI Administrator Provisioning\n";
echo "========================================================\n\n";

try {
    $pdo = Database::getConnection();
} catch (\Throwable $e) {
    fwrite(STDERR, "[ERROR] Cannot connect to database: " . $e->getMessage() . "\n");
    exit(1);
}

// Parse command line options if provided
$opts = getopt('', ['name:', 'email:', 'password:', 'role:']);

$name = $opts['name'] ?? null;
$email = $opts['email'] ?? null;
$password = $opts['password'] ?? null;
$role = $opts['role'] ?? null;

// Prompt interactively if arguments not supplied
if (empty($name)) {
    echo "Enter Administrator Full Name: ";
    $name = trim((string)fgets(STDIN));
}

if (empty($email)) {
    echo "Enter Administrator Email: ";
    $email = trim((string)fgets(STDIN));
}

if (empty($password)) {
    echo "Enter Administrator Password (min 12 chars): ";
    $password = trim((string)fgets(STDIN));
}

if (empty($role)) {
    echo "Select Role (super_admin, editor, careers_manager, auditor) [super_admin]: ";
    $role = trim((string)fgets(STDIN)) ?: Role::SUPER_ADMIN;
}

// Validation
if (empty($name) || strlen($name) < 2) {
    fwrite(STDERR, "[ERROR] Name must be at least 2 characters.\n");
    exit(1);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    fwrite(STDERR, "[ERROR] Invalid email address format: '{$email}'.\n");
    exit(1);
}

if (strlen($password) < 12) {
    fwrite(STDERR, "[ERROR] Password must be at least 12 characters long.\n");
    exit(1);
}

if (!Role::isValid($role)) {
    $allowed = implode(', ', Role::all());
    fwrite(STDERR, "[ERROR] Invalid role '{$role}'. Allowed roles: {$allowed}\n");
    exit(1);
}

// Check for duplicate email
$stmt = $pdo->prepare("SELECT id FROM admin_users WHERE email = :email LIMIT 1");
$stmt->execute(['email' => strtolower($email)]);
if ($stmt->fetch()) {
    fwrite(STDERR, "[ERROR] An administrator with email '{$email}' already exists.\n");
    exit(1);
}

// Hash password with Bcrypt cost 12
$hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

// Insert administrator
$insert = $pdo->prepare("INSERT INTO admin_users (
    name, email, password_hash, role, status
) VALUES (
    :name, :email, :password_hash, :role, 'active'
)");

$insert->execute([
    'name'          => $name,
    'email'         => strtolower($email),
    'password_hash' => $hash,
    'role'          => $role,
]);

$adminId = (int)$pdo->lastInsertId();

// Audit log
ActivityLogger::log('user.provisioned_via_cli', 'AdminUser', $adminId, [
    'email' => strtolower($email),
    'role'  => $role,
]);

echo "\n[SUCCESS] Administrator account successfully created!\n";
echo "  ID:    {$adminId}\n";
echo "  Name:  {$name}\n";
echo "  Email: {$email}\n";
echo "  Role:  {$role}\n\n";
