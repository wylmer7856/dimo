<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('pedidos', function (Blueprint $table) {
            $table->id();

            $table->text('descripcion');
            $table->string('direccion_recogida', 255);
            $table->string('direccion_entrega', 255);

            $table->enum('estado', [
                'creado',
                'recogido',
                'en_camino',
                'entregado',
                'cancelado'
            ])->default('creado');

            $table->foreignId('admin_id')
                  ->constrained('usuarios')
                  ->cascadeOnDelete();

            $table->foreignId('domiciliario_id')
                  ->nullable()
                  ->constrained('usuarios')
                  ->nullOnDelete();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pedidos');
    }
};
