<?php

namespace App\Jobs;

use App\Imports\ClientsImport;
use App\Models\Import;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Storage;
use Maatwebsite\Excel\Facades\Excel;

class ImportClientsJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $tries = 3;
    public $backoff = [30, 60, 120];

    public function __construct(
        private Import $import,
        private string $filePath
    ) {}

    public function handle(): void
    {
        try {
            // Update status to Processing
            $this->import->update(['status' => 'Processing']);

            // Process the import
            $clientsImport = new ClientsImport();
            Excel::import($clientsImport, $this->filePath);

            // Update import record with results
            $this->import->update([
                'status' => 'Completed',
                'imported_count' => $clientsImport->importedCount,
                'skipped_count' => $clientsImport->skippedCount,
                'errors' => $clientsImport->errors,
            ]);

        } catch (\Exception $e) {
            // Update import record with error
            $this->import->update([
                'status' => 'Failed',
                'errors' => [$e->getMessage()],
            ]);

            // Re-throw the exception to mark the job as failed
            throw $e;
        } finally {
            // Clean up the file
            Storage::delete($this->filePath);
        }
    }

    public function failed(\Throwable $exception): void
    {
        $this->import->update([
            'status' => 'Failed',
            'errors' => [$exception->getMessage()],
        ]);
    }
}
