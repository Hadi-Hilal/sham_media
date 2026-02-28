<?php

use Illuminate\Support\Facades\Route;
use Modules\Base\Http\Controllers\SitemapController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application.
|
*/

// Sitemap route - must be registered early to bypass Inertia middleware
Route::get('/sitemap.xml', [SitemapController::class, 'index'])
    ->name('sitemap')
    ->middleware('web')
    ->withoutMiddleware([\App\Http\Middleware\HandleInertiaRequests::class]);
