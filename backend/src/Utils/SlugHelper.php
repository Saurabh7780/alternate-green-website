<?php

declare(strict_types=1);

namespace App\Utils;

use PDO;

/**
 * URL Slug Normalization & Uniqueness Utility
 */
class SlugHelper
{
    /**
     * Convert arbitrary string into a URL-friendly slug.
     */
    public static function slugify(string $text): string
    {
        // 1. Replace non-letter or digits with hyphen
        $slug = preg_replace('~[^\pL\d]+~u', '-', $text);

        // 2. Transliterate if possible
        if (function_exists('iconv')) {
            $slug = iconv('utf-8', 'us-ascii//TRANSLIT//IGNORE', $slug) ?: $slug;
        }

        // 3. Remove unwanted characters
        $slug = preg_replace('~[^-\w]+~', '', $slug);

        // 4. Trim hyphens
        $slug = trim($slug, '-');

        // 5. Remove duplicate hyphens
        $slug = preg_replace('~-+~', '-', $slug);

        // 6. Lowercase
        $slug = strtolower($slug);

        return !empty($slug) ? $slug : 'item-' . bin2hex(random_bytes(4));
    }

    /**
     * Check if a slug is already taken in the specified table.
     */
    public static function isUnique(PDO $pdo, string $table, string $slug, ?int $ignoreId = null): bool
    {
        $sql = "SELECT id FROM `{$table}` WHERE `slug` = :slug";
        $params = ['slug' => $slug];

        if ($ignoreId !== null) {
            $sql .= " AND `id` != :ignore_id";
            $params['ignore_id'] = $ignoreId;
        }

        $sql .= " LIMIT 1";

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);

        return $stmt->fetchColumn() === false;
    }

    /**
     * Ensure a slug is unique by appending -2, -3, etc. if collision occurs.
     */
    public static function makeUnique(PDO $pdo, string $table, string $baseText, ?int $ignoreId = null): string
    {
        $baseSlug = self::slugify($baseText);
        $candidate = $baseSlug;
        $counter = 1;

        while (!self::isUnique($pdo, $table, $candidate, $ignoreId)) {
            $counter++;
            $candidate = "{$baseSlug}-{$counter}";
        }

        return $candidate;
    }
}
