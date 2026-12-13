<?php

declare(strict_types=1);

namespace App\Services;

use App\Config\AppConfig;
use App\Config\Database;
use App\Repositories\ContactRepository;
use App\Utils\Logger;
use App\Validators\ContactValidator;
use PDO;

class ContactService
{
    private ContactRepository $repository;
    private MailService $mailer;
    private PDO $pdo;

    public function __construct(
        ?ContactRepository $repository = null,
        ?MailService $mailer = null,
        ?PDO $pdo = null
    ) {
        $this->repository = $repository ?? new ContactRepository();
        $this->mailer = $mailer ?? new MailService();
        $this->pdo = $pdo ?? Database::getConnection();
    }

    public function processInquiry(array $rawInput, ?string $ipAddress = null): array
    {
        // 1. Strict validation (Throws ValidationException on unapproved fields or invalid input)
        $validated = ContactValidator::validate($rawInput);

        // 2. HTML entity sanitization
        $clean = [
            'name'             => htmlspecialchars(trim((string)$validated['name']), ENT_QUOTES, 'UTF-8'),
            'email'            => strtolower(trim((string)$validated['email'])),
            'phone'            => isset($validated['phone']) ? htmlspecialchars(trim((string)$validated['phone']), ENT_QUOTES, 'UTF-8') : null,
            'organization'     => isset($validated['organization']) ? htmlspecialchars(trim((string)$validated['organization']), ENT_QUOTES, 'UTF-8') : null,
            'service_interest' => isset($validated['service_interest']) ? htmlspecialchars(trim((string)$validated['service_interest']), ENT_QUOTES, 'UTF-8') : null,
            'message'          => htmlspecialchars(trim((string)$validated['message']), ENT_QUOTES, 'UTF-8'),
        ];

        // 3. Persist in database transaction
        $this->pdo->beginTransaction();
        try {
            $inquiryId = $this->repository->createInquiry($clean, $ipAddress);
            $this->pdo->commit();
        } catch (\Throwable $e) {
            if ($this->pdo->inTransaction()) {
                $this->pdo->rollBack();
            }
            Logger::error("Failed to persist contact inquiry transaction: " . $e->getMessage());
            throw new \RuntimeException("Unable to record your inquiry. Please try again later.");
        }

        // 4. Recoverable notification email dispatch (Never expose SMTP errors or lose saved inquiry)
        $emailSent = false;
        try {
            $mailCfg = AppConfig::mailConfig();
            $adminEmail = $mailCfg['admin_email'];
            $subject = "New Contact Consultation Inquiry #{$inquiryId} — Alternate Green";
            $body = "<h2>New Inbound Inquiry #{$inquiryId}</h2>"
                  . "<p><strong>Name:</strong> {$clean['name']}</p>"
                  . "<p><strong>Email:</strong> {$clean['email']}</p>"
                  . "<p><strong>Organization:</strong> " . ($clean['organization'] ?: 'N/A') . "</p>"
                  . "<p><strong>Phone:</strong> " . ($clean['phone'] ?: 'N/A') . "</p>"
                  . "<p><strong>Service Interest:</strong> " . ($clean['service_interest'] ?: 'General Consultation') . "</p>"
                  . "<hr><p><strong>Message:</strong></p><p>" . nl2br($clean['message']) . "</p>";

            $emailSent = $this->mailer->send($adminEmail, $subject, $body, $clean['email']);
            if (!$emailSent) {
                Logger::warning("Contact notification email could not be delivered for inquiry #{$inquiryId}. Inquiry remains saved safely.");
            }
        } catch (\Throwable $mailEx) {
            // Log mail failure safely without exposing SMTP credentials or breaking client response
            Logger::error("SMTP failure on inquiry #{$inquiryId}: " . $mailEx->getMessage());
        }

        return [
            'inquiry_id' => $inquiryId,
            'message'    => 'Thank you! Your consultation inquiry has been securely recorded. Our team will contact you shortly.',
            'email_sent' => $emailSent,
        ];
    }
}
