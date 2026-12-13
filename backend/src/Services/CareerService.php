<?php

declare(strict_types=1);

namespace App\Services;

use App\Config\AppConfig;
use App\Config\Database;
use App\Exceptions\NotFoundException;
use App\Exceptions\ValidationException;
use App\Repositories\CareerRepository;
use App\Utils\Logger;
use App\Validators\JobApplicationValidator;
use PDO;

class CareerService
{
    private CareerRepository $careerRepo;
    private MailService $mailer;
    private PDO $pdo;

    public function __construct(
        ?CareerRepository $careerRepo = null,
        ?MailService $mailer = null,
        ?PDO $pdo = null
    ) {
        $this->careerRepo = $careerRepo ?? new CareerRepository();
        $this->mailer = $mailer ?? new MailService();
        $this->pdo = $pdo ?? Database::getConnection();
    }

    /**
     * Process inbound candidate application for an open career vacancy.
     */
    public function processApplication(array $rawInput, array $files, ?string $ipAddress = null): array
    {
        // 1. Validate inputs and uploaded CV
        $resumeFile = $files['resume'] ?? $files['cv'] ?? null;
        $validation = JobApplicationValidator::validate($rawInput, $resumeFile);
        $input = $validation['input'];
        $file = $validation['file'];

        $jobId = (int)$input['job_opening_id'];

        // 2. Verify target job opening is active and accepting applications
        $jobStmt = $this->pdo->prepare("SELECT id, title, sector, status, application_deadline
            FROM job_openings
            WHERE id = :id LIMIT 1");
        $jobStmt->execute(['id' => $jobId]);
        $job = $jobStmt->fetch();

        if (!$job || $job['status'] !== 'open') {
            throw new NotFoundException("This career opening is closed or no longer accepting applications.");
        }

        if (!empty($job['application_deadline']) && strtotime((string)$job['application_deadline']) < strtotime('today')) {
            throw new ValidationException([
                'job_opening_id' => ['The application deadline for this position has passed.']
            ]);
        }

        // 3. Ensure private secure directory exists outside public access
        $privateDir = AppConfig::storagePath() . '/private_uploads/resumes';
        if (!is_dir($privateDir)) {
            @mkdir($privateDir, 0750, true);
            // Protect with Apache deny rule
            @file_put_contents($privateDir . '/.htaccess', "Deny from all\nOptions -Indexes\n");
        }

        $destinationPath = $privateDir . '/' . $file['storage_name'];
        if (!@move_uploaded_file($file['tmp_path'], $destinationPath) && !@copy($file['tmp_path'], $destinationPath)) {
            throw new ValidationException([
                'resume' => ['Failed to securely store application resume on server.']
            ]);
        }

        // 4. Persist in database transaction
        $this->pdo->beginTransaction();
        try {
            $sql = "INSERT INTO job_applications (
                job_opening_id, first_name, last_name, email, phone,
                linkedin_url, cover_letter, private_resume_path, ip_address, status
            ) VALUES (
                :job_id, :first_name, :last_name, :email, :phone,
                :linkedin_url, :cover_letter, :resume_path, :ip_address, 'submitted'
            )";

            $stmt = $this->pdo->prepare($sql);
            $stmt->execute([
                'job_id'       => $jobId,
                'first_name'   => htmlspecialchars(trim((string)$input['first_name']), ENT_QUOTES, 'UTF-8'),
                'last_name'    => htmlspecialchars(trim((string)$input['last_name']), ENT_QUOTES, 'UTF-8'),
                'email'        => strtolower(trim((string)$input['email'])),
                'phone'        => !empty($input['phone']) ? htmlspecialchars(trim((string)$input['phone']), ENT_QUOTES, 'UTF-8') : null,
                'linkedin_url' => !empty($input['linkedin_url']) ? trim((string)$input['linkedin_url']) : null,
                'cover_letter' => !empty($input['cover_letter']) ? htmlspecialchars(trim((string)$input['cover_letter']), ENT_QUOTES, 'UTF-8') : null,
                'resume_path'  => $destinationPath,
                'ip_address'   => $ipAddress,
            ]);

            $applicationId = (int)$this->pdo->lastInsertId();
            $this->pdo->commit();
        } catch (\Throwable $e) {
            if ($this->pdo->inTransaction()) {
                $this->pdo->rollBack();
            }
            @unlink($destinationPath);
            Logger::error("Failed to commit job application: " . $e->getMessage());
            throw new \RuntimeException("Unable to record your application at this time. Please try again.");
        }

        // 5. Recoverable notification email to HR / Hiring team
        $emailSent = false;
        try {
            $mailCfg = AppConfig::mailConfig();
            $recipient = $mailCfg['careers_email'] ?? $mailCfg['admin_email'];
            $candidateName = $input['first_name'] . ' ' . $input['last_name'];
            $subject = "New Job Application #{$applicationId}: {$job['title']} — {$candidateName}";

            $body = "<h2>New Candidate Application #{$applicationId}</h2>"
                  . "<p><strong>Position:</strong> {$job['title']}</p>"
                  . "<p><strong>Candidate:</strong> {$candidateName}</p>"
                  . "<p><strong>Email:</strong> {$input['email']}</p>"
                  . "<p><strong>Phone:</strong> " . ($input['phone'] ?? 'N/A') . "</p>"
                  . "<p><strong>LinkedIn:</strong> " . ($input['linkedin_url'] ?? 'N/A') . "</p>"
                  . "<p><strong>CV Document:</strong> Saved securely to private storage ({$file['original_name']})</p>"
                  . "<hr><p><strong>Cover Letter:</strong></p><p>" . nl2br($input['cover_letter'] ?? 'None provided.') . "</p>";

            $emailSent = $this->mailer->send($recipient, $subject, $body, $input['email']);
        } catch (\Throwable $mailEx) {
            Logger::error("Application notification email failed for #{$applicationId}: " . $mailEx->getMessage());
        }

        return [
            'application_id' => $applicationId,
            'job_title'      => $job['title'],
            'message'        => 'Thank you! Your application and resume have been securely received. Our talent team will review your qualifications.',
            'email_sent'     => $emailSent,
        ];
    }
}
