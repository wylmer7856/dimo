# 🚨 SOLUCIÓN AL ERROR: PlatformConstants

## ⚡ Solución Rápida (3 pasos)

### 1️⃣ Cerrar TODO
- Cierra **Expo Go** en tu teléfono completamente
- Cierra el servidor de Expo (Ctrl+C en la terminal)
- Cierra Visual Studio Code o cualquier editor

### 2️⃣ Ejecutar Limpieza

**En PowerShell (Recomendado):**
```powershell
cd front_nube
.\limpiar.ps1
```

**O manualmente:**
```powershell
cd front_nube
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .expo -ErrorAction SilentlyContinue
npm cache clean --force
npm install
```

### 3️⃣ Iniciar Expo
```bash
npx expo start --clear
```

Luego en tu teléfono:
1. Abre **Expo Go** (ciérralo y vuelve a abrirlo si ya estaba abierto)
2. Escanea el código QR

## ⚠️ IMPORTANTE: Usa Expo Go

Este proyecto está configurado para usar **Expo Go**, NO desarrollo nativo.

- ✅ **CORRECTO**: Usar Expo Go (app del Play Store/App Store)
- ❌ **INCORRECTO**: Intentar compilar como app nativa sin configuración adicional

## 🔍 Si el error persiste:

1. **Verifica Node.js**: Debe ser versión 18 o superior
   ```bash
   node --version
   ```

2. **Reinstala Expo CLI globalmente**:
   ```bash
   npm install -g expo-cli@latest
   ```

3. **Verifica que estés usando Expo Go** y no intentando desarrollo nativo

4. **Limpia el caché de Expo Go** en tu teléfono:
   - Android: Configuración > Apps > Expo Go > Almacenamiento > Limpiar caché
   - iOS: Desinstala y reinstala Expo Go

## 📱 Usando Expo Go

1. Instala **Expo Go** desde:
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [App Store](https://apps.apple.com/app/expo-go/id982107779)

2. Ejecuta `npx expo start --clear`

3. Escanea el código QR con Expo Go

## ✅ Verificación

Si todo está bien, deberías ver:
- El splash screen con la animación Cloud.json (5 segundos)
- Luego la pantalla de login

Si ves el error de PlatformConstants, sigue los pasos de limpieza arriba.


