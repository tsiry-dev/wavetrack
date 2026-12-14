<?php

namespace App\Http\Requests\Students;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class CreateStudentRequest extends FormRequest
{
    public function authorize(): bool
    {
        // L'autorisation métier sera gérée par les Policies
        // ou les middlewares.
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'firstname' => [
                'required',
                'string',
                'min:2',
                'max:100',
            ],

            'lastname' => [
                'required',
                'string',
                'min:2',
                'max:100',
            ],

            'email' => [
                'required',
                'string',
                'email:rfc',
                'max:255',
                'unique:users,email',
            ],

            'phone' => [
                'nullable',
                'string',
                'max:20',
                'unique:users,phone'
            ],

            'image' => [
                'nullable',
                'image',
                'mimes:jpeg,png,jpg,webp',
                'max:10240',
            ],
            'waveId' => ['required', 'integer', 'exists:waves,id'],
        ];
    }

    public function messages(): array
    {
        return [
            'firstname.required' => 'Le prénom est obligatoire.',
            'firstname.min' => 'Le prénom doit contenir au moins 2 caractères.',

            'lastname.required' => 'Le nom est obligatoire.',
            'lastname.min' => 'Le nom doit contenir au moins 2 caractères.',

            'email.required' => 'L’adresse email est obligatoire.',
            'email.email' => 'Veuillez fournir une adresse email valide.',
            'email.unique' => 'Cette adresse email est déjà utilisée.',

            'phone.max' => 'Le numéro de téléphone ne doit pas dépasser 20 caractères.',
            'phone.unique' => 'Le numero télephone est déja utilisé',

            'image.image' => 'Le fichier doit être une image valide.',
            'image.mimes' => 'Formats autorisés : JPEG, PNG, JPG et WEBP.',
            'image.max' => 'L’image ne doit pas dépasser 10 Mo.',
        ];
    }
}
