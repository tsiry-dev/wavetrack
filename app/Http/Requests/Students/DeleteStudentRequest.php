<?php

namespace App\Http\Requests\Students;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class DeleteStudentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'waveId' => [
                'required',
                'integer',
                'exists:waves,id',
            ],
            'userId' => [
                'required',
                'integer',
                'exists:users,id',
                Rule::exists('student_waves', 'user_id')->where(function ($query) {
                    $query->where('wave_id', $this->input('waveId'));
                }),
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'waveId.required' => "L'identifiant de la vague est obligatoire.",
            'waveId.exists'   => "Cette vague n'existe pas.",
            'userId.required' => "L'identifiant de l'étudiant est obligatoire.",
            'userId.exists'   => "Cet étudiant n'existe pas ou n'appartient pas à cette vague.",
        ];
    }
}
