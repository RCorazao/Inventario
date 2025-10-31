<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;

class Product extends BaseModel
{
    use HasFactory;

    protected $fillable = [
        'nombre',
        'sku',
        'usuario_id',
    ];

    protected $casts = [
        'stock_actual' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'usuario_id');
    }
}
