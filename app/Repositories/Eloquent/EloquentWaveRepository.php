<?php

namespace App\Repositories\Eloquent;

use App\DTOs\Waves\ListWaveData;
use App\Models\Wave;
use App\Repositories\Contracts\WaveRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Pagination\LengthAwarePaginator;

final class EloquentWaveRepository implements WaveRepositoryInterface
{
    public function paginate(ListWaveData $filters): LengthAwarePaginator
    {
        return Wave::query()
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
}