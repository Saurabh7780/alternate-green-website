<?php
declare(strict_types=1);

$dir = new RecursiveDirectoryIterator(__DIR__ . '/..');
$iter = new RecursiveIteratorIterator($dir);
$phpFiles = new RegexIterator($iter, '/^.+\.php$/i', RecursiveRegexIterator::GET_MATCH);

$count = 0;
$errors = 0;
$phpBinary = PHP_BINARY;

echo "Linting all non-vendor PHP files with {$phpBinary}...\n";

foreach ($phpFiles as $file) {
    $filePath = $file[0];
    if (str_contains($filePath, 'vendor')) {
        continue;
    }
    $count++;
    $output = [];
    $returnVar = 0;
    exec("\"{$phpBinary}\" -l \"{$filePath}\"", $output, $returnVar);
    if ($returnVar !== 0) {
        $errors++;
        echo "  [FAIL] {$filePath}: " . implode(' ', $output) . "\n";
    }
}

echo "Completed: {$count} files checked. Syntax errors found: {$errors}\n";
exit($errors > 0 ? 1 : 0);
