<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UsuariosController;
use App\Http\Controllers\PedidosController;

// Rutas públicas de autenticación
Route::post('/login', [AuthController::class, 'login']);

// Rutas protegidas (requieren autenticación)
Route::middleware('auth:sanctum')->group(function () {
    // Autenticación
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // ============================================
    // RUTAS DE ADMIN
    // ============================================
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        // Gestión de usuarios
        Route::post('/usuarios', [UsuariosController::class, 'store']);
        Route::get('/usuarios', [UsuariosController::class, 'index']);
        Route::get('/usuarios/{id}', [UsuariosController::class, 'show']);
        Route::put('/usuarios/{id}/toggle-activo', [UsuariosController::class, 'toggleActivo']);
        Route::delete('/usuarios/{id}', [UsuariosController::class, 'destroy']);

        // Gestión de pedidos
        Route::post('/pedidos', [PedidosController::class, 'store']);
        Route::get('/pedidos', [PedidosController::class, 'indexAdmin']);

        // Estadísticas
        Route::get('/estadisticas', [UsuariosController::class, 'estadisticas']);
    });

    // ============================================
    // RUTAS DE USUARIO
    // ============================================
    Route::middleware('role:usuario')->prefix('usuario')->group(function () {
        // Gestión de pedidos
        Route::post('/pedidos', [PedidosController::class, 'store']);
        Route::get('/pedidos', [PedidosController::class, 'indexUsuario']);
        Route::get('/pedidos/{id}', [PedidosController::class, 'show']);
        Route::put('/pedidos/{id}', [PedidosController::class, 'update']);
        Route::post('/pedidos/{id}/cancelar', [PedidosController::class, 'cancelar']);

        // Estadísticas
        Route::get('/estadisticas', [PedidosController::class, 'estadisticasUsuario']);
    });

    // ============================================
    // RUTAS DE DOMICILIARIO
    // ============================================
    Route::middleware('role:domiciliario')->prefix('domiciliario')->group(function () {
        // Ver pedidos disponibles
        Route::get('/pedidos/disponibles', [PedidosController::class, 'disponibles']);
        
        // Aceptar pedido
        Route::post('/pedidos/{id}/aceptar', [PedidosController::class, 'aceptar']);
        
        // Cambiar estado del pedido
        Route::put('/pedidos/{id}/estado', [PedidosController::class, 'cambiarEstado']);
        
        // Ver pedido específico
        Route::get('/pedidos/{id}', [PedidosController::class, 'show']);

        // Estadísticas
        Route::get('/estadisticas', [PedidosController::class, 'estadisticasDomiciliario']);
    });
});
