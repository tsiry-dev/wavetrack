<?php

namespace App\Http\Requests\Technos;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;


class UpdateTechnoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->hasAnyRole(['admin', 'student']) ?? false;
    }

    public function rules(): array
    {

        if($this->filled(['title'])) {
           $this->merge([
                'slug' => Str::slug(trim($this->input('title'))) . '-' . Str::lower(Str::random(8)),
           ]);
        }

        return [
            'title' => ['required', 'string', 'min:2', 'max:100'],
            'description' => ['required', 'string', 'min:5', 'max:1000'],
            'logo' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp,svg', 'max:2048'],
            'slug' => [
                'required',
                'string',
                'unique:technos,slug',
            ],
        ];
    }
}