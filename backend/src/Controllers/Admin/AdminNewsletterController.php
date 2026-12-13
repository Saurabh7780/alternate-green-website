<?php

declare(strict_types=1);

namespace App\Controllers\Admin;

use App\Config\Database;
use App\Exceptions\NotFoundException;
use App\Http\Request;
use App\Http\Response;
use App\Services\ActivityLogger;
use PDO;

class AdminNewsletterController
{
    private PDO $pdo;

    public function __construct(?PDO $pdo = null)
    {
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * List all newsletter subscribers.
     */
    public function index(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT id, email, status, source_page AS source, created_at AS subscribed_at, created_at
            FROM newsletter_subscribers
            ORDER BY created_at DESC, id DESC");
        return Response::jsonSuccess($stmt->fetchAll());
    }

    /**
     * Delete subscriber.
     */
    public function delete(Request $request): Response
    {
        $id = (int)$request->param('id');
        $stmt = $this->pdo->prepare("SELECT id, email FROM newsletter_subscribers WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch();

        if (!$row) {
            throw new NotFoundException("Subscriber #{$id} not found.");
        }

        $this->pdo->prepare("DELETE FROM newsletter_subscribers WHERE id = :id")->execute(['id' => $id]);

        ActivityLogger::log('newsletter.deleted', 'NewsletterSubscriber', $id, ['email' => $row['email']], $request->user()['id'] ?? null, $request->getIp());

        return Response::jsonSuccess(['message' => 'Subscriber removed.']);
    }

    /**
     * Export all subscribers as CSV payload.
     */
    public function export(Request $request): Response
    {
        $stmt = $this->pdo->query("SELECT email, status, source_page AS source, created_at AS subscribed_at FROM newsletter_subscribers ORDER BY id ASC");
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return Response::jsonSuccess([
            'count' => count($rows),
            'subscribers' => $rows,
            'exported_at' => date('Y-m-d H:i:s'),
        ]);
    }
}

