<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\User;
use App\Models\Wave;
use Illuminate\Database\Seeder;

class WaveSeeder extends Seeder
{
    public function run(): void
    {

        $users = User::all();
        $categories = Category::all();


        $waves = [
            [
                'title' => 'Web 01 - 06/01/2024',
                'slug' => 'web-01-06-01-2024',
                'description' => 'Formation développement web.',
                'startDate' => '2024-01-06',
                'endDate' => '2024-03-06',
            ],
            [
                'title' => 'Web Python 02 - 06/04/2024',
                'slug' => 'web-python-02-06-04-2024',
                'description' => 'Formation développement web et Python.',
                'startDate' => '2024-04-06',
                'endDate' => '2024-06-06',
            ],
            [
                'title' => 'Web 03 - 06/07/2024',
                'slug' => 'web-03-06-07-2024',
                'description' => 'Formation développement web.',
                'startDate' => '2024-07-06',
                'endDate' => '2024-09-06',
            ],
            [
                'title' => 'Web Python 04 - 06/10/2024',
                'slug' => 'web-python-04-06-10-2024',
                'description' => 'Formation développement web et Python.',
                'startDate' => '2024-10-06',
                'endDate' => '2024-12-06',
            ],
            [
                'title' => 'Web 05 - 06/02/2025',
                'slug' => 'web-05-06-02-2025',
                'description' => 'Formation développement web.',
                'startDate' => '2025-02-06',
                'endDate' => '2025-04-06',
            ],
            [
                'title' => 'Web Python 06 - 06/05/2025',
                'slug' => 'web-python-06-06-05-2025',
                'description' => 'Formation développement web et Python.',
                'startDate' => '2025-05-06',
                'endDate' => '2025-07-06',
            ],
            [
                'title' => 'Web 07 - 06/08/2025',
                'slug' => 'web-07-06-08-2025',
                'description' => 'Formation développement web.',
                'startDate' => '2025-08-06',
                'endDate' => '2025-10-06',
            ],
            [
                'title' => 'Web Python 08 - 06/11/2025',
                'slug' => 'web-python-08-06-11-2025',
                'description' => 'Formation développement web et Python.',
                'startDate' => '2025-11-06',
                'endDate' => '2026-01-06',
            ],
            [
                'title' => 'Web 09 - 06/01/2026',
                'slug' => 'web-09-06-01-2026',
                'description' => 'Formation développement web.',
                'startDate' => '2026-01-06',
                'endDate' => '2026-03-06',
            ],
            [
                'title' => 'Web Python 10 - 06/04/2026',
                'slug' => 'web-python-10-06-04-2026',
                'description' => 'Formation développement web et Python.',
                'startDate' => '2026-04-06',
                'endDate' => '2026-06-06',
            ],
            [
                'title' => 'Web 11 - 06/07/2026',
                'slug' => 'web-11-06-07-2026',
                'description' => 'Formation développement web.',
                'startDate' => '2026-07-06',
                'endDate' => '2026-09-06',
            ],
            [
                'title' => 'Web Python 12 - 06/10/2026',
                'slug' => 'web-python-12-06-10-2026',
                'description' => 'Formation développement web et Python.',
                'startDate' => '2026-10-06',
                'endDate' => '2026-12-06',
            ],
                [
                'title' => 'Web 13 - 06/11/2026',
                'slug' => 'web-13-06-11-2026',
                'description' => 'Formation développement web.',
                'startDate' => '2026-11-06',
                'endDate' => '2027-01-06',
            ],
            [
                'title' => 'Web Python 14 - 16/11/2026',
                'slug' => 'web-python-14-16-11-2026',
                'description' => 'Formation développement web et Python.',
                'startDate' => '2026-11-16',
                'endDate' => '2027-01-16',
            ],
            [
                'title' => 'Web 15 - 06/12/2026',
                'slug' => 'web-15-06-12-2026',
                'description' => 'Formation développement web.',
                'startDate' => '2026-12-06',
                'endDate' => '2027-02-06',
            ],
            [
                'title' => 'Web Python 16 - 16/12/2026',
                'slug' => 'web-python-16-16-12-2026',
                'description' => 'Formation développement web et Python.',
                'startDate' => '2026-12-16',
                'endDate' => '2027-02-16',
            ],
        ];


        // if ($users->isEmpty() || $categories->isEmpty()) {
        //     throw new RuntimeException(
        //         'Tu dois créer au moins un utilisateur et une catégorie avant les vagues.'
        //     );
        // }

        foreach ($waves as $wave) {
            Wave::updateOrCreate(
                ['slug' => $wave['slug']],
                [
                    ...$wave,
                    'user_id' => $users->random()->id,
                    'category_id' => $categories->random()->id,
                    'status' => fake()->randomElement(Wave::STATUS),
                ]
            );
        }

    }
}
