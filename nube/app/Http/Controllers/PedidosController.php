<?php

namespace App\Http\Controllers;

use App\Models\pedidos;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\DB;

class PedidosController extends Controller
{
    /**
     * Ver todos los pedidos (solo admin)
     */
    public function indexAdmin(Request $request)
    {
        $pedidos = pedidos::with(['admin', 'domiciliario'])->get();

        return response()->json($pedidos);
    }

    /**
     * Crear pedido (admin y usuario)
     */
    public function store(Request $request)
    {
        $request->validate([
            'descripcion' => 'required|string',
            'direccion_recogida' => 'required|string|max:255',
            'direccion_entrega' => 'required|string|max:255',
        ]);

        $pedido = pedidos::create([
            'descripcion' => $request->descripcion,
            'direccion_recogida' => $request->direccion_recogida,
            'direccion_entrega' => $request->direccion_entrega,
            'estado' => 'creado',
            'admin_id' => $request->user()->id,
        ]);

        return response()->json([
            'message' => 'Pedido creado correctamente.',
            'pedido' => $pedido->load(['admin', 'domiciliario']),
        ], 201);
    }

    /**
     * Listar solo los pedidos del usuario autenticado (solo usuario)
     */
    public function indexUsuario(Request $request)
    {
        $pedidos = pedidos::where('admin_id', $request->user()->id)
            ->with(['admin', 'domiciliario'])
            ->get();

        return response()->json($pedidos);
    }

    /**
     * Editar pedido (solo usuario, si no está en camino o entregado)
     */
    public function update(Request $request, $id)
    {
        $pedido = pedidos::findOrFail($id);

        // Verificar que el pedido pertenece al usuario
        if ($pedido->admin_id !== $request->user()->id) {
            return response()->json([
                'message' => 'No tienes permisos para editar este pedido.'
            ], 403);
        }

        // Verificar que el pedido puede ser editado
        if (!$pedido->puedeEditar()) {
            return response()->json([
                'message' => 'No se puede editar un pedido que está en camino o entregado.'
            ], 400);
        }

        $request->validate([
            'descripcion' => 'sometimes|required|string',
            'direccion_recogida' => 'sometimes|required|string|max:255',
            'direccion_entrega' => 'sometimes|required|string|max:255',
        ]);

        $pedido->update($request->only(['descripcion', 'direccion_recogida', 'direccion_entrega']));

        return response()->json([
            'message' => 'Pedido actualizado correctamente.',
            'pedido' => $pedido->load(['admin', 'domiciliario']),
        ]);
    }

    /**
     * Cancelar pedido (solo usuario)
     */
    public function cancelar(Request $request, $id)
    {
        $pedido = pedidos::findOrFail($id);

        // Verificar que el pedido pertenece al usuario
        if ($pedido->admin_id !== $request->user()->id) {
            return response()->json([
                'message' => 'No tienes permisos para cancelar este pedido.'
            ], 403);
        }

        // Verificar que el pedido puede ser cancelado
        if (!$pedido->puedeCancelar()) {
            return response()->json([
                'message' => 'No se puede cancelar un pedido que ya fue entregado.'
            ], 400);
        }

        $pedido->estado = 'cancelado';
        $pedido->domiciliario_id = null; // Liberar al domiciliario si estaba asignado
        $pedido->save();

        return response()->json([
            'message' => 'Pedido cancelado correctamente.',
            'pedido' => $pedido->load(['admin', 'domiciliario']),
        ]);
    }

    /**
     * Ver pedidos disponibles (solo domiciliario)
     */
    public function disponibles(Request $request)
    {
        $pedidos = pedidos::where('estado', 'creado')
            ->whereNull('domiciliario_id')
            ->with(['admin'])
            ->get();

        return response()->json($pedidos);
    }

    /**
     * Aceptar un pedido (solo domiciliario, solo uno a la vez)
     */
    public function aceptar(Request $request, $id)
    {
        $domiciliario = $request->user();

        // Verificar que el domiciliario no tiene un pedido activo
        $pedidoActivo = pedidos::where('domiciliario_id', $domiciliario->id)
            ->whereIn('estado', ['creado', 'recogido', 'en_camino'])
            ->first();

        if ($pedidoActivo) {
            return response()->json([
                'message' => 'Ya tienes un pedido activo. Debes completarlo antes de aceptar otro.',
                'pedido_activo' => $pedidoActivo,
            ], 400);
        }

        $pedido = pedidos::findOrFail($id);

        // Verificar que el pedido está disponible
        if (!$pedido->estaDisponible()) {
            return response()->json([
                'message' => 'Este pedido no está disponible para aceptar.'
            ], 400);
        }

        $pedido->domiciliario_id = $domiciliario->id;
        $pedido->estado = 'recogido';
        $pedido->save();

        return response()->json([
            'message' => 'Pedido aceptado correctamente.',
            'pedido' => $pedido->load(['admin', 'domiciliario']),
        ]);
    }

