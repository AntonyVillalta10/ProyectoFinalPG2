@echo off
echo ====================================
echo  HOTEL ^& RESTAURANT - ACTUALIZAR DATOS
echo ====================================
echo.

echo [1/3] Verificando que MySQL esté corriendo...
docker ps --filter "name=hotel_restaurant_db" --filter "status=running" | find "hotel_restaurant_db" > nul
if %errorlevel% neq 0 (
    echo ❌ Error: La base de datos no está corriendo
    echo    Ejecuta primero: 01-INICIAR-BD.bat
    pause
    exit /b 1
)
echo ✅ MySQL corriendo

echo.
echo [2/3] Aplicando script de datos actualizado...
docker exec -i hotel_restaurant_db mysql -u hotel_user -p"hotel_pass" hotel_rest < "docker\mysql\02-seed-data.sql"
if %errorlevel% neq 0 (
    echo ❌ Error al aplicar datos actualizados
    echo    Verifica que el archivo docker\mysql\02-seed-data.sql existe
    pause
    exit /b 1
)
echo ✅ Datos actualizados

echo.
echo [3/3] Verificando datos...
docker exec hotel_restaurant_db mysql -u hotel_user -p"hotel_pass" hotel_rest -e "SELECT COUNT(*) as 'Habitaciones' FROM HABITACION; SELECT COUNT(*) as 'Productos Menu' FROM MENU_PRODUCTO;"
echo.
echo ✅ Datos actualizados correctamente
echo.
echo 💡 Usa este script cada vez que modifiques:
echo    - docker\mysql\02-seed-data.sql
echo    - Para aplicar nuevos datos sin recrear todo
echo.
pause