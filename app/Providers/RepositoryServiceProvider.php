<?php

namespace App\Providers;

use App\Repositories\Contracts\AttendanceRepositoryInterface;
use App\Repositories\Contracts\CategoryRepositoryInterface;
use App\Repositories\Contracts\ExamenRepositoryInterface;
use App\Repositories\Contracts\FormateurRepositoryInterface;
use App\Repositories\Contracts\RolePermissionRepositoryInterface;
use App\Repositories\Contracts\StudentRepositoryInterface;
use App\Repositories\Contracts\TechnoRepositoryInterface;
use App\Repositories\Contracts\WaveRepositoryInterface;
use App\Repositories\Eloquent\AttendanceRepository;
use App\Repositories\Eloquent\CategoryRepository;
use App\Repositories\Eloquent\EloquentWaveRepository;
use App\Repositories\Eloquent\ExamenRepository;
use App\Repositories\Eloquent\FormateurRepository;
use App\Repositories\Eloquent\RolePermissionRepository;
use App\Repositories\Eloquent\StudentRepository;
use App\Repositories\Eloquent\TechnoRepository;
use Illuminate\Support\ServiceProvider;

class RepositoryServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        $this->app->bind(WaveRepositoryInterface::class, EloquentWaveRepository::class);
        $this->app->bind(CategoryRepositoryInterface::class, CategoryRepository::class);
        $this->app->bind(RolePermissionRepositoryInterface::class, RolePermissionRepository::class);
        $this->app->bind(FormateurRepositoryInterface::class,FormateurRepository::class);
        $this->app->bind(StudentRepositoryInterface::class,StudentRepository::class);
        $this->app->bind(AttendanceRepositoryInterface::class, AttendanceRepository::class);
        $this->app->bind(ExamenRepositoryInterface::class, ExamenRepository::class);
        $this->app->bind(TechnoRepositoryInterface::class, TechnoRepository::class);
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        //
    }
}
