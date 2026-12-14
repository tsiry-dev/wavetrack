<?php

namespace App\Repositories\Eloquent;

use App\DTOs\RolePermissions\StoreRoleDto;
use App\Repositories\Contracts\RolePermissionRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Override;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RolePermissionRepository implements RolePermissionRepositoryInterface
{

    #[Override]
    public function storeRole(StoreRoleDto $dto): Role
    {
        return Role::create([
            ...$dto->toArray(),
            'guard_name' => 'web',
        ]);
    }

    #[Override]
    public function getAllPermission(): Collection 
    {
        $query = Permission::all();

        return $query;
    }
   
}
