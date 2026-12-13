<?php

declare(strict_types=1);

namespace App\Services;

use App\Config\AppConfig;
use App\Utils\Logger;

/**
 * Transactional Email Dispatcher Service
 * Supports authenticated SMTP via PHPMailer with safe error isolation and dev logging.
 */
class MailService
{
    /**
     * Dispatch an HTML transactional email.
     *
     * @param string $to Recipient email address
     * @param string $subject Email subject line
     * @param string $bodyHtml HTML content
     * @param string $replyTo Optional reply-to address
     * @return bool True if successfully dispatched or logged in dev
     */
    public function send(string $to, string $subject, string $bodyHtml, string $replyTo = ''): bool
    {
        $cfg = AppConfig::mailConfig();

        // Safe development mode: Do not send real external emails unless enabled with SMTP password
        if (!$cfg['enabled'] || empty($cfg['password'])) {
            Logger::info("Mail skipped SMTP (disabled or missing SMTP_PASSWORD); logged to storage/logs/mail.log", [
                'to'      => $to,
                'subject' => $subject,
            ]);
            $this->logMailToFile($to, $subject, $bodyHtml, $replyTo);
            return true;
        }

        // Authenticated SMTP via PHPMailer
        if (class_exists(\PHPMailer\PHPMailer\PHPMailer::class)) {
            try {
                $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
                $mail->isSMTP();
                $mail->Timeout    = 10;
                $mail->Host       = $cfg['host'];
                $mail->SMTPAuth   = true;
                $mail->Username   = $cfg['username'];
                $mail->Password   = $cfg['password'];
                $mail->SMTPSecure = ($cfg['encryption'] === 'ssl')
                    ? \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS
                    : \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
                $mail->Port       = (int)$cfg['port'];

                // Sanitized from / reply-to
                $mail->setFrom($cfg['from_email'], $cfg['from_name']);
                $mail->addAddress($to);
                if (!empty($replyTo) && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
                    $mail->addReplyTo($replyTo);
                }

                $mail->isHTML(true);
                $mail->CharSet = 'UTF-8';
                $mail->Subject = $subject;
                $mail->Body    = $bodyHtml;
                $mail->AltBody = strip_tags($bodyHtml);

                return $mail->send();
            } catch (\Throwable $e) {
                // Sanitize error: never log raw credentials or print internal socket dumps
                Logger::error("SMTP delivery failure to {$to}: " . $e->getMessage());
                $this->logMailToFile($to, $subject, $bodyHtml, $replyTo, "SMTP Error: " . $e->getMessage());
                return false;
            }
        }

        // Native fallback if PHPMailer class is unavailable
        $headers = [
            'MIME-Version: 1.0',
            'Content-type: text/html; charset=UTF-8',
            'From: ' . $cfg['from_email'],
        ];
        if (!empty($replyTo)) {
            $headers[] = 'Reply-To: ' . $replyTo;
        }

        $sent = @mail($to, $subject, $bodyHtml, implode("\r\n", $headers));
        if (!$sent) {
            $this->logMailToFile($to, $subject, $bodyHtml, $replyTo, "Native mail() failed");
        }
        return (bool)$sent;
    }

    private function logMailToFile(string $to, string $subject, string $bodyHtml, string $replyTo = '', string $note = ''): void
    {
        $logDir = AppConfig::storagePath() . '/logs';
        if (!is_dir($logDir)) {
            @mkdir($logDir, 0755, true);
        }

        $logPath = $logDir . '/mail.log';
        $entry = sprintf(
            "[%s] TO: %s | REPLY-TO: %s | SUBJECT: %s %s\nBODY:\n%s\n----------------------------------------\n",
            date('Y-m-d H:i:s'),
            $to,
            $replyTo ?: 'none',
            $subject,
            $note ? "({$note})" : '',
            $bodyHtml
        );
        @file_put_contents($logPath, $entry, FILE_APPEND | LOCK_EX);
    }
}
