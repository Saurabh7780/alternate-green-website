<?php

declare(strict_types=1);

namespace App\Config;

use PDO;
use PDOException;
use RuntimeException;

/**
 * Database Connection Manager (PDO)
 * Manages thread-safe singleton PDO connection to MariaDB / MySQL with strict parameters.
 */
class Database
{
    private static ?PDO $instance = null;

    /**
     * Get or initialize the active PDO connection.
     *
     * @throws RuntimeException If connection cannot be established (sanitized, zero secret leakage).
     */
    public static function getConnection(): PDO
    {
        if (self::$instance !== null) {
            return self::$instance;
        }

        $cfg = AppConfig::dbConfig();

        $dsn = sprintf(
            'mysql:host=%s;port=%d;dbname=%s;charset=%s',
            $cfg['host'],
            $cfg['port'],
            $cfg['database'],
            $cfg['charset']
        );

        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
            PDO::ATTR_PERSISTENT         => false,
            PDO::ATTR_TIMEOUT            => 5,
        ];

        try {
            self::$instance = new PDO($dsn, $cfg['username'], $cfg['password'], $options);
            // Match the connection collation to the tables (utf8mb4_unicode_ci). Newer MariaDB/MySQL
            // default to a different collation, which makes comparisons between query parameters
            // and text literals fail with "Illegal mix of collations" (error 1271).
            self::$instance->exec("SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci");
            return self::$instance;
        } catch (PDOException $e) {
            // Mask database credentials and internal details in production
            error_log('[Database Error] Connection failed: ' . $e->getMessage());
            throw new RuntimeException('Database service is currently unavailable.', 503);
        }
    }

    /**
     * Test connection liveness for the non-sensitive health check.
     */
    public static function isConnected(): bool
    {
        try {
            $pdo = self::getConnection();
            $stmt = $pdo->query('SELECT 1');
            return $stmt !== false;
        } catch (\Throwable) {
            return false;
        }
    }

    /**
     * Inject or override active PDO instance (ideal for automated unit/integration tests).
     */
    public static function setConnection(?PDO $pdo): void
    {
        self::$instance = $pdo;
    }

    /**
     * Reset connection instance (useful for CLI/testing).
     */
    public static function disconnect(): void
    {
        self::$instance = null;
    }
}
