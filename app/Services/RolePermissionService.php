<?php

namespace App\Services;

use App\DTOs\RolePermissions\StoreRoleDto;
use App\Repositories\Contracts\RolePermissionRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Spatie\Permission\Models\Role;

class RolePermissionService
{
    public function __construct(
        private readonly RolePermissionRepositoryInterface $roleRepository,
    ) {}

    public function createRole(StoreRoleDto $dto): Role
    {
        return $this->roleRepository->storeRole($dto);
    }

    public function getAllPermission(): Collection
    {
        return $this->roleRepository->getAllPermission();
    }
}
