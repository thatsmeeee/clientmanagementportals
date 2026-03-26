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
    public function index(Request $request)
    {
        $clients = Client::query()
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

        $statuses = ['Lead', 'Active', 'Inactive'];

        return Inertia::render('Clients/Index', [
            'clients' => $clients,
            'filters' => $request->only('search', 'status'),
            'statuses' => $statuses,
        ]);
    }

    public function create()
    {
        $staffUsers = User::where('role', 'staff')->where('is_active', true)->get();
        $services = Service::where('is_active', true)->get();
        $statuses = ['Lead', 'Active', 'Inactive'];

        return Inertia::render('Clients/Create', [
            'staffUsers' => $staffUsers,
            'services' => $services,
            'statuses' => $statuses,
        ]);
    }

    public function store(ClientStoreRequest $request)
    {
        $validated = $request->validated();

        $client = Client::create([
            'full_name' => $validated['full_name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'company_name' => $validated['company_name'] ?? null,
            'status' => $validated['status'],
            'staff_user_id' => $validated['staff_user_id'] ?? null,
        ]);

        // Attach services if provided
        if (!empty($validated['services'])) {
            foreach ($validated['services'] as $serviceId) {
                $client->services()->attach($serviceId, ['status' => 'Pending']);
            }
        }

        return redirect()->route('clients.index')
            ->with('success', 'Client created successfully.');
    }

    public function show(Client $client)
    {
        $client->load(['staff', 'services' => function ($query) {
            $query->withPivot('status');
        }]);

        return Inertia::render('Clients/Show', [
            'client' => $client,
        ]);
    }

    public function edit(Client $client)
    {
        $client->load('services');

        $staffUsers = User::where('role', 'staff')->where('is_active', true)->get();
        $services = Service::where('is_active', true)->get();
        $statuses = ['Lead', 'Active', 'Inactive'];

        return Inertia::render('Clients/Edit', [
            'client' => $client,
            'staffUsers' => $staffUsers,
            'services' => $services,
            'statuses' => $statuses,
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
