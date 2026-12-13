<?php

declare(strict_types=1);

namespace App\Utils;

/**
 * Rich-Text HTML Sanitizer
 * Strips script tags, iframe, dangerous protocols (javascript:, data:), and event handlers
 * while preserving safe semantic formatting for CMS rich text content.
 */
class HtmlSanitizer
{
    private const ALLOWED_TAGS = '<p><br><hr><h1><h2><h3><h4><h5><h6><strong><b><em><i><u><s><blockquote><code><pre><ul><ol><li><a><img><table><thead><tbody><tr><th><td><figure><figcaption><div><span>';

    /**
     * Clean and sanitize HTML string.
     */
    public static function clean(?string $html): string
    {
        if ($html === null || trim($html) === '') {
            return '';
        }

        // 1. Remove dangerous blocks completely (tags and their inner contents)
        $html = preg_replace('#<script(.*?)>(.*?)</script>#is', '', $html);
        $html = preg_replace('#<iframe(.*?)>(.*?)</iframe>#is', '', $html);
        $html = preg_replace('#<style(.*?)>(.*?)</style>#is', '', $html);
        $html = preg_replace('#<object(.*?)>(.*?)</object>#is', '', $html);
        $html = preg_replace('#<embed(.*?)>(.*?)</embed>#is', '', $html);
        $html = preg_replace('#<applet(.*?)>(.*?)</applet>#is', '', $html);

        // 2. Strip all tags except allowed semantic tags
        $clean = strip_tags($html, self::ALLOWED_TAGS);

        // 3. Remove inline JavaScript event handlers (e.g. onclick, onerror, onload, onmouseover)
        $clean = preg_replace('#\s+on[a-z]+\s*=\s*(["\'])(.*?)\1#i', '', $clean);
        $clean = preg_replace('#\s+on[a-z]+\s*=\s*[^"\'>\s]+#i', '', $clean);

        // 4. Strip dangerous pseudo-protocols in href/src attributes (javascript:, vbscript:, data:text/html)
        $clean = preg_replace('#(href|src)\s*=\s*(["\'])\s*(javascript|vbscript|data):.*?\2#i', '$1="#"', $clean);
        $clean = preg_replace('#(href|src)\s*=\s*(javascript|vbscript|data):[^\s>]+#i', '$1="#"', $clean);

        return trim($clean);
    }
}
