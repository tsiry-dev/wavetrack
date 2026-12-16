<?php

namespace App\Http\Requests\Attendances;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

final class StoreAttendanceRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'user_id' => [
                'required',
                'integer',
                'exists:users,id',
            ],

            'wave_id' => [
                'required',
                'integer',
                'exists:waves,id',
            ],

            'attendance_date' => [
                'required',
                'date_format:Y-m-d H:i:s',
            ],

            'status' => [
                'required',
                Rule::in(['present', 'absent', 'retard']),
            ],

            'justification' => [
                'nullable',
                'string',
                'max:1000',
            ],
        ];
    }
}

                // 'required_if:status,absent,retard',