    /**
     * Cambiar estado del pedido (solo domiciliario, solo su pedido)
     */
    public function cambiarEstado(Request $request, $id)
    {
        $pedido = pedidos::findOrFail($id);

        // Verificar que el pedido pertenece al domiciliario
        if ($pedido->domiciliario_id !== $request->user()->id) {
            return response()->json([
                'message' => 'No tienes permisos para cambiar el estado de este pedido.'
            ], 403);
        }

        $request->validate([
            'estado' => [
                'required',
                Rule::in(['recogido', 'en_camino', 'entregado']),
            ],
        ]);

        $estadoAnterior = $pedido->estado;
        $pedido->estado = $request->estado;
        $pedido->save();

        // Si el pedido fue entregado, liberar al domiciliario
        if ($request->estado === 'entregado') {
            // El domiciliario ya puede aceptar otro pedido
        }

        return response()->json([
            'message' => 'Estado del pedido actualizado correctamente.',
            'pedido' => $pedido->load(['admin', 'domiciliario']),
            'estado_anterior' => $estadoAnterior,
            'estado_actual' => $pedido->estado,
        ]);
    }

    /**
     * Ver pedido específico (según rol)
     */
    public function show(Request $request, $id)
    {
        $pedido = pedidos::with(['admin', 'domiciliario'])->findOrFail($id);
        $usuario = $request->user();

        // Admin puede ver todos los pedidos
        if ($usuario->esAdmin()) {
            return response()->json($pedido);
        }

        // Usuario solo puede ver sus propios pedidos
        if ($usuario->esUsuario() && $pedido->admin_id !== $usuario->id) {
            return response()->json([
                'message' => 'No tienes permisos para ver este pedido.'
            ], 403);
        }

        // Domiciliario solo puede ver sus propios pedidos
        if ($usuario->esDomiciliario() && $pedido->domiciliario_id !== $usuario->id) {
            return response()->json([
                'message' => 'No tienes permisos para ver este pedido.'
            ], 403);
        }

        return response()->json($pedido);
    }

    /**
     * Estadísticas del usuario (solo usuario)
     */
    public function estadisticasUsuario(Request $request)
    {
        $usuarioId = $request->user()->id;

        // Total de pedidos del usuario
        $totalPedidos = pedidos::where('admin_id', $usuarioId)->count();

        // Pedidos por estado
        $pedidosPorEstado = pedidos::where('admin_id', $usuarioId)
            ->select('estado', DB::raw('count(*) as total'))
            ->groupBy('estado')
            ->get()
            ->pluck('total', 'estado');

        // Pedidos del día actual
        $pedidosHoy = pedidos::where('admin_id', $usuarioId)
            ->whereDate('created_at', today())
            ->count();

        // Pedidos de la semana actual
        $pedidosSemana = pedidos::where('admin_id', $usuarioId)
            ->whereBetween('created_at', [
                now()->startOfWeek(),
                now()->endOfWeek()
            ])
            ->count();

        // Pedidos del mes actual
        $pedidosMes = pedidos::where('admin_id', $usuarioId)
            ->whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->count();

        // Pedidos completados
        $pedidosCompletados = pedidos::where('admin_id', $usuarioId)
            ->where('estado', 'entregado')
            ->count();

        // Pedidos cancelados
        $pedidosCancelados = pedidos::where('admin_id', $usuarioId)
            ->where('estado', 'cancelado')
            ->count();

        // Pedidos en proceso (recogido o en_camino)
        $pedidosEnProceso = pedidos::where('admin_id', $usuarioId)
            ->whereIn('estado', ['recogido', 'en_camino'])
            ->count();

        // Pedidos pendientes (creados pero sin asignar)
        $pedidosPendientes = pedidos::where('admin_id', $usuarioId)
            ->where('estado', 'creado')
            ->whereNull('domiciliario_id')
            ->count();

        // Pedido actual en proceso (si existe)
        $pedidoActual = pedidos::where('admin_id', $usuarioId)
            ->whereIn('estado', ['creado', 'recogido', 'en_camino'])
            ->with(['domiciliario:id,nombre,email,telefono'])
            ->latest()
            ->first();

        return response()->json([
            'resumen' => [
                'total_pedidos' => $totalPedidos,
                'completados' => $pedidosCompletados,
                'cancelados' => $pedidosCancelados,
                'en_proceso' => $pedidosEnProceso,
                'pendientes' => $pedidosPendientes,
            ],
            'por_estado' => [
                'creado' => $pedidosPorEstado->get('creado', 0),
                'recogido' => $pedidosPorEstado->get('recogido', 0),
                'en_camino' => $pedidosPorEstado->get('en_camino', 0),
                'entregado' => $pedidosPorEstado->get('entregado', 0),
                'cancelado' => $pedidosPorEstado->get('cancelado', 0),
            ],
            'por_periodo' => [
                'hoy' => $pedidosHoy,
                'esta_semana' => $pedidosSemana,
                'este_mes' => $pedidosMes,
            ],
            'pedido_actual' => $pedidoActual ? [
                'id' => $pedidoActual->id,
                'descripcion' => $pedidoActual->descripcion,
                'estado' => $pedidoActual->estado,
                'direccion_recogida' => $pedidoActual->direccion_recogida,
                'direccion_entrega' => $pedidoActual->direccion_entrega,
                'domiciliario' => $pedidoActual->domiciliario ? [
                    'nombre' => $pedidoActual->domiciliario->nombre,
                    'email' => $pedidoActual->domiciliario->email,
                    'telefono' => $pedidoActual->domiciliario->telefono,
                ] : null,
                'created_at' => $pedidoActual->created_at,
            ] : null,
        ]);
    }

