<?php

namespace App\Repositories\Eloquent;

use App\DTOs\Students\CreateStudentDTO;
use App\DTOs\Students\DeleteStudentDTO;
use App\DTOs\Students\UpdateStudentDTO;
use App\Enums\StudentStatus;
use App\Models\User;
use App\Repositories\Contracts\StudentRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Throwable;
use Illuminate\Support\Str;
use Override;

class StudentRepository implements StudentRepositoryInterface
{

    #[Override]
    public function save(CreateStudentDTO $dto): void
    {


        try {
            DB::transaction(function() use($dto) {
                $user = User::create([
                    'firstname' => $dto->firstname,
                    'lastname'  => $dto->lastname,
                    'email'     => $dto->email,
                    'phone'     => $dto->phone,
                    'password'  => Hash::make('wavetrack'),
                ]);

                $user->assignRole('student');

                DB::table('student_waves')->insert([
                    'user_id'    => $user->id,
                    'wave_id'    => $dto->waveId,
                    'status'     => StudentStatus::actif->value,
                    'phone'      => $dto->phone,
                    'image'      => $dto->imagePath,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            });

        }catch(Throwable $exception) {
            // Nettoyage du fichier si la transaction échoue
            if ($dto->imagePath) {
                Storage::disk('public')->delete($dto->imagePath);
            }

            throw $exception;
        }
    }

    #[Override]
    public function findAll(string $slug, int $user_id): Collection
    {
        return User::query()
            ->role('student')
            ->whereHas('waveStudent', function ($query) use ($slug) {
                $query->where('waves.slug', $slug);
            })
            ->with(['waveStudent' => function ($query) use ($slug) {
                $query->where('waves.slug', $slug);
            }])
            ->latest()
            ->get();
    }

    #[Override]
    public function destroy(DeleteStudentDTO $dto): void
    {
        $user = User::find($dto->userId);
        $user->delete();
    }

    #[Override]
    public function update(UpdateStudentDTO $dto): void
    {
        $student = User::findOrFail($dto->userId);

        $oldImage = DB::table('student_waves')
            ->where('user_id', $dto->userId)
            ->value('image');

        try {
            DB::transaction(function () use ($dto, $student) {

                $student->update([
                    'firstname' => $dto->firstname,
                    'lastname'  => $dto->lastname,
                    'email'     => $dto->email,
                    'phone'     => $dto->phone,
                ]);

                $data = [
                    'status' => $dto->status->value,
                    'phone' => $dto->phone,
                    'updated_at' => now(),
                ];

                if ($dto->imagePath !== null) {
                    $data['image'] = $dto->imagePath;
                }

                DB::table('student_waves')
                    ->where('user_id', $dto->userId)
                    ->update($data);
            });

            if ($dto->imagePath !== null && $oldImage !== null) {
                Storage::disk('public')->delete($oldImage);
            }

        } catch (Throwable $exception) {

            // Supprimer la nouvelle image si la transaction échoue
            if ($dto->imagePath !== null) {
                Storage::disk('public')->delete($dto->imagePath);
            }

            throw $exception;
        }
    }

    #[Override]
    public function getImageValue(DeleteStudentDTO $dto): string|null
    {
        $imagePath = DB::table('student_waves')
                    ->where('user_id', $dto->userId)
                    ->where('wave_id', $dto->waveId)
                    ->value('image');
        return $imagePath;
    }
   
}
