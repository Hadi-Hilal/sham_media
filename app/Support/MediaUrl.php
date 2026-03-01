<?php

namespace App\Support;

class MediaUrl
{
    public static function fromStorage(?string $path, ?string $fallback = 'images/blank.png'): ?string
    {
        $path = trim((string) $path);

        if ($path === '' || strtolower($path) === 'null') {
            return self::fallbackUrl($fallback);
        }

        if (str_starts_with($path, 'data:') || str_starts_with($path, '//')) {
            return $path;
        }

        if (filter_var($path, FILTER_VALIDATE_URL)) {
            return $path;
        }

        $normalizedPath = ltrim(str_replace('\\', '/', $path), '/');

        if (str_starts_with($normalizedPath, 'storage/')) {
            return asset($normalizedPath);
        }

        if (
            str_starts_with($normalizedPath, 'images/')
            || str_starts_with($normalizedPath, 'build/')
            || str_starts_with($normalizedPath, 'site/')
            || str_starts_with($normalizedPath, 'admin/')
        ) {
            return asset($normalizedPath);
        }

        return asset('storage/'.$normalizedPath);
    }

    private static function fallbackUrl(?string $fallback): ?string
    {
        if (! $fallback) {
            return null;
        }

        return asset(ltrim($fallback, '/'));
    }
}
