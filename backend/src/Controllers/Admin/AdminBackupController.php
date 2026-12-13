<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Config\Env;
use App\Exceptions\NotFoundException;
use App\Http\Request;
use App\Http\Response;
use App\Services\ActivityLogger;
use PDO;

class AdminBackupController
{
    private PDO $pdo;
    private string $backupDir;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
        $this->backupDir = dirname(__DIR__, 2) . '/storage/backups';
        if (!is_dir($this->backupDir)) {
            @mkdir($this->backupDir, 0755, true);
        }
    }

    /**
     * List all database backup snapshots.
     */
    public function index(Request $request): Response
    {
        $files = glob($this->backupDir . '/*.sql*') ?: [];
        $backups = [];

        foreach ($files as $file) {
            $filename = basename($file);
            $backups[] = [
                'id' => md5($filename),
                'filename' => $filename,
                'size_bytes' => filesize($file),
                'size_formatted' => round(filesize($file) / 1024, 2) . ' KB',
                'created_at' => date('Y-m-d H:i:s', filemtime($file)),
            ];
        }

        usort($backups, fn($a, $b) => strcmp($b['created_at'], $a['created_at']));

        return Response::jsonSuccess([
            'total' => count($backups),
            'backups' => $backups,
            'storage_path' => 'backend/storage/backups',
        ]);
    }

    /**
     * Generate a new database snapshot.
     */
    public function create(Request $request): Response
    {
        $dbName = (string)Env::get('DB_NAME', 'alternate_green_dev');
        $tables = $this->pdo->query("SHOW TABLES")->fetchAll(PDO::FETCH_COLUMN);

        $dump = "-- Alternate Green Database Backup\n";
        $dump .= "-- Generated: " . date('Y-m-d H:i:s') . "\n";
        $dump .= "-- Database: " . $dbName . "\n\n";
        $dump .= "SET FOREIGN_KEY_CHECKS=0;\n\n";

        foreach ($tables as $table) {
            $createTable = $this->pdo->query("SHOW CREATE TABLE `{$table}`")->fetch(PDO::FETCH_NUM);
            $dump .= "-- Structure for table `{$table}`\n";
            $dump .= "DROP TABLE IF EXISTS `{$table}`;\n";
            $dump .= $createTable[1] . ";\n\n";

            $rows = $this->pdo->query("SELECT * FROM `{$table}`")->fetchAll(PDO::FETCH_ASSOC);
            if (!empty($rows)) {
                $dump .= "-- Data for table `{$table}`\n";
                foreach ($rows as $row) {
                    $keys = array_map(fn($k) => "`{$k}`", array_keys($row));
                    $vals = array_map(function ($v) {
                        if ($v === null) return 'NULL';
                        return $this->pdo->quote((string)$v);
                    }, array_values($row));
                    $dump .= "INSERT INTO `{$table}` (" . implode(', ', $keys) . ") VALUES (" . implode(', ', $vals) . ");\n";
                }
                $dump .= "\n";
            }
        }

        $dump .= "SET FOREIGN_KEY_CHECKS=1;\n";

        $filename = 'backup_' . date('Y_m_d_His') . '.sql';
        $filepath = $this->backupDir . '/' . $filename;

        file_put_contents($filepath, $dump);

        ActivityLogger::log('backup.created', 'System', null, ['filename' => $filename], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess([
            'message' => 'Database snapshot created successfully.',
            'filename' => $filename,
            'size_bytes' => filesize($filepath),
        ], 201);
    }

    /**
     * Download or read snapshot.
     */
    public function download(Request $request): Response
    {
        $id = $request->param('id');
        $files = glob($this->backupDir . '/*.sql*') ?: [];
        $target = null;

        foreach ($files as $file) {
            if (md5(basename($file)) === $id || basename($file) === $id) {
                $target = $file;
                break;
            }
        }

        if (!$target || !file_exists($target)) {
            throw new NotFoundException("Backup archive not found.");
        }

        return Response::jsonSuccess([
            'filename' => basename($target),
            'content' => file_get_contents($target),
            'size_bytes' => filesize($target),
        ]);
    }
}

