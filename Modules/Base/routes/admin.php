<?php

use Illuminate\Support\Facades\Route;
use Modules\Base\Http\Controllers\Admin\BranchController;
use Modules\Base\Http\Controllers\Admin\ClientCategoryController;
use Modules\Base\Http\Controllers\Admin\ClientController;
use Modules\Base\Http\Controllers\Admin\FaqController;
use Modules\Base\Http\Controllers\Admin\FileManager;
use Modules\Base\Http\Controllers\Admin\LogController;
use Modules\Base\Http\Controllers\Admin\SeoController;
use Modules\Base\Http\Controllers\Admin\SettingsController;
use UniSharp\LaravelFilemanager\Lfm;

// Group for Settings Management
Route::middleware('can:Settings Management')->group(function () {
    Route::resource('settings', SettingsController::class)->only(['index', 'store']);
    Route::resource('seo', SeoController::class)->only(['index', 'store']);

    Route::delete('branches', [BranchController::class, 'deleteMulti'])->name('branches.deleteMulti');
    Route::resource('branches', BranchController::class)->except(['show', 'destroy']);

    Route::delete('clients', [ClientController::class, 'deleteMulti'])->name('clients.deleteMulti');
    Route::resource('clients', ClientController::class)->except(['show', 'destroy']);

    Route::delete('client_categories', [ClientCategoryController::class, 'deleteMulti'])
        ->name('client_categories.deleteMulti');
    Route::resource('client_categories', ClientCategoryController::class)
        ->parameters(['client_categories' => 'client_category'])
        ->names('client_categories')
        ->except(['show', 'destroy']);

    Route::delete('faqs', [FaqController::class, 'deleteMulti'])->name('faqs.deleteMulti');
    Route::resource('faqs', FaqController::class)->except(['show', 'destroy']);
});

// Group for Logs Management
Route::middleware('can:Logs Management')->group(function () {
    Route::delete('logs/deleteMulti', [LogController::class, 'deleteMulti'])->name('logs.deleteMulti');
    Route::resource('logs', LogController::class)->only(['index', 'show']);
});

Route::get('filemanager', [FileManager::class, 'index'])->name('filemanager.index');

Route::group(['prefix' => 'laravel-filemanager', 'middleware' => ['can:Media Management']], function () {
    Lfm::routes();
});
