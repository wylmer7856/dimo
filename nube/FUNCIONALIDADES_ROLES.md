# Funcionalidades por Rol

## 👨‍💼 ADMIN (Administrador)

El administrador tiene **control total** del sistema y puede realizar todas las operaciones.

### Gestión de Usuarios:
- ✅ **Crear usuarios** - Puede registrar nuevos usuarios (admin, usuario o domiciliario)
- ✅ **Listar usuarios** - Ver todos los usuarios del sistema
- ✅ **Ver usuario específico** - Ver detalles de un usuario en particular
- ✅ **Activar/Desactivar usuarios** - Activar o desactivar cuentas de usuarios
- ✅ **Eliminar usuarios** - Eliminar usuarios del sistema

### Gestión de Pedidos:
- ✅ **Crear pedidos** - Puede crear pedidos en nombre de cualquier usuario
- ✅ **Ver todos los pedidos** - Acceso completo a todos los pedidos del sistema (de todos los usuarios)

### Estadísticas:
- ✅ **Ver estadísticas del sistema** - Dashboard completo con:
  - Estadísticas de usuarios (total, por rol, activos/inactivos)
  - Estadísticas de pedidos (total, por estado, por período)
  - Top domiciliarios con más entregas
  - Top usuarios con más pedidos creados
  - Pedidos del día, semana y mes

### Endpoints disponibles:
- `POST /api/admin/usuarios` - Crear usuario
- `GET /api/admin/usuarios` - Listar usuarios
- `GET /api/admin/usuarios/{id}` - Ver usuario
- `PUT /api/admin/usuarios/{id}/toggle-activo` - Activar/Desactivar
- `DELETE /api/admin/usuarios/{id}` - Eliminar usuario
- `POST /api/admin/pedidos` - Crear pedido
- `GET /api/admin/pedidos` - Ver todos los pedidos
- `GET /api/admin/estadisticas` - Ver estadísticas

---

## 👤 USUARIO (Cliente)

El usuario puede **gestionar sus propios pedidos** y crear nuevos pedidos.

### Gestión de Pedidos:
- ✅ **Crear pedidos** - Crear nuevos pedidos de domicilio
- ✅ **Listar sus pedidos** - Ver solo los pedidos que él ha creado
- ✅ **Ver pedido específico** - Ver detalles de uno de sus pedidos
- ✅ **Editar pedidos** - Modificar pedidos que aún no están en camino o entregados
  - ⚠️ **Restricción:** No puede editar pedidos en estado "en_camino" o "entregado"
- ✅ **Cancelar pedidos** - Cancelar sus pedidos (excepto los ya entregados)
  - ⚠️ **Restricción:** No puede cancelar pedidos que ya fueron entregados

### Estadísticas:
- ✅ **Ver estadísticas de mis pedidos** - Dashboard personal con:
  - Resumen de pedidos (total, completados, cancelados, en proceso, pendientes)
  - Pedidos por estado
  - Pedidos por período (hoy, esta semana, este mes)
  - Pedido actual en proceso (si tiene uno activo)

### Endpoints disponibles:
- `POST /api/usuario/pedidos` - Crear pedido
- `GET /api/usuario/pedidos` - Listar mis pedidos
- `GET /api/usuario/pedidos/{id}` - Ver pedido
- `PUT /api/usuario/pedidos/{id}` - Editar pedido
- `POST /api/usuario/pedidos/{id}/cancelar` - Cancelar pedido
- `GET /api/usuario/estadisticas` - Ver estadísticas de mis pedidos

---

## 🛵 DOMICILIARIO (Repartidor)

El domiciliario se encarga de **recoger y entregar los pedidos**.

### Gestión de Entregas:
- ✅ **Ver pedidos disponibles** - Ver pedidos que están disponibles para aceptar (estado "creado" y sin asignar)
- ✅ **Aceptar pedido** - Aceptar un pedido para entregarlo
  - ⚠️ **Restricción importante:** Solo puede aceptar **un pedido a la vez**
  - Debe completar el pedido actual antes de aceptar otro
