<?php

namespace App\Http\Controllers;

use App\Imports\ClientsImport;
use App\Jobs\ImportClientsJob;
use App\Models\Import;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ClientImportController extends Controller
{
    public function create()
    {
        return Inertia::render('Clients/Import');
    }

    public function store(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:csv,xlsx,xls|max:10240', // 10MB max
        ]);

        try {
            $file = $request->file('file');
            $filename = time() . '_' . $file->getClientOriginalName();
            
            // Store the file
            $path = $file->storeAs('imports', $filename, 'local');

            // Create import record with Queued status
            $import = Import::create([
                'filename' => $filename,
                'status' => 'Queued',
                'imported_count' => 0,
                'skipped_count' => 0,
                'errors' => [],
                'started_by' => auth()->id(),
            ]);

            // Dispatch the import job
            ImportClientsJob::dispatch($import, $path);

            return redirect()->route('clients.index')
                ->with('import_queued', [
                    'import_id' => $import->id,
                    'filename' => $filename,
                ])
                ->with('success', 'Import has been queued and will start processing shortly!');

        } catch (\Exception $e) {
            return back()->with('error', 'Import failed: ' . $e->getMessage());
        }
    }

    public function status(Import $import)
    {
        return response()->json($import);
    }
}
