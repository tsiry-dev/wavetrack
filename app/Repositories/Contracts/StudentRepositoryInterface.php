<?php

namespace App\Repositories\Contracts;

use App\DTOs\Students\CreateStudentDTO;

interface StudentRepositoryInterface
{
    public function save(CreateStudentDTO $dto): void;
}