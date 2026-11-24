<?php

namespace App\Http\Controllers\RolePermissions;

use App\Http\Controllers\Controller;
use App\Services\RolePermissionService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ListRoleController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request, RolePermissionService $rolePermissionService)
    {
        return Inertia::render('roles/role-list', [
            'permissions' => $rolePermissionService->getAllPermission()
        ]);
    }
}
