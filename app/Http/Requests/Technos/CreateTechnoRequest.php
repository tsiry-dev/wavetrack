<?php

namespace App\Http\Requests\Technos;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Override;

class CreateTechnoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->hasAnyRole(['admin', 'student']) ?? false;
    }

    #[Override]
    protected function prepareForValidation()
    {
        if($this->user()?->hasAnyRole(['admin', 'student'])) {
            $this->merge([
              'student_id' => $this->user()->id
            ]);
        }

        if($this->filled(['title'])) {
           $this->merge([
                'slug' => Str::slug(trim($this->input('title'))) . '-' . Str::lower(Str::random(8)),
           ]);
        }
    }

    public function rules(): array
    {
        return [
            'student_id' => [
                'required',
                'integer',
                'exists:users,id',
            ],

            'logo' => [
                'required',
                'image',
                'mimes:jpeg,png,jpg,webp,svg',
                'max:2048',
            ],
            'slug' => [
                'required',
                'string',
                'unique:technos,slug',
            ],

            'title' => [
                'required',
                'string',
                'min:2',
                'max:100',
            ],

            'description' => [
                'required',
                'string',
                'min:5',
                'max:1000',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'student_id.required' => 'L’étudiant est obligatoire.',
            'student_id.exists' => 'L’étudiant sélectionné n’existe pas.',

            'logo.required' => 'Le logo est obligatoire.',
            'logo.image' => 'Le fichier doit être une image.',
            'logo.mimes' => 'Le logo doit être au format JPEG, PNG, JPG, WEBP ou SVG.',
            'logo.max' => 'Le logo ne doit pas dépasser 2 Mo.',

            'title.required' => 'Le titre est obligatoire.',
            'title.min' => 'Le titre doit contenir au moins 2 caractères.',
            'title.max' => 'Le titre ne peut pas dépasser 100 caractères.',

            'description.required' => 'La description est obligatoire.',
            'description.min' => 'La description doit contenir au moins 5 caractères.',
            'description.max' => 'La description ne peut pas dépasser 1000 caractères.',
        ];
    }
}