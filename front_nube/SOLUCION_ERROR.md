# Solución al Error: PlatformConstants could not be found

Este error ocurre cuando los módulos nativos de React Native no se cargan correctamente.

## Solución Paso a Paso:

### 1. Limpiar completamente el proyecto:

```bash
cd front_nube

# Limpiar caché de npm
npm cache clean --force

# Eliminar node_modules y package-lock.json
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json

# Reinstalar dependencias
npm install

# Limpiar caché de Expo
npx expo start --clear
```

### 2. Si el error persiste, reinstalar Expo CLI:

```bash
npm install -g expo-cli@latest
```

### 3. Verificar que estés usando la versión correcta de Node.js:

Expo SDK 54 requiere Node.js 18 o superior.

### 4. Si estás usando un emulador/dispositivo físico:

- **Android**: Cierra completamente el emulador y vuelve a abrirlo
- **iOS**: Limpia el build: `cd ios && xcodebuild clean && cd ..`
- **Expo Go**: Cierra completamente la app y vuelve a abrirla

### 5. Alternativa: Usar Expo Go en lugar de desarrollo nativo:

Si estás intentando ejecutar en modo desarrollo nativo, prueba primero con Expo Go:

```bash
npx expo start
```

Luego escanea el código QR con la app Expo Go en tu teléfono.

### 6. Si nada funciona, crear un nuevo proyecto y copiar archivos:

A veces es más rápido crear un proyecto nuevo de Expo y copiar solo los archivos de código (no node_modules ni configuraciones).


