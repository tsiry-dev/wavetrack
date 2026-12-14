<?php

namespace App\Http\Controllers\Students;

use App\DTOs\Students\CreateStudentDTO;
use App\DTOs\Students\DeleteStudentDTO;
use App\Http\Controllers\Controller;
use App\Http\Requests\Students\CreateStudentRequest;
use App\Http\Requests\Students\DeleteStudentRequest;
use App\Services\StudentService;
use Inertia\Inertia;

class DeleteStudentController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(DeleteStudentRequest $request, StudentService $studentService)
    {
        
        $dto = DeleteStudentDTO::fromArray($request->validated());
        $studentService->destroy($dto);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Etudiant ajouté avec success!!',
        ]);

        return back();
        
    }
}
