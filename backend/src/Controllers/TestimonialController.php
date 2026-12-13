<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Config\Database;
use App\Http\Request;
use App\Http\Response;
use PDO;

class TestimonialController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Get published testimonials ordered by sort_order.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT id, client_name, designation, company, content, rating, avatar_url, sort_order, created_at
            FROM testimonials
            WHERE status = 'published'
            ORDER BY sort_order ASC, id ASC");
        return Response::jsonSuccess($stmt->fetchAll());
    }
}

