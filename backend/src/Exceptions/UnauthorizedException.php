<?php

declare(strict_types=1);

namespace App\Exceptions;

class UnauthorizedException extends ApiException
{
    public function __construct(string $message = 'Unauthorized access.', array $details = [])
    {
        parent::__construct($message, 401, 'UNAUTHORIZED', $details);
    }
}
