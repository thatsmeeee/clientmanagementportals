<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create admin users (3 admins)
        User::factory(3)->create([
            'role' => 'admin',
            'is_active' => true,
        ]);

        // Create manager users (3 managers)
        User::factory(3)->create([
            'role' => 'manager',
            'is_active' => true,
        ]);

        // Create staff users (9 staff users - total 15 users)
        User::factory(9)->create([
            'role' => 'staff',
            'is_active' => true,
        ]);

        // Create services (15 services)
        \App\Models\Service::factory(15)->create();

        // Create clients (15 clients)
        \App\Models\Client::factory(15)->create();
    }
}
