<?php

namespace App\Http\Controllers;

use App\Http\Requests\ServiceStoreRequest;
use App\Http\Requests\ServiceUpdateRequest;
use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ServiceController extends Controller
{
    // List all services with search
    public function index(Request $request)
    {
        $services_list = Service::query()
            ->when($request->search, function ($query, $search_term) {
                $query->where('name', 'like', "%{$search_term}%")
                    ->orWhere('description', 'like', "%{$search_term}%");
            })
            ->when($request->status, function ($query, $status_filter) {
                $query->where('is_active', $status_filter === 'active');
            })
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return Inertia::render('Services/Index', [
            'services' => $services_list,
            'filters' => $request->only('search', 'status'),
        ]);
    }

    // Create new service form
    public function create()
    {
        return Inertia::render('Services/Create');
    }

    // Store the service
    public function store(ServiceStoreRequest $request)
    {
        $service_data = $request->validated();

        Service::create($service_data);

        return redirect()->route('services.index')
            ->with('success', 'Service created successfully.');
    }

    public function edit(Service $service)
    {
        return Inertia::render('Services/Edit', [
            'service' => $service,
        ]);
    }

    // Update service info
    public function update(ServiceUpdateRequest $request, Service $service)
    {
        $validated_data = $request->validated();

        $service->update($validated_data);

        return redirect()->route('services.index')
            ->with('success', 'Service updated successfully.');
    }

    // Toggle service active/inactive
    public function toggleStatus(Service $service)
    {
        $service->update([
            'is_active' => !$service->is_active,
        ]);

        $status_text = $service->is_active ? 'activated' : 'deactivated';
        
        return back()->with('success', "Service {$status_text} successfully.");
    }
}
