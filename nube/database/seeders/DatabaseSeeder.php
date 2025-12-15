<?php

namespace Database\Seeders;

use App\Models\usuarios;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Crear usuario administrador
        usuarios::create([
            'nombre' => 'Administrador',
            'email' => 'admin@example.com',
            'password' => Hash::make('admin123'),
            'rol' => 'admin',
            'telefono' => '1234567890',
            'activo' => true,
        ]);
    }
}
