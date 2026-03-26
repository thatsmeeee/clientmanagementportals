<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard', [
            'stats' => [
                'total_clients' => \App\Models\Client::count(),
                'active_clients' => \App\Models\Client::where('status', 'Active')->count(),
                'total_services' => \App\Models\Service::count(),
                'active_services' => \App\Models\Service::where('is_active', true)->count(),
            ]
        ]);
    }
}
