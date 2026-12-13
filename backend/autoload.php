<?php

declare(strict_types=1);

/**
 * Alternate Green Native PSR-4 Autoloader
 * Provides zero-dependency autoloading when Composer vendor/ is not yet generated.
 */
spl_autoload_register(static function (string $class): void {
    $prefixes = [
        'PHPMailer\\PHPMailer\\' => __DIR__ . '/vendor/phpmailer/phpmailer/src/',
        'Database\\Seeders\\'    => __DIR__ . '/database/seeders/',
        'App\\Tests\\'           => __DIR__ . '/tests/',
        'App\\'                  => __DIR__ . '/src/',
    ];

    foreach ($prefixes as $prefix => $baseDir) {
        $len = strlen($prefix);
        if (strncmp($prefix, $class, $len) !== 0) {
            continue;
        }

        $relativeClass = substr($class, $len);
        $file = $baseDir . str_replace('\\', '/', $relativeClass) . '.php';

        if (file_exists($file)) {
            require_once $file;
            return;
        }
    }
});
