# Rutas Correctas de la API

## ⚠️ IMPORTANTE: Rutas con Prefijo

Todas las rutas de admin, usuario y domiciliario tienen prefijos. **NO uses `/api/usuarios`**, usa `/api/admin/usuarios`.

---

## 🔐 Autenticación (Públicas)

- `POST /api/login` - Iniciar sesión
- `POST /api/logout` - Cerrar sesión (requiere token)
- `GET /api/me` - Ver usuario actual (requiere token)

---

## 👨‍💼 ADMIN - Rutas con prefijo `/api/admin/`

### Gestión de Usuarios:
- ✅ `POST /api/admin/usuarios` - Crear usuario
- ✅ `GET /api/admin/usuarios` - Listar usuarios
- ✅ `GET /api/admin/usuarios/{id}` - Ver usuario
- ✅ `PUT /api/admin/usuarios/{id}/toggle-activo` - Activar/Desactivar
- ✅ `DELETE /api/admin/usuarios/{id}` - Eliminar usuario

### Pedidos:
- ✅ `POST /api/admin/pedidos` - Crear pedido
- ✅ `GET /api/admin/pedidos` - Ver todos los pedidos

### Estadísticas:
- ✅ `GET /api/admin/estadisticas` - Ver estadísticas del sistema

---

## 👤 USUARIO - Rutas con prefijo `/api/usuario/`

- ✅ `POST /api/usuario/pedidos` - Crear pedido
- ✅ `GET /api/usuario/pedidos` - Listar mis pedidos
- ✅ `GET /api/usuario/pedidos/{id}` - Ver pedido
- ✅ `PUT /api/usuario/pedidos/{id}` - Editar pedido
- ✅ `POST /api/usuario/pedidos/{id}/cancelar` - Cancelar pedido
- ✅ `GET /api/usuario/estadisticas` - Ver estadísticas de mis pedidos

---

## 🛵 DOMICILIARIO - Rutas con prefijo `/api/domiciliario/`

- ✅ `GET /api/domiciliario/pedidos/disponibles` - Ver disponibles
- ✅ `POST /api/domiciliario/pedidos/{id}/aceptar` - Aceptar pedido
- ✅ `PUT /api/domiciliario/pedidos/{id}/estado` - Cambiar estado
- ✅ `GET /api/domiciliario/pedidos/{id}` - Ver pedido
- ✅ `GET /api/domiciliario/estadisticas` - Ver estadísticas de mis entregas

---

## 📝 Cómo usar las rutas:

1. **Primero haz login:**
   ```
   POST http://127.0.0.1:8000/api/login
   Body: {
     "email": "admin@example.com",
     "password": "admin123"
   }
   ```

2. **Copia el token** de la respuesta

3. **Usa el token en el header** de todas las peticiones:
   ```
   Authorization: Bearer {tu_token_aqui}
   ```

4. **Para crear un usuario como admin, usa:**
   ```
   POST http://127.0.0.1:8000/api/admin/usuarios
   Headers: Authorization: Bearer {token}
   Body: {
     "nombre": "Alex cañon",
     "email": "alex@gmail.com",
     "password": "123456789",
     "rol": "usuario",
     "telefono": "3001234567",
     "activo": true
   }
   ```

---

## ❌ Errores Comunes:

- ❌ `POST /api/usuarios` → **NO EXISTE**
- ✅ `POST /api/admin/usuarios` → **CORRECTO**

- ❌ `GET /api/pedidos` → **NO EXISTE**
- ✅ `GET /api/admin/pedidos` → **CORRECTO** (si eres admin)
- ✅ `GET /api/usuario/pedidos` → **CORRECTO** (si eres usuario)

