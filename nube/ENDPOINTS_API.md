# Documentación de Endpoints API

## Autenticación

### POST `/api/login`
Iniciar sesión
- **Body:**
  ```json
  {
    "email": "usuario@example.com",
    "password": "password123"
  }
  ```
- **Response:** Usuario y token

### POST `/api/logout`
Cerrar sesión (requiere autenticación)
- **Headers:** `Authorization: Bearer {token}`

### GET `/api/me`
Obtener información del usuario autenticado (requiere autenticación)
- **Headers:** `Authorization: Bearer {token}`

---

## 👨‍💼 ADMIN - Gestión de Usuarios

### POST `/api/admin/usuarios`
Crear/Registrar usuario (solo admin puede registrar)
- **Headers:** `Authorization: Bearer {token}`
- **Body:**
  ```json
  {
    "nombre": "María García",
    "email": "maria@example.com",
    "password": "password123",
    "telefono": "0987654321",
    "rol": "domiciliario",
    "activo": true
  }
  ```

### GET `/api/admin/usuarios`
Listar todos los usuarios
- **Headers:** `Authorization: Bearer {token}`

### GET `/api/admin/usuarios/{id}`
Ver usuario específico
- **Headers:** `Authorization: Bearer {token}`

### PUT `/api/admin/usuarios/{id}/toggle-activo`
Activar/Desactivar usuario
- **Headers:** `Authorization: Bearer {token}`

### DELETE `/api/admin/usuarios/{id}`
Eliminar usuario
- **Headers:** `Authorization: Bearer {token}`

### POST `/api/admin/pedidos`
Crear pedido
- **Headers:** `Authorization: Bearer {token}`
- **Body:**
  ```json
  {
    "descripcion": "Pizza grande con pepperoni",
    "direccion_recogida": "Calle Principal 123",
    "direccion_entrega": "Avenida Central 456"
  }
  ```

### GET `/api/admin/pedidos`
Ver todos los pedidos
- **Headers:** `Authorization: Bearer {token}`

### GET `/api/admin/estadisticas`
Obtener estadísticas del sistema
- **Headers:** `Authorization: Bearer {token}`
- **Response:** Retorna estadísticas completas del sistema incluyendo:
  - Estadísticas de usuarios (total, por rol, activos/inactivos)
  - Estadísticas de pedidos (total, por estado, por período)
  - Top domiciliarios con más entregas
  - Top usuarios con más pedidos creados

---

## 👤 USUARIO - Gestión de Pedidos

### POST `/api/usuario/pedidos`
Crear pedido
- **Headers:** `Authorization: Bearer {token}`
- **Body:**
  ```json
  {
    "descripcion": "Pizza grande con pepperoni",
    "direccion_recogida": "Calle Principal 123",
    "direccion_entrega": "Avenida Central 456"
  }
  ```

### GET `/api/usuario/pedidos`
Listar solo mis pedidos
- **Headers:** `Authorization: Bearer {token}`

### GET `/api/usuario/pedidos/{id}`
Ver pedido específico
- **Headers:** `Authorization: Bearer {token}`

### PUT `/api/usuario/pedidos/{id}`
Editar pedido (solo si no está en camino o entregado)
- **Headers:** `Authorization: Bearer {token}`
- **Body:**
  ```json
  {
    "descripcion": "Pizza grande con pepperoni y queso extra",
    "direccion_recogida": "Calle Principal 123",
    "direccion_entrega": "Avenida Central 789"
  }
  ```

### POST `/api/usuario/pedidos/{id}/cancelar`
Cancelar pedido
- **Headers:** `Authorization: Bearer {token}`

### GET `/api/usuario/estadisticas`
Ver estadísticas de mis pedidos
- **Headers:** `Authorization: Bearer {token}`
- **Response:** Retorna estadísticas de los pedidos del usuario:
  - Resumen (total, completados, cancelados, en proceso, pendientes)
  - Pedidos por estado
  - Pedidos por período (hoy, esta semana, este mes)
  - Pedido actual en proceso (si existe)

---

## 🛵 DOMICILIARIO - Gestión de Entregas

### GET `/api/domiciliario/pedidos/disponibles`
Ver pedidos disponibles para aceptar
- **Headers:** `Authorization: Bearer {token}`

### POST `/api/domiciliario/pedidos/{id}/aceptar`
Aceptar un pedido (solo uno a la vez)
- **Headers:** `Authorization: Bearer {token}`

### PUT `/api/domiciliario/pedidos/{id}/estado`
Cambiar estado del pedido
- **Headers:** `Authorization: Bearer {token}`
- **Body:**
  ```json
  {
    "estado": "en_camino"
  }
  ```
- **Estados permitidos:** `recogido`, `en_camino`, `entregado`

### GET `/api/domiciliario/pedidos/{id}`
Ver pedido específico
- **Headers:** `Authorization: Bearer {token}`

### GET `/api/domiciliario/estadisticas`
Ver estadísticas de mis entregas
- **Headers:** `Authorization: Bearer {token}`
- **Response:** Retorna estadísticas de las entregas del domiciliario:
  - Resumen (total entregados, total asignados, tiempo promedio)
  - Pedidos por estado
  - Entregas por período (hoy, esta semana, este mes)
  - Pedido activo actual (si existe)

---

## Notas Importantes

1. **Autenticación:** Todas las rutas (excepto login) requieren el header:
   ```
   Authorization: Bearer {token}
   ```

2. **Roles:** Los endpoints están protegidos por roles. Solo los usuarios con el rol correspondiente pueden acceder.

3. **Reglas de Negocio:**
   - Los usuarios solo pueden editar/cancelar sus propios pedidos
   - Los pedidos no se pueden editar si están "en_camino" o "entregado"
   - Los domiciliarios solo pueden aceptar un pedido a la vez
   - Los pedidos cancelados no pueden ser entregados

4. **Estados de Pedidos:**
   - `creado`: Pedido recién creado
   - `recogido`: Domiciliario recogió el pedido
   - `en_camino`: Pedido en tránsito
   - `entregado`: Pedido entregado
   - `cancelado`: Pedido cancelado

