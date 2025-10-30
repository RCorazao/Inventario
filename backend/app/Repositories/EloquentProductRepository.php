<?php

namespace App\Repositories;

use App\Models\Product;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class EloquentProductRepository implements ProductRepositoryInterface
{
    public function paginateForUser(int $userId, int $perPage = 10): LengthAwarePaginator
    {
        return Product::where('usuario_id', $userId)
            ->orderBy('id', 'desc')
            ->paginate($perPage);
    }

    public function findByIdForUser(int $id, int $userId): ?Product
    {
        return Product::where('id', $id)
            ->where('usuario_id', $userId)
            ->first();
    }

    public function createForUser(array $data, int $userId): Product
    {
        $data['usuario_id'] = $userId;
        return Product::create($data);
    }

    public function updateForUser(Product $product, array $data): Product
    {
        $product->update($data);
        return $product;
    }

    public function deleteForUser(Product $product): void
    {
        $product->delete();
    }
}
