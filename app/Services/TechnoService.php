<?php

namespace App\Services;

use App\DTOs\Technos\CreateTechnoDTO;
use App\Models\Techno;
use App\Repositories\Contracts\TechnoRepositoryInterface;
use Illuminate\Support\Str;
use App\DTOs\Technos\UpdateTechnoDTO;
use Throwable;

class TechnoService extends Service
{
    public function __construct(
        private readonly TechnoRepositoryInterface $technoRepository
    ) {}


    public function create(CreateTechnoDTO $dto): Techno
    {
        $logoPath = null;

        if ($dto->logo) {
            $logoPath = $this->resizeAndStoreImg(
                image: $dto->logo,
                directory: 'technos',
                size: 400,
                quality: 100
            );
        }

        $slug = Str::slug(trim($dto->title))
            . '-' . Str::lower(Str::random(8));

        $normalizedDTO = new CreateTechnoDTO(
            student_id: $dto->student_id,
            logo: $dto->logo,
            title: trim($dto->title),
            slug: Str::slug(trim($dto->title))
                . '-' . Str::lower(Str::random(8)),
            description: trim($dto->description),
            logoPath: $logoPath,
        );


        return $this->technoRepository->create($normalizedDTO);
    }

    public function delete(Techno $techno): void
    {
        $this->technoRepository->delete($techno);

        if ($techno->logo) {
            $this->removeImg($techno->logo);
        }
    }


    public function update(Techno $techno, UpdateTechnoDTO $dto): Techno
    {
        $logoPath = null;

        if ($dto->logo) {
            $logoPath = $this->resizeAndStoreImg(
                image: $dto->logo,
                directory: 'technos',
                size: 400,
                quality: 100
            );
        }

        $oldLogo = $techno->logo;

        $normalizedDTO = new UpdateTechnoDTO(
            logo: $dto->logo,
            title: trim($dto->title),
            slug: Str::slug(trim($dto->title)) . '-' . Str::lower(Str::random(8)),
            description: trim($dto->description),
            logoPath: $logoPath,
        );

        try {
            $updatedTechno = $this->technoRepository->update($techno, $normalizedDTO);
        } catch (Throwable $exception) {
            if ($logoPath !== null) {
                $this->removeImg($logoPath);
            }

            throw $exception;
        }

        if ($logoPath !== null && $oldLogo !== null) {
            $this->removeImg($oldLogo);
        }

        return $updatedTechno;
    }
}
