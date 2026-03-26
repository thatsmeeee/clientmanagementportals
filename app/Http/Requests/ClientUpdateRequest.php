<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;

class ClientUpdateRequest extends BaseFormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()->can('manage-clients');
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'full_name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:clients,email,' . $this->client->id,
            'phone' => 'nullable|string|max:20',
            'company_name' => 'nullable|string|max:255',
            'status' => 'required|in:Lead,Active,Inactive',
            'staff_user_id' => 'nullable|exists:users,id',
            'services' => 'array',
            'services.*' => 'exists:services,id',
        ];
    }
}
