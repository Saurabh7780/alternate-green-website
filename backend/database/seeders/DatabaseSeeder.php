<?php

declare(strict_types=1);

namespace Database\Seeders;

use PDO;
use Throwable;

class DatabaseSeeder
{
    public static function run(PDO $pdo): void
    {
        echo "=== Executing Master Database Seeder ===\n";

        $pdo->beginTransaction();

        try {
            echo "[*] Seeding Categories... ";
            CategorySeeder::run($pdo);
            echo "DONE\n";

            echo "[*] Seeding Articles & Insights... ";
            ArticleSeeder::run($pdo);
            echo "DONE\n";

            echo "[*] Seeding Portfolio Projects... ";
            ProjectSeeder::run($pdo);
            echo "DONE\n";

            echo "[*] Seeding Verified Services... ";
            ServiceSeeder::run($pdo);
            echo "DONE\n";

            echo "[*] Seeding Team & Technical Committees... ";
            TeamSeeder::run($pdo);
            echo "DONE\n";

            echo "[*] Seeding Career Vacancies... ";
            CareerSeeder::run($pdo);
            echo "DONE\n";

            echo "[*] Seeding Site Settings... ";
            SettingSeeder::run($pdo);
            echo "DONE\n";

            echo "[*] Seeding Navigation Structure... ";
            NavigationSeeder::run($pdo);
            echo "DONE\n";

            echo "[*] Initializing Admin Account... ";
            AdminUserSeeder::run($pdo);
            echo "DONE\n";

            $pdo->commit();
            echo "=== Master Database Seeding Completed Successfully! ===\n";
        } catch (Throwable $e) {
            $pdo->rollBack();
            fwrite(STDERR, "[ERROR] Seeding failed: " . $e->getMessage() . "\n");
            throw $e;
        }
    }
}
