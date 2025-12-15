# 🚀 Instrucciones para Ejecutar la App

## 📋 Requisitos Previos

1. Node.js instalado (versión 16 o superior)
2. Expo CLI instalado globalmente: `npm install -g expo-cli`
3. Expo Go instalado en tu dispositivo móvil:
   - [Android - Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

## 🔧 Pasos para Ejecutar

### 1. Instalar Dependencias

```bash
cd front_nube
npm install
```

### 2. Configurar la URL de la API

Edita el archivo `config/api.js` y asegúrate de que la URL apunte a tu backend:

```javascript
export const API_BASE_URL = 'http://127.0.0.1:8000/api';
```

**⚠️ IMPORTANTE:** Si vas a probar en un dispositivo físico:
- Cambia `127.0.0.1` por la IP de tu computadora en la red local
- Ejemplo: `http://192.168.1.100:8000/api`
- Asegúrate de que el backend Laravel esté corriendo y accesible

### 3. Iniciar el Servidor de Desarrollo

```bash
npm start
```

Esto abrirá Expo DevTools en tu navegador.

### 4. Ejecutar en tu Dispositivo

**Opción A - Con QR Code:**
- Abre Expo Go en tu dispositivo
- Escanea el código QR que aparece en la terminal o en el navegador
- Android: Usa la app Expo Go
- iOS: Usa la cámara nativa

**Opción B - Con comandos:**
```bash
# Para Android
npm run android

# Para iOS (solo en Mac)
npm run ios

# Para Web
npm run web
```

## 🔐 Credenciales de Prueba

### Admin
- Email: `admin@example.com`
- Password: `admin123`

## 📱 Estructura de la App

### 👨‍💼 Admin
- **Home**: Panel principal con acceso rápido
- **Usuarios**: Gestión completa de usuarios
- **Pedidos**: Ver todos los pedidos del sistema
- **Estadísticas**: Dashboard con métricas

### 👤 Usuario
- **Home**: Panel principal
- **Pedidos**: Ver y gestionar mis pedidos
- **Crear Pedido**: Formulario para crear nuevos pedidos
- **Estadísticas**: Mis estadísticas personales

### 🛵 Domiciliario
- **Home**: Panel principal
- **Disponibles**: Ver y aceptar pedidos disponibles
- **Estadísticas**: Estadísticas de entregas

## 🎨 Características del Diseño

- ✅ Diseño moderno con gradientes
- ✅ Componentes reutilizables
- ✅ Navegación intuitiva con tabs
- ✅ Pull to refresh en listas
- ✅ Manejo de errores y loading states
- ✅ Colores y badges por estado

## 🐛 Solución de Problemas

### Error de conexión con la API
- Verifica que el backend Laravel esté corriendo
- Revisa la URL en `config/api.js`
- Si usas dispositivo físico, usa la IP de tu red local

### Error al instalar dependencias
```bash
rm -rf node_modules
npm install
```

### La app no se actualiza
- Agita el dispositivo y selecciona "Reload"
- O presiona `r` en la terminal donde corre Expo

## 📝 Notas

- La app usa AsyncStorage para guardar el token de autenticación
- El token se envía automáticamente en todas las peticiones
- Si el token expira, se redirige automáticamente al login


