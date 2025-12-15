<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('usuarios', function (Blueprint $table) {
            $table->id();

            $table->string('nombre', 100);
            $table->string('email', 100)->unique();
            $table->string('password');
            $table->rememberToken();

            $table->enum('rol', ['admin', 'usuario', 'domiciliario']);

            $table->string('telefono', 20)->nullable();

            // activar / desactivar usuario
            $table->boolean('activo')->default(true);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('usuarios');
    }
};
