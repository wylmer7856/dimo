@echo off
echo Deteniendo procesos de Node/Expo...
taskkill /F /IM node.exe 2>nul
taskkill /F /IM expo.exe 2>nul
timeout /t 2 /nobreak >nul

echo Limpiando node_modules...
if exist node_modules (
    rmdir /s /q node_modules
)

echo Limpiando package-lock.json...
if exist package-lock.json (
    del /f /q package-lock.json
)

echo Limpiando cache de npm...
call npm cache clean --force

echo Limpiando cache de Expo...
if exist .expo (
    rmdir /s /q .expo
)

echo Limpiando cache de Metro...
if exist node_modules\.cache (
    rmdir /s /q node_modules\.cache
)

echo Reinstalando dependencias...
call npm install

echo.
echo Limpieza completada! Ahora ejecuta: npx expo start --clear
pause


