<?php

namespace App\Repositories;

use App\Models\Movement;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface MovementRepositoryInterface
{
    public function create(array $data): Movement;
    public function paginateForUser(int $userId, array $filters = [], int $perPage = 15): LengthAwarePaginator;
}
