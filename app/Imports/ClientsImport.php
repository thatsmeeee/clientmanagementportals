<?php

namespace App\Imports;

use App\Models\Client;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Validators\Failure;

class ClientsImport implements ToModel, WithHeadingRow, WithValidation, SkipsOnFailure
{
    public $importedCount = 0;
    public $skippedCount = 0;
    public $errors = [];

    /**
     * @param array $row
     * @return \Illuminate\Database\Eloquent\Model|null
     */
    public function model(array $row)
    {
        // Check for duplicate email
        if (Client::where('email', $row['email'])->exists()) {
            $this->skippedCount++;
            $this->errors[] = "Row " . ($this->importedCount + $this->skippedCount + 1) . ": Email '{$row['email']}' already exists";
            return null;
        }

        // Validate required fields
        if (empty($row['full_name']) || empty($row['email'])) {
            $this->skippedCount++;
            $this->errors[] = "Row " . ($this->importedCount + $this->skippedCount + 1) . ": Missing required fields (full_name or email)";
            return null;
        }

        $this->importedCount++;

        return new Client([
            'full_name' => $row['full_name'],
            'email' => $row['email'],
            'phone' => $row['phone'] ?? null,
            'company_name' => $row['company_name'] ?? null,
            'status' => 'Lead',
            'staff_user_id' => null,
        ]);
    }

    public function rules(): array
    {
        return [
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'company_name' => 'nullable|string|max:255',
        ];
    }

    public function onFailure(Failure ...$failures)
    {
        // Handle validation failures silently
        foreach ($failures as $failure) {
            $this->skippedCount++;
            $this->errors[] = "Row " . ($failure->row()) . ": " . implode(', ', $failure->errors());
        }
    }
}
