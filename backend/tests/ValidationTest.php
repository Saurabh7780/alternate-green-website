<?php

declare(strict_types=1);

namespace App\Tests;

use App\Exceptions\ValidationException;
use App\Validators\ContactValidator;
use App\Validators\NewsletterValidator;

class ValidationTest
{
    public static function run(): void
    {
        // 1. Newsletter validation (valid email)
        $validSub = NewsletterValidator::validate(['email' => 'valid.auditor@domain.com']);
        assert($validSub['email'] === 'valid.auditor@domain.com', 'Valid newsletter email failed');

        // 2. Newsletter validation (invalid email)
        $caughtInvalid = false;
        try {
            NewsletterValidator::validate(['email' => 'not-an-email']);
        } catch (ValidationException $e) {
            $caughtInvalid = true;
            assert(isset($e->getDetails()['fields']['email']), 'Missing email field error in ValidationException');
        }
        assert($caughtInvalid, 'Invalid email failed to trigger ValidationException');

        // 3. Honeypot anti-spam check
        $caughtSpam = false;
        try {
            NewsletterValidator::validate([
                'email'       => 'spammer@bot.com',
                'website_url' => 'https://spam-bot.xyz',
            ]);
        } catch (ValidationException $e) {
            $caughtSpam = true;
        }
        assert($caughtSpam, 'Honeypot failed to catch spam submission');

        // 4. Contact validation (missing message)
        $caughtContact = false;
        try {
            ContactValidator::validate([
                'name'  => 'John Doe',
                'email' => 'john@doe.com',
            ]);
        } catch (ValidationException $e) {
            $caughtContact = true;
            assert(isset($e->getDetails()['fields']['message']), 'Missing message field error');
        }
        assert($caughtContact, 'Contact validator failed on missing required fields');

        // 5. File Validation tests
        $tmpFile = tempnam(sys_get_temp_dir(), 'test_cv_');
        file_put_contents($tmpFile, "%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF");

        // Valid PDF upload simulation
        $validatedFile = \App\Validators\FileValidator::validate([
            'error'    => UPLOAD_ERR_OK,
            'tmp_name' => $tmpFile,
            'name'     => 'candidate_resume.pdf',
            'size'     => filesize($tmpFile),
        ]);
        assert($validatedFile['mime_type'] === 'application/pdf', 'Valid PDF MIME type must be detected');
        assert(str_ends_with($validatedFile['storage_name'], '.pdf'), 'Generated storage name must preserve extension');

        // Disguised script/executable simulation
        $tmpFake = tempnam(sys_get_temp_dir(), 'test_fake_');
        file_put_contents($tmpFake, "<?php echo 'malicious shell'; ?>");

        $caughtDisguised = false;
        try {
            \App\Validators\FileValidator::validate([
                'error'    => UPLOAD_ERR_OK,
                'tmp_name' => $tmpFake,
                'name'     => 'malicious.pdf',
                'size'     => filesize($tmpFake),
            ]);
        } catch (ValidationException $e) {
            $caughtDisguised = true;
        }
        assert($caughtDisguised, 'Disguised PHP file disguised as PDF must be rejected');

        @unlink($tmpFile);
        @unlink($tmpFake);

        echo "  [PASS] ValidationTest: Input validation, honeypot defense, file security & error dictionaries validated.\n";
    }
}
