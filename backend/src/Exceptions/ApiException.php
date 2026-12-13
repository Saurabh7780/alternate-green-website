<?php

declare(strict_types=1);

namespace App\Exceptions;

use Exception;

/**
 * Base Application API Exception
 */
class ApiException extends Exception
{
    protected string $errorCode;
    protected array $details;

    public function __construct(
        string $message = 'An unexpected error occurred.',
        int $statusCode = 500,
        string $errorCode = 'INTERNAL_ERROR',
        array $details = []
    ) {
        parent::__construct($message, $statusCode);
        $this->errorCode = $errorCode;
        $this->details = $details;
    }

    public function getErrorCode(): string
    {
        return $this->errorCode;
    }

    public function getDetails(): array
    {
        return $this->details;
    }
}
