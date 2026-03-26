<?php

namespace App\Http\Controllers;

use App\Http\Requests\ClientStoreRequest;
use App\Http\Requests\ClientUpdateRequest;
use App\Models\Client;
use App\Models\Service;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClientController extends Controller
{
    // Get all clients with filters n stuff
    public function index(Request $request)
    {
        $client_data = Client::query()
            ->with(['staff', 'services'])
            ->when($request->search, function ($query, $search) {
                $query->where('full_name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            })
            ->when($request->status, function ($query, $status) {
                $query->where('status', $status);
            })
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        $available_statuses = ['Lead', 'Active', 'Inactive'];

        return Inertia::render('Clients/Index', [
            'clients' => $client_data,
            'filters' => $request->only('search', 'status'),
            'statuses' => $available_statuses,
        ]);
    }

    // Show create client form
    public function create()
    {
        $staff_users = User::where('role', 'staff')->where('is_active', true)->get();
        $active_services = Service::where('is_active', true)->get();
        $client_statuses = ['Lead', 'Active', 'Inactive'];

        return Inertia::render('Clients/Create', [
            'staffUsers' => $staff_users,
            'services' => $active_services,
            'statuses' => $client_statuses,
        ]);
    }

    // Save new client to database
    public function store(ClientStoreRequest $request)
    {
        $validated_data = $request->validated();

        $new_client = Client::create([
            'full_name' => $validated_data['full_name'],
            'email' => $validated_data['email'],
            'phone' => $validated_data['phone'] ?? null,
            'company_name' => $validated_data['company_name'] ?? null,
            'status' => $validated_data['status'],
            'staff_user_id' => $validated_data['staff_user_id'] ?? null,
        ]);

        // Add services if any selected
        if (!empty($validated_data['services'])) {
            foreach ($validated_data['services'] as $service_id) {
                $new_client->services()->attach($service_id, ['status' => 'Pending']);
            }
        }

        return redirect()->route('clients.index')
            ->with('success', 'Client created successfully.');
    }

    // Show client details page
    public function show(Client $client)
    {
        $client->load(['staff', 'services' => function ($query) {
            $query->withPivot('status');
        }]);

        return Inertia::render('Clients/Show', [
            'client' => $client,
        ]);
    }

    // Edit client form - get data needed
    public function edit(Client $client)
    {
        $client->load('services');

        // Get staff users - could be optimized but works fine
        $staff_users = User::where('role', 'staff')->where('is_active', true)->get();
        $available_services = Service::where('is_active', true)->get();
        $status_options = ['Lead', 'Active', 'Inactive'];

        return Inertia::render('Clients/Edit', [
            'client' => $client,
            'staffUsers' => $staff_users,
            'services' => $available_services,
            'statuses' => $status_options,
        ]);
    }

    public function update(ClientUpdateRequest $request, Client $client)
    {
        $validated = $request->validated();

        $client->update([
            'full_name' => $validated['full_name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'company_name' => $validated['company_name'] ?? null,
            'status' => $validated['status'],
            'staff_user_id' => $validated['staff_user_id'] ?? null,
        ]);

        // Sync services
        if (isset($validated['services'])) {
            $syncData = [];
            foreach ($validated['services'] as $serviceId) {
                $syncData[$serviceId] = ['status' => 'Pending'];
            }
            $client->services()->sync($syncData);
        }

        return redirect()->route('clients.index')
            ->with('success', 'Client updated successfully.');
    }

    public function updateServiceStatus(Request $request, Client $client, Service $service)
    {
        $validated = $request->validate([
            'status' => 'required|in:Pending,In Progress,Completed',
        ]);

        $client->services()->updateExistingPivot($service->id, [
            'status' => $validated['status'],
        ]);

        return back()->with('success', 'Service status updated successfully.');
    }

    public function removeService(Client $client, Service $service)
    {
        $client->services()->detach($service->id);

        return back()->with('success', 'Service removed from client successfully.');
    }
}
