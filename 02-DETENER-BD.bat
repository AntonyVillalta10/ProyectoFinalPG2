@echo off
echo ====================================
echo  HOTEL ^& RESTAURANT - DETENER BD
echo ====================================
echo.

echo [1/2] Deteniendo contenedores...
docker-compose down
if %errorlevel% neq 0 (
    echo ❌ Error al detener contenedores
    pause
    exit /b 1
)
echo ✅ Contenedores detenidos

echo.
echo [2/2] Verificando estado...
docker ps --filter "name=hotel" --format "table {{.Names}}\t{{.Status}}"
echo.
echo ✅ Base de datos detenida correctamente
echo.
pause