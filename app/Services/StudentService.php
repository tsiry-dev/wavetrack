<?php

namespace App\Services;

use App\DTOs\Students\CreateStudentDTO;
use App\DTOs\Students\DeleteStudentDTO;
use App\DTOs\Students\UpdateStudentDTO;
use App\Mail\Students\SendStudentInvitationMail;
use App\Repositories\Contracts\StudentRepositoryInterface;
use Illuminate\Support\Facades\Mail;

final class StudentService extends Service
{
    public function __construct(
        private readonly StudentRepositoryInterface $studentRepository,
    ) {}


    public function save(CreateStudentDTO $dto): void
    {

        if ($dto->image) {
            $dto->imagePath = $this->resizeAndStoreImg(
                image: $dto->image,
                directory: 'students',
                size: 200,
                quality: 90
            );
        }


        $this->studentRepository->save($dto);

        Mail::to($dto->email)->send(
            new SendStudentInvitationMail($dto)
        );

    }

    public function findAll(string $slug, int $user_id)
    {

       return $this->studentRepository->findAll($slug, $user_id);
    }

    public function destroy(DeleteStudentDTO $dto): void 
    {
        $imagePath = $this->studentRepository->getImageValue($dto);
        
        if($imagePath) {
           $this->removeImg($imagePath);
        }
        $this->studentRepository->destroy($dto);
    }

    public function update(UpdateStudentDTO $dto): void 
    {
        if ($dto->image) {
            $dto->imagePath = $this->resizeAndStoreImg(
                image: $dto->image,
                directory: 'students',
                size: 200,
                quality: 90
            );
        }

        $this->studentRepository->update($dto);
    }

} 