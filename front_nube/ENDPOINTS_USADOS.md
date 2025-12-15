# Endpoints Utilizados en el Frontend

## ✅ Endpoints Implementados

### Autenticación
- ✅ `POST /api/login` - Login (LoginScreen)
- ✅ `POST /api/logout` - Logout (AuthContext, múltiples pantallas)
- ✅ `GET /api/me` - Obtener usuario actual (AuthContext)

### Admin
- ✅ `POST /api/admin/usuarios` - Crear usuario (AdminUsuariosScreen - modal)
- ✅ `GET /api/admin/usuarios` - Listar usuarios (AdminUsuariosScreen)
- ✅ `GET /api/admin/usuarios/{id}` - Ver usuario específico (AdminDetalleUsuarioScreen)
- ✅ `PUT /api/admin/usuarios/{id}/toggle-activo` - Activar/Desactivar usuario (AdminUsuariosScreen, AdminDetalleUsuarioScreen)
- ✅ `DELETE /api/admin/usuarios/{id}` - Eliminar usuario (AdminUsuariosScreen, AdminDetalleUsuarioScreen)
- ✅ `POST /api/admin/pedidos` - Crear pedido (AdminPedidosScreen - modal)
- ✅ `GET /api/admin/pedidos` - Ver todos los pedidos (AdminPedidosScreen)
- ✅ `GET /api/admin/estadisticas` - Estadísticas del sistema (AdminEstadisticasScreen)

### Usuario
- ✅ `POST /api/usuario/pedidos` - Crear pedido (UsuarioCrearPedidoScreen)
- ✅ `GET /api/usuario/pedidos` - Listar mis pedidos (UsuarioPedidosScreen)
- ✅ `GET /api/usuario/pedidos/{id}` - Ver pedido específico (UsuarioDetallePedidoScreen, UsuarioPedidosScreen)
- ✅ `PUT /api/usuario/pedidos/{id}` - Editar pedido (UsuarioEditarPedidoScreen)
- ✅ `POST /api/usuario/pedidos/{id}/cancelar` - Cancelar pedido (UsuarioPedidosScreen, UsuarioDetallePedidoScreen)
- ✅ `GET /api/usuario/estadisticas` - Estadísticas personales (UsuarioEstadisticasScreen)

### Domiciliario
- ✅ `GET /api/domiciliario/pedidos/disponibles` - Ver pedidos disponibles (DomiciliarioDisponiblesScreen)
- ✅ `POST /api/domiciliario/pedidos/{id}/aceptar` - Aceptar pedido (DomiciliarioDisponiblesScreen)
- ✅ `PUT /api/domiciliario/pedidos/{id}/estado` - Cambiar estado del pedido (DomiciliarioHomeScreen, DomiciliarioDetallePedidoScreen)
- ✅ `GET /api/domiciliario/pedidos/{id}` - Ver pedido específico (DomiciliarioHomeScreen, DomiciliarioDisponiblesScreen, DomiciliarioDetallePedidoScreen)
- ✅ `GET /api/domiciliario/estadisticas` - Estadísticas de entregas (DomiciliarioEstadisticasScreen, DomiciliarioHomeScreen)

## 📊 Resumen

**Total de endpoints en el backend:** 20
**Total de endpoints implementados:** 20 ✅

**Todos los endpoints están implementados y funcionando en el frontend.**

## 📱 Pantallas que Usan Cada Endpoint

### Admin
- **AdminUsuariosScreen**: Lista, crea, activa/desactiva, elimina usuarios, navega a detalle
- **AdminDetalleUsuarioScreen**: Ver detalle, activar/desactivar, eliminar usuario específico
- **AdminPedidosScreen**: Lista todos los pedidos, crea nuevos pedidos
- **AdminEstadisticasScreen**: Muestra estadísticas del sistema

### Usuario
- **UsuarioPedidosScreen**: Lista pedidos, cancela pedidos, navega a detalle/editar
- **UsuarioCrearPedidoScreen**: Crea nuevos pedidos
- **UsuarioEditarPedidoScreen**: Edita pedidos existentes
- **UsuarioDetallePedidoScreen**: Ver detalle, editar, cancelar pedido
- **UsuarioEstadisticasScreen**: Muestra estadísticas personales

### Domiciliario
- **DomiciliarioHomeScreen**: Muestra pedido activo, cambia estados, ver detalle
- **DomiciliarioDisponiblesScreen**: Lista pedidos disponibles, acepta pedidos, ver detalle
- **DomiciliarioDetallePedidoScreen**: Ver detalle completo, cambiar estado
- **DomiciliarioEstadisticasScreen**: Muestra estadísticas de entregas

