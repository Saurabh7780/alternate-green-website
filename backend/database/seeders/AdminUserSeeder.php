<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Config\Env;
use PDO;

/**
 * Admin User Initialization Seeder
 * Enforces secure password_hash generation without hardcoded production credentials.
 */
class AdminUserSeeder
{
    public static function run(PDO $pdo): void
    {
        // Check if an admin already exists to prevent duplicate creation
        $check = $pdo->query("SELECT COUNT(*) FROM admin_users WHERE role = 'super_admin'");
        if ((int)$check->fetchColumn() > 0) {
            echo "[-] Super admin user already exists. Skipping initialization.\n";
            return;
        }

        $email = (string)Env::get('INITIAL_ADMIN_EMAIL', 'admin@alternategreen.com');
        $rawPassword = (string)Env::get('INITIAL_ADMIN_PASSWORD', '');

        $isGenerated = false;
        if (empty($rawPassword)) {
            // Generate a secure, high-entropy 24-character random password
            $rawPassword = bin2hex(random_bytes(12)) . '!Ag1';
            $isGenerated = true;
        }

        $hash = password_hash($rawPassword, PASSWORD_BCRYPT, ['cost' => 12]);

        $stmt = $pdo->prepare("INSERT INTO admin_users (
            name, email, password_hash, role, status
        ) VALUES (
            :name, :email, :password_hash, 'super_admin', 'active'
        )");

        $stmt->execute([
            'name'          => 'Alternate Green Executive',
            'email'         => $email,
            'password_hash' => $hash,
        ]);

        echo "[+] Initial Super Administrator created successfully!\n";
        echo "    Email: {$email}\n";
        if ($isGenerated) {
            echo "    Generated Password: {$rawPassword}\n";
            echo "    [IMPORTANT] Please save this password immediately and change it upon first login!\n";
        }
    }
}
