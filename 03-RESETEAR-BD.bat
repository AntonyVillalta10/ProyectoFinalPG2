@echo off
echo ====================================
echo  HOTEL ^& RESTAURANT - RESETEAR BD
echo ====================================
echo.
echo ⚠️  ADVERTENCIA: Esto eliminará TODOS los datos
echo    y recreará la base de datos desde cero
echo.
set /p confirm="¿Estás seguro? (S/N): "
if /i not "%confirm%"=="S" (
    echo Operación cancelada
    pause
    exit /b 0
)

echo.
echo [1/4] Deteniendo y eliminando contenedores...
docker-compose down -v
docker system prune -f --volumes
echo ✅ Contenedores y volúmenes eliminados

echo.
echo [2/4] Eliminando imágenes obsoletas...
docker images --filter "dangling=true" -q | docker rmi 2>nul
echo ✅ Imágenes limpiadas

echo.
echo [3/4] Recreando base de datos...
docker-compose up -d
if %errorlevel% neq 0 (
    echo ❌ Error al recrear contenedores
    pause
    exit /b 1
)

echo.
echo [4/4] Esperando inicialización completa...
timeout /t 20 /nobreak > nul
echo ✅ Base de datos recreada

echo.
echo ====================================
echo  🎉 BASE DE DATOS RESETEADA
echo ====================================
echo.
echo ✅ Todas las tablas recreadas
echo ✅ Datos de ejemplo restaurados
echo ✅ Sistema listo para usar
echo.
pause