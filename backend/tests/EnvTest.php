<?php

declare(strict_types=1);

namespace App\Tests;

use App\Config\Env;

class EnvTest
{
    public static function run(): void
    {
        // Test default value
        assert(Env::get('NON_EXISTENT_KEY_123', 'default_val') === 'default_val', 'Env default fallback failed');

        // Test boolean casting
        $_ENV['TEST_BOOL_TRUE'] = 'true';
        $_ENV['TEST_BOOL_FALSE'] = 'false';
        assert(Env::get('TEST_BOOL_TRUE') === true, 'Env true cast failed');
        assert(Env::get('TEST_BOOL_FALSE') === false, 'Env false cast failed');

        // Test null casting
        $_ENV['TEST_NULL_VAL'] = 'null';
        assert(Env::get('TEST_NULL_VAL') === null, 'Env null cast failed');

        echo "  [PASS] EnvTest: Environment parsing & type-casting validated.\n";
    }
}
