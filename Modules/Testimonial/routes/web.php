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

use Modules\Testimonial\Http\Controllers\TestimonialController;

Route::get('/testimonials', [TestimonialController::class, 'index'])->name('testimonials.index');
Route::get('/rate-us', [TestimonialController::class, 'rateUs'])->name('testimonials.rate-us');
