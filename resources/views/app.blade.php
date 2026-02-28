<!---
Site: Sham Media
Created At: 02-02-2026
Developed By: Hadi Hilal
--->
<!DOCTYPE html>
<html lang="{{ app()->getLocale() }}" dir="{{app()->getLocale() == 'ar' ? 'rtl' :'ltr'}}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="robots" content="index, follow"/>

    @php
        $seo = \Modules\Base\Models\Seo::pluck('value', 'key');
        $settings = \Modules\Base\Models\Settings::pluck('value', 'key');
    @endphp
    <meta name="author" content="{{ $seo->get('website_name') }}">
    <meta name="theme-color" content="#cc3333"/>

    <title inertia>{{ $page['props']['meta']['title'] ?? $seo->get('website_name') }}</title>
    <meta name="description" content="{{ $page['props']['meta']['description'] ?? $seo->get('website_desc') }}">

    <link rel="canonical" href="{{ $page['props']['meta']['canonical'] ?? url()->current() }}">

    <meta property="og:title" content="{{ $page['props']['meta']['og']['title'] ?? $seo->get('website_name') }}">
    <meta property="og:description"
          content="{{ $page['props']['meta']['og']['description'] ?? $seo->get('website_desc') }}">
    <meta property="og:image"
          content="{{ asset('storage/' . ($page['props']['meta']['og']['image'] ?? $settings->get('meta_img'))) }}">

    <meta name="twitter:title" content="{{ $page['props']['meta']['twitter']['title'] ?? $seo->get('website_name') }}">
    <meta name="twitter:description"
          content="{{ $page['props']['meta']['twitter']['description'] ?? $seo->get('website_desc') }}">
    <meta name="twitter:image"
          content="{{ asset('storage/' . ($page['props']['meta']['twitter']['image'] ?? $settings->get('meta_img'))) }}">

    <link rel="alternate" hreflang="en" href="{{ url('en') }}"/>
    <link rel="alternate" hreflang="ar" href="{{ url('ar') }}"/>
    <link rel="alternate" hreflang="x-default" href="{{ url('/') }}"/>

    <link rel="icon" type="image/png" href="{{ asset('images/favicon/favicon-96x96.png') }}" sizes="96x96"/>
    <link rel="icon" type="image/svg+xml" href="{{ asset('images/favicon/favicon.svg') }}"/>
    <link rel="shortcut icon" href="{{ asset('images/favicon/favicon.ico') }}"/>
    <link rel="apple-touch-icon" sizes="180x180" href="{{ asset('images/favicon/apple-touch-icon.png') }}"/>

    <!-- Swiper (CDN) -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css">
    <script defer src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>

    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @routes
    @inertiaHead


    <link rel="stylesheet" href="{{asset('site/css/style.css')}}">
      <link rel="stylesheet" href="{{asset('site/css/responsive.css')}}">
        <style>
        @theme {
            --theme-color-primary: #cc3333;
            --theme-color-primary-strong: #cc4444;
            --theme-color-primary-hover: #e04444;
            --theme-color-primary-rgb: 204, 51, 51;
            --theme-color-accent: #ffe5d9;
            --theme-color-surface: #ffffff;
            --theme-color-surface-muted: #f5f5f5;
            --theme-color-surface-soft: #f5f7fa;
            --theme-color-surface-elevated: #f9f9f9;
            --theme-color-text: #111111;
            --theme-color-text-strong: #2b2b2b;
            --theme-color-text-muted: #646464;
            --theme-color-text-subtle: #6c757d;
            --theme-color-border: #e5e7eb;
            --theme-color-inverse: #ffffff;
            --theme-color-inverse-rgb: 255, 255, 255;
            --theme-color-overlay-rgb: 0, 0, 0;
            --theme-brand-facebook: #1877F2;
            --theme-brand-telegram: #24A1DE;
            --theme-brand-instagram-1: #fdf497;
            --theme-brand-instagram-2: #fd5949;
            --theme-brand-instagram-3: #d6249f;
            --theme-brand-instagram-4: #285AEB;
        }
        :root {
            --theme-color-primary: #cc3333;
            --theme-color-primary-strong: #cc4444;
            --theme-color-primary-hover: #e04444;
            --theme-color-primary-rgb: 204, 51, 51;
            --theme-color-accent: #ffe5d9;
            --theme-color-surface: #ffffff;
            --theme-color-surface-muted: #f5f5f5;
            --theme-color-surface-soft: #f5f7fa;
            --theme-color-surface-elevated: #f9f9f9;
            --theme-color-text: #111111;
            --theme-color-text-strong: #2b2b2b;
            --theme-color-text-muted: #646464;
            --theme-color-text-subtle: #6c757d;
            --theme-color-border: #e5e7eb;
            --theme-color-inverse: #ffffff;
            --theme-color-inverse-rgb: 255, 255, 255;
            --theme-color-overlay-rgb: 0, 0, 0;
            --theme-brand-facebook: #1877F2;
            --theme-brand-telegram: #24A1DE;
            --theme-brand-instagram-1: #fdf497;
            --theme-brand-instagram-2: #fd5949;
            --theme-brand-instagram-3: #d6249f;
            --theme-brand-instagram-4: #285AEB;
        }

            @font-face {
                font-family: 'Madani';
                src: url('{{ asset("fonts/MADANI ARABIC EXTRA LIGHT.TTF") }}') format('truetype');
                font-weight: 300; /* light */
                font-style: normal;
            }

            @font-face {
                font-family: 'Madani';
                src: url('{{ asset("fonts/MADANI ARABIC MEDIUM.TTF") }}') format('truetype');
                font-weight: 400;
                font-style: normal;
            }

            @font-face {
                font-family: 'Madani';
                src: url('{{ asset("fonts/MADANI ARABIC BOLD.TTF") }}') format('truetype');
                font-weight: 700;
                font-style: normal;
            }
    </style>

    @if(app()->getLocale() === "ar")
        <style>
            body {
                font-family: 'Madani', sans-serif;
            }
        </style>
        <link rel="stylesheet" href="{{asset('site/css/rtl.css')}}">
    @endif

    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css">
    {!! $settings->get('header_scripts') !!}
</head>
<body class="{{ app()->getLocale() == 'ar' ? 'rtl' : '' }}">
@inertia

@php
    $appLogoUrl = asset('images/logo.png');

@endphp
<script>
    window.APP_LOGO = "{{$appLogoUrl}}";
</script>
<script src="{{asset('site/js/jquery/jquery-3.5.1.min.js')}}"></script>
<script src="{{asset('site/js/bootstrap/popper.min.js')}}"></script>
<script src="{{ asset('site/js/bootstrap/bootstrap.min.js') }}"></script>
<script src="{{ asset('site/js/plugins/plugins.min.js') }}"></script>
<script src="{{ asset('site/js/active.js') }}"></script>

<script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "{{env('APP_NAME')}}",
      "url": "{{env('APP_URL')}}",
      "logo": "{{$appLogoUrl}}"
    }
</script>
<script>
    @if (session('success'))
    toastr.success('{{ session('success') }}');
    @elseif (session('error'))
    toastr.error('{{ session('error') }}');
    @elseif(session('status'))
    toastr.info('{{ session('status') }}');
    @endif
    @if ($errors->any())
    @foreach ($errors->all() as $error)
    toastr.error('{{ $error }}');
    @endforeach
    @endif
</script>

{!! $settings->get('body_scripts') !!}
</body>
</html>
