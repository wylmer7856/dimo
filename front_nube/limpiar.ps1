Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Limpieza Completa del Proyecto Expo" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Paso 1: Detener procesos
Write-Host "[1/6] Deteniendo procesos de Node/Expo..." -ForegroundColor Yellow
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process expo -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
Write-Host "  ✓ Procesos detenidos" -ForegroundColor Green

# Paso 2: Limpiar node_modules
Write-Host "[2/6] Eliminando node_modules..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force "node_modules" -ErrorAction SilentlyContinue
    Write-Host "  ✓ node_modules eliminado" -ForegroundColor Green
} else {
    Write-Host "  ℹ node_modules no existe" -ForegroundColor Gray
}

# Paso 3: Limpiar package-lock.json
Write-Host "[3/6] Eliminando package-lock.json..." -ForegroundColor Yellow
if (Test-Path "package-lock.json") {
    Remove-Item -Force "package-lock.json" -ErrorAction SilentlyContinue
    Write-Host "  ✓ package-lock.json eliminado" -ForegroundColor Green
}

# Paso 4: Limpiar .expo
Write-Host "[4/6] Eliminando cache de Expo..." -ForegroundColor Yellow
if (Test-Path ".expo") {
    Remove-Item -Recurse -Force ".expo" -ErrorAction SilentlyContinue
    Write-Host "  ✓ Cache de Expo eliminado" -ForegroundColor Green
}

# Paso 5: Limpiar cache de npm
Write-Host "[5/6] Limpiando cache de npm..." -ForegroundColor Yellow
npm cache clean --force 2>&1 | Out-Null
Write-Host "  ✓ Cache de npm limpiado" -ForegroundColor Green

# Paso 6: Reinstalar dependencias
Write-Host "[6/6] Reinstalando dependencias..." -ForegroundColor Yellow
Write-Host "  Esto puede tardar varios minutos..." -ForegroundColor Gray
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "  ✓ Dependencias instaladas correctamente" -ForegroundColor Green
} else {
    Write-Host "  ✗ Error al instalar dependencias" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Limpieza Completada!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Ahora ejecuta:" -ForegroundColor Yellow
Write-Host "  npx expo start --clear" -ForegroundColor White
Write-Host ""


