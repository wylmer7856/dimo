# Domi Express - App Mobile

Aplicación móvil React Native con Expo para la gestión de pedidos de domicilio.

## 🚀 Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar el servidor de desarrollo:
```bash
npm start
```

3. Escanear el código QR con Expo Go (Android) o la cámara (iOS)

## 📱 Estructura del Proyecto

```
front_nube/
├── config/          # Configuración de API
├── context/         # Contextos de React (Auth)
├── services/         # Servicios para consumir API
├── screens/          # Pantallas de la app
│   ├── admin/       # Pantallas para admin
│   ├── usuario/     # Pantallas para usuario
│   └── domiciliario/ # Pantallas para domiciliario
├── components/      # Componentes reutilizables
├── navigation/      # Configuración de navegación
└── App.js          # Componente principal
```

## 🔧 Configuración

Asegúrate de que la URL de la API en `config/api.js` apunte a tu backend Laravel:

```javascript
export const API_BASE_URL = 'http://127.0.0.1:8000/api';
```

Si usas un dispositivo físico, cambia `127.0.0.1` por la IP de tu computadora en la red local.

## 📦 Dependencias Principales

- **expo**: Framework para React Native
- **@react-navigation**: Navegación entre pantallas
- **axios**: Cliente HTTP para API
- **@react-native-async-storage**: Almacenamiento local
- **expo-linear-gradient**: Gradientes para diseño

## 🎨 Características

- ✅ Autenticación con tokens
- ✅ Navegación por roles (Admin, Usuario, Domiciliario)
- ✅ Diseño moderno y profesional
- ✅ Consumo completo de la API
- ✅ Gestión de estado con Context API

## 👥 Roles

- **Admin**: Gestión de usuarios, pedidos y estadísticas
- **Usuario**: Crear y gestionar sus pedidos
- **Domiciliario**: Aceptar y entregar pedidos