- ✅ **Cambiar estado del pedido** - Actualizar el estado del pedido que tiene asignado:
  - `recogido` - Ya recogió el pedido
  - `en_camino` - Está en camino a la dirección de entrega
  - `entregado` - Ya entregó el pedido (al entregar, queda libre para aceptar otro)
- ✅ **Ver pedido específico** - Ver detalles del pedido que tiene asignado

### Flujo de trabajo del domiciliario:
1. Ver pedidos disponibles → `GET /api/domiciliario/pedidos/disponibles`
2. Aceptar un pedido → `POST /api/domiciliario/pedidos/{id}/aceptar`
3. Cambiar estado a "recogido" → `PUT /api/domiciliario/pedidos/{id}/estado` (estado: "recogido")
4. Cambiar estado a "en_camino" → `PUT /api/domiciliario/pedidos/{id}/estado` (estado: "en_camino")
5. Cambiar estado a "entregado" → `PUT /api/domiciliario/pedidos/{id}/estado` (estado: "entregado")
6. Una vez entregado, puede aceptar otro pedido

### Estadísticas:
- ✅ **Ver estadísticas de mis entregas** - Dashboard personal con:
  - Resumen de entregas (total entregados, total asignados, tiempo promedio)
  - Pedidos por estado
  - Entregas por período (hoy, esta semana, este mes)
  - Pedido activo actual (si tiene uno en proceso)

### Endpoints disponibles:
- `GET /api/domiciliario/pedidos/disponibles` - Ver pedidos disponibles
- `POST /api/domiciliario/pedidos/{id}/aceptar` - Aceptar pedido
- `PUT /api/domiciliario/pedidos/{id}/estado` - Cambiar estado
- `GET /api/domiciliario/pedidos/{id}` - Ver pedido
- `GET /api/domiciliario/estadisticas` - Ver estadísticas de mis entregas

---

## 🔐 Funcionalidades Comunes (Todos los roles)

Todos los usuarios autenticados pueden:
- ✅ **Iniciar sesión** - `POST /api/login`
- ✅ **Cerrar sesión** - `POST /api/logout`
- ✅ **Ver su información** - `GET /api/me`

---

## 📊 Resumen de Permisos

| Funcionalidad | Admin | Usuario | Domiciliario |
|--------------|-------|---------|--------------|
| Crear usuarios | ✅ | ❌ | ❌ |
| Listar usuarios | ✅ | ❌ | ❌ |
| Activar/Desactivar usuarios | ✅ | ❌ | ❌ |
| Eliminar usuarios | ✅ | ❌ | ❌ |
| Crear pedidos | ✅ | ✅ | ❌ |
| Ver todos los pedidos | ✅ | ❌ | ❌ |
| Ver mis pedidos | ❌ | ✅ | ❌ |
| Editar pedidos | ❌ | ✅* | ❌ |
| Cancelar pedidos | ❌ | ✅* | ❌ |
| Ver pedidos disponibles | ❌ | ❌ | ✅ |
| Aceptar pedidos | ❌ | ❌ | ✅ |
| Cambiar estado de pedidos | ❌ | ❌ | ✅ |
| Ver estadísticas | ✅ | ✅ | ✅ |

*Solo sus propios pedidos y con restricciones de estado

---

## ⚠️ Reglas de Negocio Importantes

1. **Usuarios solo pueden editar/cancelar sus propios pedidos**
2. **No se pueden editar pedidos en estado "en_camino" o "entregado"**
3. **No se pueden cancelar pedidos que ya fueron entregados**
4. **Domiciliarios solo pueden aceptar un pedido a la vez**
5. **Solo el admin puede crear nuevos usuarios**
6. **Solo el admin puede ver estadísticas del sistema**

