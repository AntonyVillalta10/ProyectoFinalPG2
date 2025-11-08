@echo off
echo ====================================
echo  HOTEL ^& RESTAURANT - DESARROLLO COMPLETO
echo ====================================
echo.

echo Este script iniciará TODO el entorno de desarrollo:
echo   ✅ Base de datos MySQL (Docker)
echo   ✅ Backend API (Node.js/Express)
echo   ✅ Frontend React (Vite)
echo.
set /p confirm="¿Continuar? (S/N): "
if /i not "%confirm%"=="S" (
    echo Operación cancelada
    pause
    exit /b 0
)

echo.
echo ====================================
echo  [1/3] INICIANDO BASE DE DATOS
echo ====================================
call 01-INICIAR-BD.bat

echo.
echo ====================================
echo  [2/3] PREPARANDO BACKEND
echo ====================================
cd backend
echo Instalando dependencias del backend...
call npm install
call npm run db:generate
echo ✅ Backend preparado

cd..
echo.
echo ====================================
echo  [3/3] INICIANDO SERVIDORES
echo ====================================

echo Iniciando backend en una nueva ventana...
start "Backend API - Hotel Restaurant" cmd /k "cd /d "%~dp0backend" && npm run dev"

timeout /t 3 /nobreak > nul

echo Iniciando frontend en una nueva ventana...
start "Frontend React - Hotel Restaurant" cmd /k "cd /d "%~dp0" && npm run dev"

echo.
echo ====================================
echo  🎉 ENTORNO COMPLETO INICIADO
echo ====================================
echo.
echo 🐳 Base de datos:  http://localhost:8080 (phpMyAdmin)
echo 🔧 Backend API:    http://localhost:3001
echo 🌐 Frontend:       http://localhost:3000
echo.
echo ✅ Todo corriendo en ventanas separadas
echo ✅ Cierra esta ventana cuando termines
echo.
pause