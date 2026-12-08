<?php

namespace App\Http\Controllers\Students;

use App\DTOs\Students\CreateStudentDTO;
use App\Http\Controllers\Controller;
use App\Http\Requests\Students\CreateStudentRequest;
use App\Services\StudentService;
use Inertia\Inertia;

class CreateStudentController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(CreateStudentRequest $request, StudentService $studentService)
    {
        $dto = CreateStudentDTO::fromArray([
            ...$request->validated(),
            'userId' => $request->user()->id
        ]);

        $studentService->save($dto);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Etudiant ajouté avec success!!',
        ]);

        return back();

        
    }
}
