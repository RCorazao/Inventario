<?php

namespace App\Repositories;

use App\Models\Movement;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class EloquentMovementRepository implements MovementRepositoryInterface
{
    public function create(array $data): Movement
    {
        return Movement::create($data);
    }

    public function paginateForUser(int $userId, array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        $q = Movement::with('product')
            ->where('usuario_id', $userId)
            ->orderBy('fecha', 'desc');

        if (!empty($filters['tipo'])) {
            $q->where('tipo', $filters['tipo']);
        }

        if (!empty($filters['producto_id'])) {
            $q->where('producto_id', $filters['producto_id']);
        }

        if (!empty($filters['date_from'])) {
            $q->where('fecha', '>=', $filters['date_from']);
        }

        if (!empty($filters['date_to'])) {
            $q->where('fecha', '<=', $filters['date_to']);
        }

        return $q->paginate($perPage);
    }
}
