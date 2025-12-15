# 🔧 Solución al Error: PlatformConstants could not be found

## ⚠️ IMPORTANTE: Pasos a seguir

### Paso 1: Cerrar TODOS los procesos
1. **Cierra completamente Expo Go** en tu teléfono (ciérralo desde el administrador de tareas)
2. **Cierra el servidor de Expo** si está corriendo (Ctrl+C en la terminal)
3. **Cierra cualquier editor/IDE** que tenga el proyecto abierto

### Paso 2: Ejecutar el script de limpieza

**Opción A - Usando el script automático:**
```bash
cd front_nube
limpiar.bat
```

**Opción B - Manualmente en PowerShell:**
```powershell
cd front_nube

# Detener procesos
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
Get-Process expo -ErrorAction SilentlyContinue | Stop-Process -Force

# Limpiar
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .expo -ErrorAction SilentlyContinue
npm cache clean --force

# Reinstalar
npm install
```

### Paso 3: Iniciar Expo con caché limpio

```bash
npx expo start --clear
```

### Paso 4: En tu teléfono

1. **Cierra completamente Expo Go** (no solo minimizar)
2. **Vuelve a abrir Expo Go**
3. **Escanea el código QR nuevamente**

## 🔍 Si el error persiste:

### Verificar versión de Node.js
```bash
node --version
```
Debe ser Node.js 18 o superior para Expo SDK 54.

### Si estás usando un emulador:
- **Android**: Cierra el emulador completamente y vuelve a abrirlo
- **iOS**: No aplica en Windows

### Alternativa: Usar Expo Go (Recomendado)
Si estás intentando usar desarrollo nativo, es mejor usar **Expo Go** para desarrollo:
1. Instala Expo Go desde Play Store/App Store
2. Ejecuta `npx expo start`
3. Escanea el código QR con Expo Go

## 📝 Notas importantes:

- El error "PlatformConstants" generalmente ocurre cuando los módulos nativos no se inicializan correctamente
- Esto es común cuando hay caché corrupto o dependencias mal instaladas
- Asegúrate de usar **Expo Go** en lugar de desarrollo nativo si no has configurado el entorno nativo


