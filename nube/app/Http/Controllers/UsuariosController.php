<?php

namespace App\Http\Controllers;

use App\Models\usuarios;
use App\Models\pedidos;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\DB;

class UsuariosController extends Controller
{
    /**
     * Crear un nuevo usuario (solo admin)
     */
    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:100',
            'email' => 'required|email|max:100|unique:usuarios,email',
            'password' => 'required|string|min:6',
            'telefono' => 'nullable|string|max:20',
            'rol' => 'required|in:admin,usuario,domiciliario',
        ]);

        $usuario = usuarios::create([
            'nombre' => $request->nombre,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'rol' => $request->rol,
            'telefono' => $request->telefono,
            'activo' => $request->activo ?? true,
        ]);

        return response()->json([
            'message' => 'Usuario creado correctamente.',
            'usuario' => $usuario,
        ], 201);
    }

    /**
     * Listar todos los usuarios (solo admin)
     */
    public function index(Request $request)
    {
        $usuarios = usuarios::all();

        return response()->json($usuarios);
    }

    /**
     * Activar/Desactivar usuario (solo admin)
     */
    public function toggleActivo(Request $request, $id)
    {
        $usuario = usuarios::findOrFail($id);

        $usuario->activo = !$usuario->activo;
        $usuario->save();

        return response()->json([
            'message' => $usuario->activo ? 'Usuario activado correctamente.' : 'Usuario desactivado correctamente.',
            'usuario' => $usuario,
        ]);
    }

    /**
     * Eliminar usuario (solo admin)
     */
    public function destroy($id)
    {
        $usuario = usuarios::findOrFail($id);
        $usuario->delete();

        return response()->json([
            'message' => 'Usuario eliminado correctamente.',
        ]);
    }

    /**
     * Ver un usuario específico (solo admin)
     */
    public function show($id)
    {
        $usuario = usuarios::findOrFail($id);

        return response()->json($usuario);
    }

    /**
     * Obtener estadísticas del sistema (solo admin)
     */
    public function estadisticas()
    {
        // Estadísticas de usuarios
        $totalUsuarios = usuarios::count();
        $usuariosPorRol = usuarios::select('rol', DB::raw('count(*) as total'))
            ->groupBy('rol')
            ->get()
            ->pluck('total', 'rol');
        
        $usuariosActivos = usuarios::where('activo', true)->count();
        $usuariosInactivos = usuarios::where('activo', false)->count();

        // Estadísticas de pedidos
        $totalPedidos = pedidos::count();
        $pedidosPorEstado = pedidos::select('estado', DB::raw('count(*) as total'))
            ->groupBy('estado')
            ->get()
            ->pluck('total', 'estado');

        // Pedidos del día actual
        $pedidosHoy = pedidos::whereDate('created_at', today())->count();

        // Pedidos de la semana actual
        $pedidosSemana = pedidos::whereBetween('created_at', [
            now()->startOfWeek(),
            now()->endOfWeek()
        ])->count();

        // Pedidos del mes actual
        $pedidosMes = pedidos::whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->count();

        // Pedidos completados vs cancelados
        $pedidosCompletados = pedidos::where('estado', 'entregado')->count();
        $pedidosCancelados = pedidos::where('estado', 'cancelado')->count();

        // Domiciliarios con más pedidos entregados
        $topDomiciliarios = pedidos::where('estado', 'entregado')
            ->whereNotNull('domiciliario_id')
            ->select('domiciliario_id', DB::raw('count(*) as total_entregados'))
            ->with('domiciliario:id,nombre,email')
            ->groupBy('domiciliario_id')
            ->orderBy('total_entregados', 'desc')
            ->limit(5)
            ->get();

        // Usuarios con más pedidos creados
        $topUsuarios = pedidos::select('admin_id', DB::raw('count(*) as total_pedidos'))
            ->with('admin:id,nombre,email')
            ->groupBy('admin_id')
            ->orderBy('total_pedidos', 'desc')
            ->limit(5)
            ->get();

        // Pedidos pendientes (creados pero no asignados)
        $pedidosPendientes = pedidos::where('estado', 'creado')
            ->whereNull('domiciliario_id')
            ->count();

        // Pedidos en proceso (recogido o en_camino)
        $pedidosEnProceso = pedidos::whereIn('estado', ['recogido', 'en_camino'])->count();

        return response()->json([
            'usuarios' => [
                'total' => $totalUsuarios,
                'por_rol' => [
                    'admin' => $usuariosPorRol->get('admin', 0),
                    'usuario' => $usuariosPorRol->get('usuario', 0),
                    'domiciliario' => $usuariosPorRol->get('domiciliario', 0),
                ],
                'activos' => $usuariosActivos,
                'inactivos' => $usuariosInactivos,
            ],
            'pedidos' => [
                'total' => $totalPedidos,
                'por_estado' => [
                    'creado' => $pedidosPorEstado->get('creado', 0),
                    'recogido' => $pedidosPorEstado->get('recogido', 0),
                    'en_camino' => $pedidosPorEstado->get('en_camino', 0),
                    'entregado' => $pedidosPorEstado->get('entregado', 0),
                    'cancelado' => $pedidosPorEstado->get('cancelado', 0),
                ],
                'hoy' => $pedidosHoy,
                'esta_semana' => $pedidosSemana,
                'este_mes' => $pedidosMes,
                'completados' => $pedidosCompletados,
                'cancelados' => $pedidosCancelados,
                'pendientes' => $pedidosPendientes,
                'en_proceso' => $pedidosEnProceso,
            ],
            'top_domiciliarios' => $topDomiciliarios->map(function ($item) {
                return [
                    'id' => $item->domiciliario_id,
                    'nombre' => $item->domiciliario->nombre ?? 'N/A',
                    'email' => $item->domiciliario->email ?? 'N/A',
                    'total_entregados' => $item->total_entregados,
                ];
            }),
            'top_usuarios' => $topUsuarios->map(function ($item) {
                return [
                    'id' => $item->admin_id,
                    'nombre' => $item->admin->nombre ?? 'N/A',
                    'email' => $item->admin->email ?? 'N/A',
                    'total_pedidos' => $item->total_pedidos,
                ];
            }),
        ]);
    }
}

