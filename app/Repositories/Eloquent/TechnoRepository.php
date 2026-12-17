<?php

namespace App\Repositories\Eloquent;

use App\DTOs\Technos\CreateTechnoDTO;
use App\DTOs\Technos\UpdateTechnoDTO;
use App\Models\Techno;
use App\Repositories\Contracts\TechnoRepositoryInterface;
use Override;

class TechnoRepository implements TechnoRepositoryInterface
{
    #[Override]
    public function create(CreateTechnoDTO $dto): Techno
    {
        return Techno::query()->create($dto->toArray());
    }

    #[Override]
    public function delete(Techno $techno): void
    {
        Techno::query()
            ->findOrFail($techno->id)
            ->delete();
    }

    #[Override]
    public function update(Techno $techno, UpdateTechnoDTO $dto): Techno
    {
        $techno->update($dto->toArray());

        return $techno->refresh();
    }
}