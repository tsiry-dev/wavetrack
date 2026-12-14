<?php

namespace App\Repositories\Contracts;

use App\DTOs\Students\CreateStudentDTO;
use App\DTOs\Students\DeleteStudentDTO;
use App\DTOs\Students\UpdateStudentDTO;
use Illuminate\Database\Eloquent\Collection;

interface StudentRepositoryInterface
{
    public function save(CreateStudentDTO $dto): void;
    public function findAll(string $slug, int $user_id):Collection;
    public function destroy(DeleteStudentDTO $dto): void;
    public function getImageValue(DeleteStudentDTO $dto): string|null;
    public function update(UpdateStudentDTO $dto): void;

}