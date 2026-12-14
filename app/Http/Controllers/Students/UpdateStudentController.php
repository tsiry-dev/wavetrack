<?php

namespace App\Http\Controllers\Students;

use App\DTOs\Students\CreateStudentDTO;
use App\DTOs\Students\UpdateStudentDTO;
use App\Http\Controllers\Controller;
use App\Http\Requests\Students\CreateStudentRequest;
use App\Http\Requests\Students\UpdateStudentRequest;
use App\Services\StudentService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UpdateStudentController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(int $id,UpdateStudentRequest $request, StudentService $studentService)
    {
        $dto = UpdateStudentDTO::fromArray([
            ...$request->validated(),
            'userId' => $id
        ]);

        $studentService->update($dto);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Etudiant ajouté avec success!!',
        ]);

        return back();
    }
}
