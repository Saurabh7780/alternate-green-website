<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Config\Database;
use PDO;

class ContactRepository
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    public function createInquiry(array $data, ?string $ipAddress = null): int
    {
        $sql = "INSERT INTO contact_inquiries (name, email, phone, organization, service_interest, message, ip_address)
                VALUES (:name, :email, :phone, :organization, :service_interest, :message, :ip_address)";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([
            'name'             => $data['name'],
            'email'            => $data['email'],
            'phone'            => $data['phone'] ?? null,
            'organization'     => $data['organization'] ?? null,
            'service_interest' => $data['service_interest'] ?? null,
            'message'          => $data['message'],
            'ip_address'       => $ipAddress,
        ]);

        return (int)$this->pdo->lastInsertId();
    }
}
