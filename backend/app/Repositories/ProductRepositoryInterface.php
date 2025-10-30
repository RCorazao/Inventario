<?php

namespace App\Repositories;

use App\Models\Product;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface ProductRepositoryInterface
{
    public function paginateForUser(int $userId, int $perPage = 10): LengthAwarePaginator;
    public function findByIdForUser(int $id, int $userId): ?Product;
    public function createForUser(array $data, int $userId): Product;
    public function updateForUser(Product $product, array $data): Product;
    public function deleteForUser(Product $product): void;
}
