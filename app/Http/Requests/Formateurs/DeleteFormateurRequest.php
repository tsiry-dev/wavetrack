<?php

namespace App\Http\Requests\Formateurs;

use App\Models\User;
use Closure;
use Illuminate\Foundation\Http\FormRequest;

class DeleteFormateurRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'id' => $this->route('formateur'),
        ]);
    }

    public function rules(): array
    {
        return [
            'id' => [
                'required',
                'integer',
                function (string $attribute, mixed $value, Closure $fail) {
                    $user = User::role('formateur')
                        ->whereKey($value)
                        ->first();

                    if (! $user || ! $user->hasExactRoles(['formateur'])) {
                        $fail('Ce formateur est introuvable.');
                    }
                },
            ],
        ];
    }
}
