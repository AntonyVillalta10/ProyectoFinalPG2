@echo off
echo ====================================
echo  HOTEL ^& RESTAURANT - BACKEND SERVER
echo ====================================
echo.

echo [1/5] Verificando base de datos...
docker ps --filter "name=hotel_restaurant_db" --filter "status=running" | find "hotel_restaurant_db" > nul
if %errorlevel% neq 0 (
    echo ❌ Error: La base de datos no está corriendo
    echo    Ejecuta primero: 01-INICIAR-BD.bat
    pause
    exit /b 1
)
echo ✅ Base de datos corriendo

echo.
echo [2/5] Cambiando a directorio backend...
cd backend
if %errorlevel% neq 0 (
    echo ❌ Error: No se encontró la carpeta backend
    pause
    exit /b 1
)
echo ✅ En directorio backend

echo.
echo [3/5] Instalando dependencias...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Error al instalar dependencias
    echo    Verifica que Node.js esté instalado
    pause
    exit /b 1
)
echo ✅ Dependencias instaladas

echo.
echo [4/5] Generando cliente Prisma...
call npm run db:generate
if %errorlevel% neq 0 (
    echo ❌ Error al generar cliente Prisma
    pause
    exit /b 1
)
echo ✅ Cliente Prisma generado

echo.
echo [5/5] Iniciando servidor backend...
echo ====================================
echo  🚀 SERVIDOR BACKEND INICIANDO
echo ====================================
echo.
echo 🌐 API URL:      http://localhost:3001
echo 📋 Health:      http://localhost:3001/health
echo 📚 Docs:        http://localhost:3001/
echo.
echo ✅ Presiona Ctrl+C para detener
echo.
call npm run dev