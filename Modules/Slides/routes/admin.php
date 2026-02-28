<?php

use Illuminate\Support\Facades\Route;
use Modules\Slides\Http\Controllers\Admin\SlideController;

Route::middleware('can:CMS Management')->group(function () {
    Route::delete('slides/deleteMulti', [SlideController::class, 'deleteMulti'])->name('slides.deleteMulti');
    Route::resource('slides', SlideController::class)->except(['destroy', 'show']);
});
