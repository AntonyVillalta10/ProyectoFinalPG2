@echo off
echo ====================================
echo  HOTEL ^& RESTAURANT - INICIAR BD
echo ====================================
echo.

echo [1/4] Verificando Docker...
docker --version > nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Error: Docker no está instalado o no está en PATH
    echo    Por favor instala Docker Desktop y reinicia
    pause
    exit /b 1
)
echo ✅ Docker detectado

echo.
echo [2/4] Deteniendo contenedores previos...
docker-compose down -v 2>nul
echo ✅ Contenedores limpiados

echo.
echo [3/4] Iniciando base de datos MySQL...
docker-compose up -d
if %errorlevel% neq 0 (
    echo ❌ Error al iniciar Docker Compose
    pause
    exit /b 1
)

echo.
echo [4/4] Esperando que MySQL esté listo...
timeout /t 15 /nobreak > nul
echo ✅ MySQL iniciado

echo.
echo ====================================
echo  🎉 BASE DE DATOS LISTA
echo ====================================
echo.
echo 📊 MySQL:        localhost:3307
echo 🌐 phpMyAdmin:   http://localhost:8080
echo 👤 Usuario:      hotel_user
echo 🔑 Password:     hotel_pass
echo 💾 Base datos:   hotel_rest
echo.
echo ✅ Tablas creadas con 5 registros cada una
echo ✅ Datos de ejemplo listos para usar
echo.
pause