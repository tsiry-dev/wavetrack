<?php

namespace App\Http\Controllers\RolePermissions;

use App\DTOs\RolePermissions\StoreRoleDto;
use App\Http\Controllers\Controller;
use App\Http\Requests\RolePermissions\StoreRoleRequest;
use App\Services\RolePermissionService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

final class StoreRoleController extends Controller
{
    public function __construct(
        private readonly RolePermissionService $rolePermissionService,
    ) {}

    public function __invoke(StoreRoleRequest $request): RedirectResponse
    {
        $dto = StoreRoleDto::fromArray($request->validated());
        $this->rolePermissionService->createRole($dto);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Le rôle a été créé avec succès.',
        ]);

        return back();
    }
}
