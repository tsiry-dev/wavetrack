<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

class PermissionSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Réinitialiser le cache Spatie
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        // 2. Définir les permissions
        $permissions = [
            // -------- TRAINERS --------
            'view trainers',
            'create trainers',
            'update trainers',
            'delete trainers',
            'invite trainers',
            'remove trainers from waves',

            // -------- ROLES --------
            'view roles',
            'create roles',
            'update roles',
            'delete roles',
            'assign permissions to roles',

            // -------- WAVES --------
            'view waves',
            'create waves',
            'update waves',
            'delete waves',

            // -------- TECHNOLOGIES --------
            'view technologies',
            'create technologies',
            'update technologies',
            'delete technologies',

            // -------- CATEGORIES --------
            'view categories',
            'create categories',
            'update categories',
            'delete categories',

            // -------- STUDENTS --------
            'view students',
            'create students',
            'update students',
            'delete students',
        ];

        // 3. Enregistrer les permissions en base
        foreach ($permissions as $permission) {
            Permission::firstOrCreate([
                'name' => $permission,
                'guard_name' => 'web',
            ]);
        }

        // 4. Réinitialiser le cache
        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }
}
