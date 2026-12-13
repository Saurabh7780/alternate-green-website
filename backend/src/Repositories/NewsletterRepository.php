<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class NewsletterRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    public function subscribe(string $email, string $sourcePage = 'insights', ?string $ipAddress = null): bool
    {
        // Insert or ignore if duplicate
        $sql = "INSERT INTO newsletter_subscribers (email, source_page, ip_address, status)
                VALUES (:email, :source_page, :ip_address, 'active')
                ON DUPLICATE KEY UPDATE status = 'active', ip_address = VALUES(ip_address)";

        $stmt = $this->pdo->prepare($sql);
        return $stmt->execute([
            'email'       => strtolower(trim($email)),
            'source_page' => $sourcePage,
            'ip_address'  => $ipAddress,
        ]);
    }
}
