<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class usuarios extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $table = 'usuarios';

    protected $fillable = [
        'nombre',
        'email',
        'password',
        'rol',
        'telefono',
        'activo',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'activo' => 'boolean',
        'password' => 'hashed',
    ];

    // Relaciones
    public function pedidosComoAdmin()
    {
        return $this->hasMany(pedidos::class, 'admin_id');
    }

    public function pedidosComoDomiciliario()
    {
        return $this->hasMany(pedidos::class, 'domiciliario_id');
    }

    // Métodos de verificación de rol
    public function esAdmin()
    {
        return $this->rol === 'admin';
    }

    public function esUsuario()
    {
        return $this->rol === 'usuario';
    }

    public function esDomiciliario()
    {
        return $this->rol === 'domiciliario';
    }
}
