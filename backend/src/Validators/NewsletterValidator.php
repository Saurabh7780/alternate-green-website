<?php

declare(strict_types=1);

namespace App\Validators;

class NewsletterValidator
{
    public static function validate(array $data): array
    {
        $rules = [
            'email'       => 'required|email|max:255',
            'source_page' => 'string|max:100',
            'website_url' => 'honeypot',
        ];

        return Validator::make($data, $rules)->validate();
    }
}
