<?php

namespace App\Repositories\Eloquent;

use App\DTOs\Waves\ListWaveData;
use App\DTOs\Waves\StoreWaveDTO;
use App\Models\User;
use App\Models\Wave;
use App\Repositories\Contracts\WaveRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Auth;
use Override;

final class EloquentWaveRepository implements WaveRepositoryInterface
{
    #[Override]
    public function paginate(ListWaveData $filters): LengthAwarePaginator
    {
        $user = Auth::user();

        if (!$user instanceof User) {
            abort(401);
        }

        return Wave::query()
            ->when(
                !$user->hasRole('admin'),
                fn (Builder $query) => $query->where('user_id', $user->id)
            )
            // 
            ->when(
                $filters->search,
                fn (Builder $query, string $search) =>
                    $query->where('title', 'like', "%{$search}%")
            )
            ->when(
                $filters->status,
                fn (Builder $query, $status) =>
                    $query->where('status', $status->value)
            )
            ->when(
                $filters->month,
                fn (Builder $query, string $month) =>
                    $query->whereMonth('startDate', $month)
            )
            ->when(
                $filters->year,
                fn (Builder $query, int $year) =>
                    $query->whereYear('startDate', $year)
            )
            ->latest('startDate')
            ->paginate($filters->perPage)
            ->withQueryString();
    }
    
    #[Override]
    public function getYears(): array
    {
        return Wave::query()
            ->whereNotNull('startDate')
            ->selectRaw('YEAR(startDate) as year')
            ->distinct()
            ->orderByDesc('year')
            ->pluck('year')
            ->map(fn ($year): int => (int) $year)
            ->all();
    }

    #[Override]
    public function save(StoreWaveDTO $dto, string $slug): Wave
    {
       return Wave::create([
          ...$dto->toArray(),
          'slug' => $slug
        ]);
    }

    #[Override]
    public function findBySlug(string $slug): ?Wave
    {
        
         return Wave::where('slug', $slug)->firstOrFail();
    }

}