<?php

namespace App\Exports;

use App\Models\Movement;
use Illuminate\Contracts\View\View;
use Maatwebsite\Excel\Concerns\FromView;
use Illuminate\Support\Facades\Auth;

class MovementsExport implements FromView
{
    protected $filters;

    public function __construct(array $filters = [])
    {
        $this->filters = $filters;
    }

    public function view(): View
    {
        $query = Movement::with(['product', 'user'])
            ->where('usuario_id', Auth::id())
            ->orderByDesc('fecha');

        if (!empty($this->filters['tipo'])) {
            $query->where('tipo', $this->filters['tipo']);
        }

        if (!empty($this->filters['date_from']) && !empty($this->filters['date_to'])) {
            $query->whereBetween('fecha', [$this->filters['date_from'], $this->filters['date_to']]);
        }

        $movements = $query->get();

        return view('exports.movements', compact('movements'));
    }
}
