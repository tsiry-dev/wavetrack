<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $password = Hash::make('Password123!');

        // ADMIN
        $admin = User::updateOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Administrateur',
                'password' => $password,
            ]
        );

        $admin->syncRoles(['admin']);

        // FORMATEURS
        $trainers = [
            'Jean Rakoto',
            'Marie Andria',
            'Paul Randria',
            'Sarah Rabe',
        ];

        foreach ($trainers as $index => $name) {

            $trainer = User::updateOrCreate(
                ['email' => 'formateur' . ($index + 1) . '@example.com'],
                [
                    'name' => $name,
                    'password' => $password,
                ]
            );

            $trainer->syncRoles(['formateur']);
        }

        // ETUDIANTS
        foreach (range(1, 20) as $number) {

            $student = User::updateOrCreate(
                ['email' => "etudiant{$number}@example.com"],
                [
                    'name' => fake()->name(),
                    'password' => $password,
                ]
            );

            $student->syncRoles(['etudiant']);
        }
    }
}
