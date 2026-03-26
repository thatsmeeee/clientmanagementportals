<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;

class ServiceUpdateRequest extends BaseFormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()->can('manage-services');
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255|unique:services,name,' . $this->service->id,
            'description' => 'nullable|string',
            'is_active' => 'boolean',
        ];
    }
}
