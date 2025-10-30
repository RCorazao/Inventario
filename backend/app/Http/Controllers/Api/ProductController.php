<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProductRequest;
use App\Services\ProductService;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function __construct(private ProductService $service) {}

    public function index(Request $request)
    {
        $userId = $request->user()->id;
        $products = $this->service->list($userId, $request->get('per_page', 10));

        return $this->successResponse($products);
    }

    public function store(ProductRequest $request)
    {
        $userId = $request->user()->id;
        $product = $this->service->create($request->validated(), $userId);

        return $this->successResponse(
            $product,
            'Producto agregado correctamente.',
            201
        );
    }

    public function show(int $id, Request $request)
    {
        $userId = $request->user()->id;
        $product = $this->service->show($id, $userId);

        return $this->successResponse($product);
    }

    public function update(ProductRequest $request, int $id)
    {
        $userId = $request->user()->id;
        $product = $this->service->update($id, $request->validated(), $userId);

        return $this->successResponse(
            $product,
            'Producto actualizado correctamente.'
        );
    }

    public function destroy(int $id, Request $request)
    {
        $userId = $request->user()->id;
        $this->service->delete($id, $userId);

        return $this->successResponse(null, 'Producto eliminado correctamente.');
    }
}
