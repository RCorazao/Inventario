<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;

class Movement extends BaseModel
{
    use HasFactory;

    protected $fillable = [
        'tipo',
        'producto_id',
        'cantidad',
        'motivo',
        'usuario_id',
        'fecha',
    ];

    protected $casts = [
        'cantidad' => 'integer',
        'fecha' => 'datetime',
    ];

    public function product()
    {
        return $this->belongsTo(Product::class, 'producto_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'usuario_id');
    }
}
