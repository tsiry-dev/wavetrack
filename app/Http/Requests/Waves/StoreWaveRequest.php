<?php

namespace App\Http\Requests\Waves;

use App\Models\Wave;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Auth;

class StoreWaveRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => [
                'required',
                'string',
                'min:2',
                'max:255',
            ],

            'description' => [
                'nullable',
                'string',
            ],

            'startDate' => [
                'nullable',
                'date',
                Rule::unique('waves', 'startDate')
                    ->where('user_id', Auth::id()),
            ],

            'endDate' => [
                'nullable',
                'date',
                'after_or_equal:startDate',
                
            ],

            'status' => [
                'required',
                Rule::in(Wave::STATUS),
            ],

            'category_id' => [
                'required',
                'integer',
                'exists:categories,id',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Le titre de la vague est obligatoire.',
            'title.unique' => 'Ce titre est déjà utilisé.',

            'endDate.after_or_equal' => 'La date de fin doit être supérieure ou égale à la date de début.',
            'startDate.unique' => 'La date est déja prise par un autre vague!!',

            'status.in' => 'Le statut sélectionné est invalide.',

            'category_id.required' => 'Veuillez sélectionner une catégorie.',
            'category_id.exists' => 'La catégorie sélectionnée est invalide.',
        ];
    }
}