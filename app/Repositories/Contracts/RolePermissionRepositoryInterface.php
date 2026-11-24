<?php

namespace App\Repositories\Contracts;

use App\DTOs\RolePermissions\StoreRoleDto;
use Illuminate\Database\Eloquent\Collection;
use Spatie\Permission\Models\Role;

interface RolePermissionRepositoryInterface
{
    public function storeRole(StoreRoleDto $dto): Role;
    
    public function getAllPermission(): Collection;
}
