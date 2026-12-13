<?php

declare(strict_types=1);

namespace App\Validators;

use App\Exceptions\ValidationException;

class ContactValidator
{
    public const ALLOWED_FIELDS = [
        'name',
        'email',
        'phone',
        'organization',
        'service_interest',
        'message',
        'website_url', // Hidden spam honeypot
    ];

    public static function validate(array $data): array
    {
        // 1. Strict field whitelisting: Reject unapproved/unexpected fields
        $unexpected = [];
        foreach (array_keys($data) as $key) {
            if (!in_array($key, self::ALLOWED_FIELDS, true)) {
                $unexpected[] = $key;
            }
        }

        if (!empty($unexpected)) {
            $unapprovedList = implode(', ', $unexpected);
            $msg = "Unapproved field(s) submitted: {$unapprovedList}. Only standard contact fields are accepted.";
            throw new ValidationException(['fields' => [$msg]], $msg);
        }

        // 2. Validation rules for all accepted fields
        $rules = [
            'name'             => 'required|string|min:2|max:100',
            'email'            => 'required|email|max:255',
            'phone'            => 'string|max:50',
            'organization'     => 'string|max:150',
            'service_interest' => 'string|max:100',
            'message'          => 'required|string|min:10|max:3000',
            'website_url'      => 'honeypot', // Hidden honeypot field
        ];

        return Validator::make($data, $rules)->validate();
    }
}
