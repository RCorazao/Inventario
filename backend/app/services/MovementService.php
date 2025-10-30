<?php

namespace App\Services;

use App\Models\Product;
use App\Models\Movement;
use App\Repositories\MovementRepositoryInterface;
use App\Repositories\ProductRepositoryInterface;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Throwable;

class MovementService
{
    public function __construct(
        private MovementRepositoryInterface $movements,
        private ProductRepositoryInterface $products
    ) {}

    public function createMovement(array $data): Movement
    {
        $cantidad = (int) ($data['cantidad'] ?? 0);
        if ($cantidad <= 0) {
            throw ValidationException::withMessages(['cantidad' => 'Cantidad debe ser mayor a 0.']);
        }

        return DB::transaction(function () use ($data, $cantidad) {

            $product = Product::where('id', $data['producto_id'])
                              ->where('usuario_id', $data['usuario_id'])
                              ->lockForUpdate()
                              ->first();

            if (!$product) {
                throw ValidationException::withMessages(['producto_id' => 'Producto no encontrado o no pertenece al usuario.']);
            }

            if ($data['tipo'] === 'salida') {
                if ($product->stock_actual < $cantidad) {
                    throw ValidationException::withMessages(['cantidad' => 'No hay stock suficiente para esta salida.']);
                }
                $product->stock_actual = $product->stock_actual - $cantidad;
            } else {
                $product->stock_actual = $product->stock_actual + $cantidad;
            }

            $product->save();

            $movement = $this->movements->create([
                'tipo' => $data['tipo'],
                'producto_id' => $product->id,
                'cantidad' => $cantidad,
                'motivo' => $data['motivo'] ?? null,
                'usuario_id' => $data['usuario_id'],
                'fecha' => now(),
            ]);

            return $movement;
        }, 5);
    }

    public function listForUser(int $userId, array $filters = [], int $perPage = 15)
    {
        return $this->movements->paginateForUser($userId, $filters, $perPage);
    }
}
