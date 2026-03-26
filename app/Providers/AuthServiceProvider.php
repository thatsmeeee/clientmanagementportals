<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Gate;

class AuthServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        Gate::before(function ($user, $ability) {
            if ($user->isAdmin()) {
                return true;
            }
        });

        Gate::define('manage-users', function ($user) {
            return $user->isAdmin();
        });

        Gate::define('manage-services', function ($user) {
            return $user->isAdmin() || $user->isManager();
        });

        Gate::define('import-clients', function ($user) {
            return $user->isAdmin() || $user->isManager();
        });

        Gate::define('manage-clients', function ($user) {
            return $user->isAdmin() || $user->isManager() || $user->isStaff();
        });
    }
}
