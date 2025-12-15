<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class pedidos extends Model
{
    protected $table = 'pedidos';

    protected $fillable = [
        'descripcion',
        'direccion_recogida',
        'direccion_entrega',
        'estado',
        'admin_id',
        'domiciliario_id',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    // Relaciones
    public function admin()
    {
        return $this->belongsTo(usuarios::class, 'admin_id');
    }

    public function domiciliario()
    {
        return $this->belongsTo(usuarios::class, 'domiciliario_id');
    }

    // Métodos de verificación de estado
    public function puedeEditar()
    {
        return !in_array($this->estado, ['en_camino', 'entregado']);
    }

    public function puedeCancelar()
    {
        return $this->estado !== 'entregado';
    }

    public function estaDisponible()
    {
        return $this->estado === 'creado' && $this->domiciliario_id === null;
    }
}