    /**
     * Estadísticas del domiciliario (solo domiciliario)
     */
    public function estadisticasDomiciliario(Request $request)
    {
        $domiciliarioId = $request->user()->id;

        // Total de pedidos entregados
        $totalEntregados = pedidos::where('domiciliario_id', $domiciliarioId)
            ->where('estado', 'entregado')
            ->count();

        // Pedidos por estado
        $pedidosPorEstado = pedidos::where('domiciliario_id', $domiciliarioId)
            ->select('estado', DB::raw('count(*) as total'))
            ->groupBy('estado')
            ->get()
            ->pluck('total', 'estado');

        // Pedidos entregados del día actual
        $entregadosHoy = pedidos::where('domiciliario_id', $domiciliarioId)
            ->where('estado', 'entregado')
            ->whereDate('updated_at', today())
            ->count();

        // Pedidos entregados de la semana actual
        $entregadosSemana = pedidos::where('domiciliario_id', $domiciliarioId)
            ->where('estado', 'entregado')
            ->whereBetween('updated_at', [
                now()->startOfWeek(),
                now()->endOfWeek()
            ])
            ->count();

        // Pedidos entregados del mes actual
        $entregadosMes = pedidos::where('domiciliario_id', $domiciliarioId)
            ->where('estado', 'entregado')
            ->whereMonth('updated_at', now()->month)
            ->whereYear('updated_at', now()->year)
            ->count();

        // Pedido actual activo (si existe)
        $pedidoActivo = pedidos::where('domiciliario_id', $domiciliarioId)
            ->whereIn('estado', ['creado', 'recogido', 'en_camino'])
            ->with(['admin:id,nombre,email,telefono'])
            ->latest()
            ->first();

        // Tiempo promedio de entrega (en minutos) - solo pedidos entregados
        // Usar consulta compatible con MySQL y SQLite
        $pedidosEntregados = pedidos::where('domiciliario_id', $domiciliarioId)
            ->where('estado', 'entregado')
            ->whereNotNull('created_at')
            ->whereNotNull('updated_at')
            ->get();

        $tiempoPromedio = 0;
        if ($pedidosEntregados->count() > 0) {
            $totalMinutos = $pedidosEntregados->sum(function ($pedido) {
                return $pedido->created_at->diffInMinutes($pedido->updated_at);
            });
            $tiempoPromedio = round($totalMinutos / $pedidosEntregados->count(), 2);
        }

        // Total de pedidos asignados (todos los estados)
        $totalAsignados = pedidos::where('domiciliario_id', $domiciliarioId)->count();

        return response()->json([
            'resumen' => [
                'total_entregados' => $totalEntregados,
                'total_asignados' => $totalAsignados,
                'tiempo_promedio_minutos' => $tiempoPromedio,
            ],
            'por_estado' => [
                'recogido' => $pedidosPorEstado->get('recogido', 0),
                'en_camino' => $pedidosPorEstado->get('en_camino', 0),
                'entregado' => $pedidosPorEstado->get('entregado', 0),
            ],
            'entregas_por_periodo' => [
                'hoy' => $entregadosHoy,
                'esta_semana' => $entregadosSemana,
                'este_mes' => $entregadosMes,
            ],
            'pedido_activo' => $pedidoActivo ? [
                'id' => $pedidoActivo->id,
                'descripcion' => $pedidoActivo->descripcion,
                'estado' => $pedidoActivo->estado,
                'direccion_recogida' => $pedidoActivo->direccion_recogida,
                'direccion_entrega' => $pedidoActivo->direccion_entrega,
                'cliente' => $pedidoActivo->admin ? [
                    'nombre' => $pedidoActivo->admin->nombre,
                    'email' => $pedidoActivo->admin->email,
                    'telefono' => $pedidoActivo->admin->telefono,
                ] : null,
                'created_at' => $pedidoActivo->created_at,
            ] : null,
        ]);
    }
}

