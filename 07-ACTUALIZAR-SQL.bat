@echo off
echo ====================================
echo  DESARROLLO: ACTUALIZAR ESQUEMA SQL
echo ====================================
echo.

echo Este script es para cuando modificas los archivos SQL:
echo   📄 docker\mysql\01-schema.sql (estructura)
echo   📊 docker\mysql\02-seed-data.sql (datos)
echo.
echo Opciones disponibles:
echo   [1] Solo aplicar nuevos datos (RÁPIDO)
echo   [2] Recrear esquema completo (LENTO, pero seguro)
echo   [3] Cancelar
echo.
set /p choice="Elige opción (1-3): "

if "%choice%"=="1" goto SOLO_DATOS
if "%choice%"=="2" goto RECREAR_TODO
if "%choice%"=="3" goto CANCELAR

:SOLO_DATOS
echo.
echo ====================================
echo  APLICANDO SOLO DATOS NUEVOS
echo ====================================
echo.
echo ⚡ Esto es RÁPIDO pero solo funciona si:
echo    - No cambiaste la estructura (01-schema.sql)
echo    - Solo modificaste datos (02-seed-data.sql)
echo.
call 04-ACTUALIZAR-DATOS.bat
goto FIN

:RECREAR_TODO
echo.
echo ====================================
echo  RECREANDO ESQUEMA COMPLETO
echo ====================================
echo.
echo 🔄 Esto es LENTO pero siempre funciona:
echo    - Aplica cambios de estructura Y datos
echo    - Elimina todo y recrea desde cero
echo.
call 03-RESETEAR-BD.bat
goto FIN

:CANCELAR
echo Operación cancelada
goto FIN

:FIN
echo.
echo ====================================
echo  💡 FLUJO DE DESARROLLO RECOMENDADO
echo ====================================
echo.
echo 1. Modifica: docker\mysql\02-seed-data.sql
echo 2. Ejecuta: 07-ACTUALIZAR-SQL.bat
echo 3. Elige opción 1 (Solo datos) - MÁS RÁPIDO
echo.
echo Solo usa opción 2 si cambiaste estructura de tablas
echo.
pause