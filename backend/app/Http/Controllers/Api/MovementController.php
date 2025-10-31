<?php

namespace App\Http\Controllers\Api;

use App\Exports\MovementsExport;
use App\Http\Controllers\Controller;
use App\Http\Requests\MovementRequest;
use App\Services\MovementService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Log;
use Maatwebsite\Excel\Facades\Excel;

class MovementController extends Controller
{
    public function __construct(private MovementService $service) {}

    public function index(Request $request)
    {
        $userId = $request->user()->id;

        $dateFrom = $request->get('date_from');
        $dateTo = $request->get('date_to');

        if ($dateFrom) {
            $dateFrom = Carbon::parse($dateFrom)->startOfDay()->format('Y-m-d H:i:s');
        }

        if ($dateTo) {
            $dateTo = Carbon::parse($dateTo)->endOfDay()->format('Y-m-d H:i:s');
        }

        $filters = [
            'tipo' => $request->get('tipo'),
            'producto_id' => $request->get('producto_id'),
            'date_from' => $dateFrom,
            'date_to' => $dateTo,
        ];

        $perPage = (int) $request->get('per_page', 15);

        $data = $this->service->listForUser($userId, $filters, $perPage);

        return $this->successResponse($data);
    }

    public function store(MovementRequest $request)
    {
        $userId = $request->user()->id;

        $payload = array_merge($request->validated(), ['usuario_id' => $userId]);

        try {
            $movement = $this->service->createMovement($payload);
            
            return $this->successResponse(
                $movement,
                'Movimiento generado correctamente.',
                201
            );
        } catch (ValidationException $e) {
            Log::error('Error al generar un movimiento: ' . $e->getMessage());
            throw $e;
        }
    }

    public function export(Request $request)
    {
        $dateFrom = $request->query('date_from');
        $dateTo = $request->query('date_to');

        if ($dateFrom) {
            $dateFrom = Carbon::parse($dateFrom)->startOfDay()->format('Y-m-d H:i:s');
        }

        if ($dateTo) {
            $dateTo = Carbon::parse($dateTo)->endOfDay()->format('Y-m-d H:i:s');
        }

        $filters = [
            'tipo' => $request->query('tipo'),
            'date_from' => $dateFrom,
            'date_to'   => $dateTo
        ];

        $fileName = 'movimientos_' . now()->format('Ymd_His') . '.xlsx';

        return Excel::download(new MovementsExport($filters), $fileName);
    }
}
