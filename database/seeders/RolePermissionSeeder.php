<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Réinitialiser le cache Spatie
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        // 2. Définir les permissions
        $permissions = [
            'view trainers',
            'create trainers',
            'update trainers',
            'delete trainers',

            'view categories',
            'create categories',
            'update categories',
            'delete categories',

            'view waves',
            'create waves',
            'update waves',
            'delete waves',

            'invite trainers',
            'remove trainers from waves',

            'view students',
            'create students',
            'update students',
            'delete students',
        ];

        // 3. Créer toutes les permissions
        foreach ($permissions as $permission) {
            Permission::findOrCreate($permission, 'web');
        }

        // 4. Créer les rôles
        $admin = Role::findOrCreate('admin', 'web');

        $formateur = Role::findOrCreate('formateur', 'web');

        $etudiant = Role::findOrCreate('etudiant', 'web');

        // 5. Attribuer les permissions
        $admin->syncPermissions([
            'view trainers',
            'create trainers',
            'update trainers',
            'delete trainers',

            'view categories',
            'create categories',
            'update categories',
            'delete categories',
        ]);

        $formateur->syncPermissions([
            'view waves',
            'create waves',
            'update waves',
            'delete waves',

            'invite trainers',
            'remove trainers from waves',

            'view students',
            'create students',
            'update students',
            'delete students',
        ]);

        // L'étudiant n'a aucune permission supplémentaire pour le moment
        $etudiant->syncPermissions([]);

        // 6. Réinitialiser le cache
        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }
}
