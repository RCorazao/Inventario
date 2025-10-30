<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('movements', function (Blueprint $table) {
            $table->id();
            $table->enum('tipo', ['entrada', 'salida']);
            $table->unsignedBigInteger('producto_id');
            $table->bigInteger('cantidad');
            $table->string('motivo')->nullable();
            $table->unsignedBigInteger('usuario_id');
            $table->timestamp('fecha')->useCurrent();
            $table->timestamps();

            $table->foreign('producto_id')->references('id')->on('products')->onDelete('cascade');
            $table->foreign('usuario_id')->references('id')->on('users')->onDelete('cascade');

            $table->index(['producto_id']);
            $table->index(['usuario_id']);
            $table->index(['tipo']);
            $table->index(['fecha']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('movements');
    }
};
