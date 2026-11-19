<?php

namespace App\Http\Requests\Waves;

use App\Enums\WaveStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ListWaveRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // plus tard : une Policy (viewAny)
    }

    public function rules(): array
    {
        return [
            'search' => ['nullable', 'string', 'max:100'],
            'status' => [
                'nullable',
                Rule::in(['all', ...array_column(WaveStatus::cases(), 'value')]),
            ],
            'month' => ['nullable', 'string', 'size:2', 'regex:/^(0[1-9]|1[0-2])$/'],
            'year' => ['nullable', 'integer', 'min:2000', 'max:2100'],
        ];
    }
    
}