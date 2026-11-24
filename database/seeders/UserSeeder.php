<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $password = Hash::make('password');

        // ADMIN
        $admin = User::updateOrCreate(
            ['email' => 'admin@gmail.com'],
            [
                'firstname' => 'Administrateur',
                'lastname' => 'Administrateur',
                'phone' => '0334569877',
                'password' => $password,
                'email_verified_at' => now()
            ]
        );


        User::factory(10)->create();

    }
}
