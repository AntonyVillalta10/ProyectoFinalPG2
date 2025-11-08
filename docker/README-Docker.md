# Comandos Docker para Hotel & Restaurant

## 🚀 Comandos Principales

### Iniciar base de datos (primera vez)
```bash
docker-compose up -d
```

### Detener base de datos
```bash
docker-compose down
```

### Ver logs de la base de datos
```bash
docker-compose logs -f mysql-hotel
```

### Reiniciar con datos limpios
```bash
docker-compose down -v
docker-compose up -d
```

## 📊 Acceso a la Base de Datos

### MySQL (Terminal)
```bash
# Conectar desde tu máquina
mysql -h localhost -P 3306 -u hotel_user -p hotel_rest
# Password: hotel_pass

# O usando Docker
docker exec -it hotel_restaurant_db mysql -u hotel_user -p hotel_rest
```

### phpMyAdmin (Interfaz Web)
- URL: http://localhost:8080
- Usuario: `hotel_user`
- Contraseña: `hotel_pass`
- Base de datos: `hotel_rest`

## 🗂️ Estructura de Datos Incluida

### Tablas con 5 registros cada una:
- ✅ ROLES - Perfiles de usuario del sistema
- ✅ PUESTO - Puestos de trabajo
- ✅ USUARIO - Empleados del hotel
- ✅ CLIENTE - Huéspedes registrados
- ✅ TIPO_HABITACION - Categorías de habitaciones
- ✅ HABITACION - Habitaciones físicas (101, 201, 301, 102, 401)
- ✅ TARIFA - Precios por tipo de habitación
- ✅ MENU_PRODUCTO - Platillos del restaurante
- ✅ INVENTARIO - Ingredientes en stock
- ✅ RECETA - Ingredientes por platillo
- ✅ RESERVACION - Reservas activas y históricas
- ✅ COMANDA - Órdenes del restaurante
- ✅ COMANDA_ITEM - Platillos por orden
- ✅ PROVEEDOR - Proveedores de insumos
- ✅ COMPRA - Órdenes de compra
- ✅ COMPRA_ITEM - Detalles de compras
- ✅ FACTURA - Facturas generadas
- ✅ FACTURA_ITEM - Detalles de facturas
- ✅ PAGO - Pagos registrados

## 🔧 Comandos de Mantenimiento

### Ver contenedores activos
```bash
docker ps
```

### Acceder al contenedor MySQL
```bash
docker exec -it hotel_restaurant_db bash
```

### Backup de la base de datos
```bash
docker exec hotel_restaurant_db mysqldump -u hotel_user -p hotel_rest > backup.sql
```

### Restaurar backup
```bash
cat backup.sql | docker exec -i hotel_restaurant_db mysql -u hotel_user -p hotel_rest
```

## 📝 Datos de Ejemplo Incluidos

### Usuarios del Sistema:
- **carlos.rodriguez@hotel.com** - Gerente General
- **maria.gonzalez@hotel.com** - Recepcionista Principal
- **juan.perez@hotel.com** - Mesero Senior
- **ana.martinez@hotel.com** - Chef Ejecutivo
- **luis.lopez@hotel.com** - Recepcionista Nocturno

### Habitaciones Disponibles:
- **101** - Básica (Disponible)
- **201** - VIP (Ocupada)
- **301** - Premium (Disponible)
- **102** - Familiar (En limpieza)
- **401** - Presidencial (Disponible)

### Menú del Restaurante:
- **Ceviche de Camarón** - $285.00
- **Filete de Pescado** - $420.00
- **Tacos de Cochinita** - $180.00
- **Flan de Coco** - $95.00
- **Agua de Horchata** - $45.00

## ⚠️ Notas Importantes

1. **Puerto 3306**: Asegúrate de que no tengas MySQL local corriendo
2. **Persistencia**: Los datos se mantienen entre reinicios
3. **Primer inicio**: Puede tardar 1-2 minutos en crear las tablas
4. **Conectividad**: El backend debe usar `localhost:3306` para conectar