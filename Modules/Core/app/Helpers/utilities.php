<?php

use Stichoza\GoogleTranslate\Exceptions\LargeTextException;
use Stichoza\GoogleTranslate\Exceptions\RateLimitException;
use Stichoza\GoogleTranslate\Exceptions\TranslationRequestException;
use Stichoza\GoogleTranslate\GoogleTranslate;

if (! function_exists('autoGoogleTranslator')) {
    /**
     * @throws LargeTextException
     * @throws RateLimitException
     * @throws TranslationRequestException
     */
    function autoGoogleTranslator(string $targetLang, string $content, ?string $sourceLang = null)
    {
        $translator = new GoogleTranslate;

        if ($sourceLang) {
            $translator->setSource($sourceLang);
        }

        return $translator->setTarget($targetLang)->translate($content);
    }

}

if (! function_exists('otherLangs')) {
    function otherLangs()
    {
        $locale = app()->getLocale();

        return array_keys(array_filter(
            config('laravellocalization.supportedLocales'),
            function ($value, $key) use ($locale) {
                return $key != $locale;
            },
            ARRAY_FILTER_USE_BOTH
        ));
    }

}
