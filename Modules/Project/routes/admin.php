<?php

use Illuminate\Support\Facades\Route;
use Modules\Project\Http\Controllers\Admin\ProjectController;

Route::middleware('can:Project Management')->group(function () {
    Route::delete('projects/deleteMulti', [ProjectController::class, 'deleteMulti'])->name('projects.deleteMulti');
    Route::resource('projects', ProjectController::class)->except(['destroy', 'show']);
});
