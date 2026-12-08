<?php

namespace App\Repositories\Eloquent;

use App\DTOs\Students\CreateStudentDTO;
use App\Models\User;
use App\Repositories\Contracts\StudentRepositoryInterface;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Throwable;
use Illuminate\Support\Str;
use RuntimeException;

class StudentRepository implements StudentRepositoryInterface
{

    public function save(CreateStudentDTO $dto): void
    {
        $imagePath = null;

        try {
            DB::transaction(function() use($dto, &$imagePath) {
                $user = User::create([
                    'firstname' => $dto->firstname,
                    'lastname'  => $dto->lastname,
                    'email'     => $dto->email,
                    'phone'     => $dto->phone,
                    'password'  => Hash::make(Str::random(32)),
                ]);

                $user->assignRole('student');

                if ($dto->image) {
                    $imagePath = $dto->image->store('students', 'public');

                    if (!$imagePath) {
                        throw new RuntimeException(
                            'Impossible de stocker l’image de l’étudiant.'
                        );
                    }
                }

                DB::table('student_waves')->insert([
                    'user_id'    => $user->id,
                    'wave_id'    => $dto->waveId,
                    'status'     => 'actif',
                    'phone'      => $dto->phone,
                    'image'      => $imagePath,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            });

        }catch(Throwable $exception) {
            // Nettoyage du fichier si la transaction échoue
            if ($imagePath) {
                Storage::disk('public')->delete($imagePath);
            }

            throw $exception;
        }
    }
   
}
