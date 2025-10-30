<?php

namespace App\Services;

use App\Models\Product;
use App\Repositories\ProductRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Validation\ValidationException;

class ProductService
{
    public function __construct(private ProductRepositoryInterface $products) {}

    public function list(int $userId, int $perPage = 10): LengthAwarePaginator
    {
        return $this->products->paginateForUser($userId, $perPage);
    }

    public function show(int $id, int $userId): Product
    {
        $product = $this->products->findByIdForUser($id, $userId);
        if (!$product) {
            throw ValidationException::withMessages(['id' => 'Producto no encontrado.']);
        }
        return $product;
    }

    public function create(array $data, int $userId): Product
    {
        return $this->products->createForUser($data, $userId);
    }

    public function update(int $id, array $data, int $userId): Product
    {
        $product = $this->show($id, $userId);
        return $this->products->updateForUser($product, $data);
    }

    public function delete(int $id, int $userId): void
    {
        $product = $this->show($id, $userId);
        $this->products->deleteForUser($product);
    }
}
