<?php

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

use Modules\Cms\Http\Controllers\BlogController;
use Modules\Cms\Http\Controllers\PageController;

Route::get('about-us', [PageController::class, 'about_us'])->name('about-us');

// Route::get('our-clients', [PageController::class, 'our_clients'])->name('our-clients');

Route::get('/p/{slug}', [PageController::class, 'view'])->name('page.view');

// Blog routes
Route::get('/blogs', [BlogController::class, 'index'])->name('blogs.index');
Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('blogs.show');
