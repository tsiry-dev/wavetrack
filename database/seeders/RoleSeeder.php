<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Réinitialiser le cache
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        // 2. Créer les rôles
        $admin = Role::firstOrCreate([
            'name' => 'admin',
            'guard_name' => 'web',
        ]);

        $formateur = Role::firstOrCreate([
            'name' => 'formateur',
            'guard_name' => 'web',
        ]);

        $etudiant = Role::firstOrCreate([
            'name' => 'etudiant',
            'guard_name' => 'web',
        ]);

        // 3. Attribuer toutes les permissions à l'admin
        $admin->syncPermissions(
            Permission::where('guard_name', 'web')->get()
        );

        // 4. Permissions du formateur
        $formateur->syncPermissions([
            'view waves',
            'create waves',
            'update waves',
            'view students',
            'create students',
            'update students',
            'view technologies',
            'view categories',
        ]);

        // 5. Permissions de l'étudiant
        $etudiant->syncPermissions([
            'view waves',
            'view technologies',
            'view categories',
        ]);

        // 6. Récupérer l'administrateur
        $user = User::query()
            ->where('id', 1)
            ->where('email', 'admin@gmail.com')
            ->firstOrFail();

        // 7. Associer le rôle admin à l'utilisateur
        $user->syncRoles($admin);

        // 8. Réinitialiser le cache
        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }
}
