<?php

declare(strict_types=1);

namespace App\Exceptions;

class ValidationException extends ApiException
{
    public function __construct(array $validationErrors, string $message = 'Validation failed.')
    {
        parent::__construct($message, 422, 'VALIDATION_ERROR', ['fields' => $validationErrors]);
    }
}
