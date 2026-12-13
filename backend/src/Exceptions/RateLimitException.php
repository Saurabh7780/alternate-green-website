<?php

declare(strict_types=1);

namespace App\Exceptions;

class RateLimitException extends ApiException
{
    private int $retryAfterSeconds;

    public function __construct(int $retryAfterSeconds = 60, string $message = 'Too many requests. Please slow down.')
    {
        $this->retryAfterSeconds = $retryAfterSeconds;
        parent::__construct($message, 429, 'RATE_LIMIT_EXCEEDED', ['retry_after_seconds' => $retryAfterSeconds]);
    }

    public function getRetryAfter(): int
    {
        return $this->retryAfterSeconds;
    }
}
