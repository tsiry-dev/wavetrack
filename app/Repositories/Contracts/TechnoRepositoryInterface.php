<?php

namespace App\Repositories\Contracts;

use App\DTOs\Technos\CreateTechnoDTO;
use App\DTOs\Technos\UpdateTechnoDTO;
use App\Models\Techno;

interface TechnoRepositoryInterface
{
    public function create(CreateTechnoDTO $dto): Techno;
    public function delete(Techno $techno): void;
    public function update(Techno $techno, UpdateTechnoDTO $dto): Techno;
}
