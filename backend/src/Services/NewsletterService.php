<?php

declare(strict_types=1);

namespace App\Services;

use App\Config\AppConfig;
use App\Repositories\NewsletterRepository;
use App\Utils\Logger;
use App\Validators\NewsletterValidator;

class NewsletterService
{
    private NewsletterRepository $repository;
    private MailService $mailer;

    public function __construct(
        ?NewsletterRepository $repository = null,
        ?MailService $mailer = null
    ) {
        $this->repository = $repository ?? new NewsletterRepository();
        $this->mailer = $mailer ?? new MailService();
    }

    public function subscribe(array $rawInput, ?string $ipAddress = null): array
    {
        $validated = NewsletterValidator::validate($rawInput);

        $email = strtolower(trim((string)$validated['email']));
        $sourcePage = isset($validated['source_page']) 
            ? htmlspecialchars((string)$validated['source_page'], ENT_QUOTES, 'UTF-8') 
            : 'insights';

        $this->repository->subscribe($email, $sourcePage, $ipAddress);

        try {
            $mailCfg = AppConfig::mailConfig();
            $adminEmail = $mailCfg['admin_email'];
            $subject = "New Newsletter Subscription — Alternate Green";
            $body = "<h2>New Newsletter Subscriber</h2>"
                  . "<p><strong>Email:</strong> {$email}</p>"
                  . "<p><strong>Source Page:</strong> {$sourcePage}</p>";
            $this->mailer->send($adminEmail, $subject, $body, $email);
        } catch (\Throwable $mailEx) {
            Logger::error("Newsletter notification email failure: " . $mailEx->getMessage());
        }

        return [
            'message' => 'Thank you! You are now subscribed to Alternate Green Insights.',
        ];
    }
}
