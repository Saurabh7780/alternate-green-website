<?php

declare(strict_types=1);

namespace App\Validators;

use App\Exceptions\ValidationException;

class JobApplicationValidator
{
    public const ALLOWED_FIELDS = [
        'job_opening_id',
        'first_name',
        'last_name',
        'name',
        'email',
        'phone',
        'linkedin_url',
        'cover_letter',
        'website_url', // Spam honeypot
    ];

    public static function validate(array $data, ?array $file = null): array
    {
        // 1. Strict field whitelisting
        $unexpected = [];
        foreach (array_keys($data) as $key) {
            if (!in_array($key, self::ALLOWED_FIELDS, true)) {
                $unexpected[] = $key;
            }
        }

        if (!empty($unexpected)) {
            $unapprovedList = implode(', ', $unexpected);
            throw new ValidationException([
                'fields' => ["Unapproved field(s) submitted: {$unapprovedList}."]
            ]);
        }

        // Support single "name" field if first_name / last_name are omitted
        if (empty($data['first_name']) && !empty($data['name'])) {
            $parts = explode(' ', trim((string)$data['name']), 2);
            $data['first_name'] = $parts[0];
            $data['last_name'] = $parts[1] ?? 'Applicant';
        }

        $rules = [
            'job_opening_id' => 'required|numeric',
            'first_name'     => 'required|string|min:2|max:100',
            'last_name'      => 'required|string|min:1|max:100',
            'email'          => 'required|email|max:255',
            'phone'          => 'string|max:50',
            'linkedin_url'   => 'string|max:255',
            'cover_letter'   => 'string|max:5000',
            'website_url'    => 'honeypot',
        ];

        $validated = Validator::make($data, $rules)->validate();

        // 2. Validate uploaded resume file
        if (!$file || empty($file['tmp_name'])) {
            throw new ValidationException([
                'resume' => ['A resume / CV document (PDF, DOC, or DOCX up to 5MB) is required.']
            ]);
        }

        $validatedFile = FileValidator::validate($file, FileValidator::RESUME_ALLOWED_MIMES, 5242880);

        return [
            'input' => $validated,
            'file'  => $validatedFile,
        ];
    }
}
