# Backend - Hotel & Restaurant API

API REST para el sistema de gestión de hotel y restaurante.

## 🚀 Instalación Rápida

### 1. Instalar dependencias
```bash
cd backend
npm install
```

### 2. Configurar Base de Datos
1. Crear base de datos MySQL llamada `hotel_rest`
2. Copiar `.env.example` a `.env` y configurar:
   ```bash
   cp .env.example .env
   ```
3. Editar `.env` con tus datos de MySQL:
   ```
   DATABASE_URL="mysql://tu_usuario:tu_password@localhost:3306/hotel_rest"
   ```

### 3. Configurar Prisma
```bash
# Generar cliente Prisma
npm run db:generate

# Sincronizar esquema con la base de datos
npm run db:push
```

### 4. Ejecutar el servidor
```bash
# Modo desarrollo
npm run dev

# Modo producción
npm run build
npm start
```

El servidor estará disponible en: `http://localhost:3001`

## 📋 Scripts Disponibles

- `npm run dev` - Inicia servidor en modo desarrollo con recarga automática
- `npm run build` - Compila TypeScript a JavaScript
- `npm start` - Inicia servidor en modo producción
- `npm run db:generate` - Genera cliente Prisma
- `npm run db:push` - Sincroniza esquema con BD (sin migraciones)
- `npm run db:migrate` - Ejecuta migraciones de BD
- `npm run db:studio` - Abre Prisma Studio para ver la BD

## 🗂️ Estructura del Proyecto

```
backend/
├── src/
│   ├── controllers/     # Lógica de negocio
│   ├── routes/          # Definición de rutas
│   ├── middleware/      # Middlewares personalizados
│   ├── utils/           # Utilidades y helpers
│   └── index.ts         # Punto de entrada
├── prisma/
│   └── schema.prisma    # Esquema de base de datos
├── .env.example         # Variables de entorno ejemplo
├── package.json         # Dependencias y scripts
└── tsconfig.json        # Configuración TypeScript
```

## 🔌 Endpoints Principales

### Health Check
- `GET /health` - Estado del servidor

### Autenticación (Próximamente)
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario

### Habitaciones (Próximamente)
- `GET /api/rooms` - Listar habitaciones disponibles
- `GET /api/rooms/:id` - Detalles de habitación
- `POST /api/rooms/:id/reserve` - Reservar habitación

### Menú y Pedidos (Próximamente)
- `GET /api/menu` - Obtener menú por categorías
- `POST /api/orders` - Crear pedido

## 🔧 Variables de Entorno

```env
PORT=3001
DATABASE_URL="mysql://usuario:password@localhost:3306/hotel_rest"
JWT_SECRET="tu_jwt_secret_muy_seguro"
NODE_ENV="development"
CORS_ORIGINS="http://localhost:3000,http://localhost:5173"
```

## 🗃️ Base de Datos

Este proyecto utiliza MySQL con Prisma ORM. El esquema incluye:

- **Usuarios y Roles**: Sistema de autenticación y permisos
- **Habitaciones**: Tipos, tarifas y disponibilidad
- **Reservaciones**: Gestión de reservas de hotel
- **Menú e Inventario**: Productos del restaurante y stock
- **Comandas**: Pedidos del restaurante
- **Facturación**: Sistema de facturación y pagos
- **Compras**: Gestión de proveedores e inventario

## 📚 Tecnologías

- **Node.js + TypeScript** - Runtime y tipado
- **Express.js** - Framework web
- **Prisma** - ORM para base de datos
- **MySQL** - Base de datos
- **JWT** - Autenticación
- **bcryptjs** - Hash de contraseñas
- **CORS** - Configuración de origen cruzado