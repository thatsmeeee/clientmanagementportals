<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Health check endpoint (no auth required)
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
        'service' => 'Client Management Portal'
    ]);
});

Route::get('/', function () {
    return auth()->check() ? redirect()->route('dashboard') : redirect()->route('login');
});

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // User Management (Admin only)
    Route::middleware('role:admin')->group(function () {
        Route::resource('users', \App\Http\Controllers\UserController::class);
        Route::patch('/users/{user}/toggle-status', [\App\Http\Controllers\UserController::class, 'toggleStatus'])->name('users.toggle-status');
    });

    // Services (Admin & Manager)
    Route::middleware('role:admin|manager')->group(function () {
        Route::resource('services', \App\Http\Controllers\ServiceController::class);
        Route::patch('/services/{service}/toggle-status', [\App\Http\Controllers\ServiceController::class, 'toggleStatus'])->name('services.toggle-status');
    });

    // Clients (All authenticated users)
    Route::middleware(['auth'])->group(function () {
        Route::resource('clients', \App\Http\Controllers\ClientController::class);
        Route::patch('/clients/{client}/services/{service}/status', [\App\Http\Controllers\ClientController::class, 'updateServiceStatus'])->name('clients.services.update-status');
        Route::delete('/clients/{client}/services/{service}', [\App\Http\Controllers\ClientController::class, 'removeService'])->name('clients.services.remove');
        
        // Client Import
        Route::get('/clients/import', [\App\Http\Controllers\ClientImportController::class, 'create'])->name('clients.import.create');
        Route::post('/clients/import', [\App\Http\Controllers\ClientImportController::class, 'store'])->name('clients.import.store');
        Route::get('/imports/{import}/status', [\App\Http\Controllers\ClientImportController::class, 'status'])->name('imports.status');
    });
});

require __DIR__.'/auth.php';
