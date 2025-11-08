# 🏖️ Samaria Beach House - Hotel & Restaurant

Sistema completo de gestión para hotel y restaurante con diseño minimalista playero, desarrollado con Next.js 14, React, TypeScript y Tailwind CSS.

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-14+-black)
![React](https://img.shields.io/badge/React-18+-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-4.0-cyan)

---

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación](#-instalación)
- [Uso](#-uso)
- [Rutas](#-rutas)
- [Sistema de Roles](#-sistema-de-roles)
- [Migración a Producción](#-migración-a-producción)
- [Contribuir](#-contribuir)

---

## ✨ Características

### 🌐 Generales
- ✅ **Diseño Responsive** - Optimizado para móviles, tablets y desktop
- ✅ **Animaciones Suaves** - Usando Motion (Framer Motion)
- ✅ **Modo Oscuro** - Soporte para tema claro/oscuro
- ✅ **SEO Optimizado** - Metadata configurada con Next.js
- ✅ **Rendimiento** - SSR y optimización automática de imágenes

### 🏨 Funcionalidades del Hotel
- ✅ Catálogo de habitaciones (Básica, VIP, Premium)
- ✅ Sistema de reservaciones con fechas
- ✅ Cálculo automático de precios por noche y huéspedes
- ✅ Disponibilidad en tiempo real (simulada)
- ✅ Galería de imágenes de habitaciones

### 🍽️ Funcionalidades del Restaurante
- ✅ Menú digital interactivo
- ✅ Categorías: Comidas, Bebidas, Postres
- ✅ Precios y descripciones detalladas
- ✅ Indicador de disponibilidad de platillos
- ✅ Imágenes profesionales de alta calidad

### 👥 Sistema de Usuarios
- ✅ **Guest (Invitado)** - Acceso a páginas públicas
- ✅ **Member (Miembro)** - Acceso a lugares turísticos exclusivos
- ✅ **Admin (Administrador)** - Panel de control completo

### 🎯 Actividades y Eventos
- ✅ Catálogo de actividades (Snorkel, Kayak, Yoga, etc.)
- ✅ Eventos especiales (Bodas, corporativos, retiros)
- ✅ Información detallada y precios

### 💬 Comunicación
- ✅ Chat en vivo interno
- ✅ Integración con WhatsApp
- ✅ Botones de llamada directa
- ✅ Formulario de contacto

### 📊 Panel de Administración
- ✅ Dashboard con estadísticas
- ✅ Gestión de disponibilidad de habitaciones
- ✅ Historial de ventas con gráficas
- ✅ Control de reservaciones
- ✅ Métricas en tiempo real

---

## 🛠️ Tecnologías

### Frontend
- **Next.js 14** - Framework React con App Router
- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS v4** - Framework de estilos utility-first
- **Motion (Framer Motion)** - Animaciones declarativas
- **Lucide React** - Iconos modernos

### UI Components
- **shadcn/ui** - Componentes accesibles y personalizables
- **Recharts** - Gráficas y visualizaciones
- **Sonner** - Notificaciones toast elegantes

### Estado y Datos
- **React Context API** - Gestión de estado global
- **Custom Hooks** - Lógica reutilizable
- **Mock Data** - Datos de prueba (listo para Supabase)

---

## 📂 Estructura del Proyecto

```
samaria-beach-house/
├── src/
│   ├── app/                    # App Router (Next.js)
│   │   ├── layout.tsx         # Layout global
│   │   ├── page.tsx           # Página principal
│   │   ├── auth/              # Autenticación
│   │   └── dashboard/         # Módulos principales
│   │       ├── habitaciones/
│   │       ├── menu/
│   │       ├── lugares/
│   │       ├── actividades/
│   │       ├── eventos/
│   │       ├── contacto/
│   │       └── admin/
│   │
│   ├── components/            # Componentes React
│   │   ├── layout/           # Header, Footer
│   │   ├── shared/           # Componentes compartidos
│   │   ├── auth/             # Formularios de auth
│   │   ├── ui/               # shadcn/ui
│   │   └── figma/            # Helpers de imágenes
│   │
│   ├── features/             # Lógica por módulo
│   │   ├── habitaciones/
│   │   ├── menu/
│   │   ├── lugares/
│   │   ├── actividades/
│   │   ├── eventos/
│   │   ├── contacto/
│   │   └── admin/
│   │
│   ├── context/              # Contextos globales
│   ├── hooks/                # Custom hooks
│   ├── lib/                  # Utilidades y helpers
│   ├── types/                # Tipos TypeScript
│   └── styles/               # Estilos globales
│
├── public/                   # Archivos estáticos
├── .env.example             # Variables de entorno ejemplo
├── next.config.js           # Configuración Next.js
├── tailwind.config.js       # Configuración Tailwind
├── tsconfig.json            # Configuración TypeScript
├── ESTRUCTURA_PROYECTO.md   # Documentación de estructura
└── README.md                # Este archivo
```

📖 **Ver documentación completa**: [ESTRUCTURA_PROYECTO.md](./ESTRUCTURA_PROYECTO.md)

---

## 🚀 Instalación

### Requisitos Previos
- Node.js 18+ 
- npm o yarn o pnpm

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/samaria-beach-house.git
cd samaria-beach-house
```

2. **Instalar dependencias**
```bash
npm install
# o
yarn install
# o
pnpm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env.local
# Editar .env.local con tus valores
```

4. **Ejecutar en modo desarrollo**
```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

5. **Abrir en el navegador**
```
http://localhost:3000
```

---

## 📱 Uso

### Usuarios de Prueba

#### Administrador
```
Email: admin@samariabeachhouse.com
Password: cualquiera (datos mock)
```

#### Miembro
```
Email: member@example.com  
Password: cualquiera (datos mock)
```

#### Invitado
- No requiere login
- Acceso limitado a páginas públicas

### Navegación

1. **Página Principal** - Hero section con llamado a la acción
2. **Hotel** - Explorar habitaciones y hacer reservas
3. **Restaurante** - Ver menú completo
4. **Actividades** - Consultar actividades disponibles
5. **Eventos** - Información de eventos especiales
6. **Lugares** - 🔒 Solo miembros - Mapa interactivo de lugares turísticos
7. **Admin** - 🔒 Solo administradores - Panel de control

### Contacto Rápido

- **Chat en Vivo** - Botón flotante naranja
- **WhatsApp** - Botón flotante verde
- **Llamada** - Botón flotante azul

---

## 🗺️ Rutas

### Públicas
- `/` - Inicio
- `/auth/login` - Login y registro
- `/dashboard/habitaciones` - Habitaciones
- `/dashboard/menu` - Menú
- `/dashboard/actividades` - Actividades
- `/dashboard/eventos` - Eventos
- `/dashboard/contacto` - Contacto

### Protegidas
- `/dashboard/lugares` - 🔒 Solo miembros
- `/dashboard/admin` - 🔒 Solo administradores

---

## 👥 Sistema de Roles

| Rol | Permisos | Funcionalidades |
|-----|----------|----------------|
| **Guest** | Públicas | Ver habitaciones, menú, actividades, eventos |
| **Member** | Públicas + Exclusivas | Todo lo anterior + Lugares turísticos |
| **Admin** | Todas | Todo lo anterior + Panel de administración |

---

## 🌐 Migración a Producción

### Con Supabase (Recomendado)

1. **Crear proyecto en Supabase**
   - Ir a [supabase.com](https://supabase.com)
   - Crear nuevo proyecto
   - Copiar credenciales

2. **Configurar variables de entorno**
```bash
NEXT_PUBLIC_SUPABASE_URL=tu-url-de-supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
```

3. **Crear tablas en Supabase**
```sql
-- Ver scripts SQL en /docs/database-schema.sql
```

4. **Actualizar AuthContext y hooks**
   - Reemplazar datos mock con llamadas a Supabase
   - Usar Supabase Auth para autenticación real

5. **Deploy en Vercel**
```bash
npm run build
vercel --prod
```

### Con otro Backend

1. **Crear API REST o GraphQL**
2. **Configurar cliente en `/src/lib/api/client.ts`**
3. **Actualizar hooks para consumir API real**
4. **Deploy en plataforma de preferencia**

---

## 🎨 Personalización

### Colores
Editar `/src/app/globals.css`:
```css
:root {
  --amber-500: #f59e0b;  /* Color primario */
  --orange-500: #f97316; /* Color secundario */
}
```

### Contenido
- **Textos**: Editar directamente en componentes
- **Imágenes**: Reemplazar URLs de Unsplash
- **Datos Mock**: Editar archivos en `/src/features/*/data/`

### Componentes UI
- Basados en **shadcn/ui**
- Totalmente personalizables
- Ver documentación: https://ui.shadcn.com

---

## 🧪 Testing (Próximamente)

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:coverage
```

---

## 📈 Roadmap

### Versión 2.1 (En progreso)
- [ ] Integración con Supabase
- [ ] Autenticación real
- [ ] Persistencia de datos
- [ ] Sistema de pagos (Stripe)
- [ ] Envío de emails (Resend)
- [ ] Tests unitarios

### Versión 2.2 (Futuro)
- [ ] Notificaciones push
- [ ] Chat en tiempo real (WebSockets)
- [ ] Modo offline (PWA)
- [ ] Multi-idioma (i18n)
- [ ] Dashboard de métricas avanzado

---

## 🤝 Contribuir

¡Contribuciones son bienvenidas!

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más información.

---

## 📞 Contacto

**Samaria Beach House**
- Email: info@samariabeachhouse.com
- WhatsApp: +57 300 123 4567
- Teléfono: +57 (5) 123-4567

---

## 🙏 Agradecimientos

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Unsplash](https://unsplash.com/) por las imágenes
- [Lucide](https://lucide.dev/) por los iconos

---

**🎉 ¡Disfruta construyendo con Samaria Beach House!**

---

## 🐛 Reporte de Bugs

¿Encontraste un bug? [Abre un issue](https://github.com/tu-usuario/samaria-beach-house/issues)

---

## ⭐ ¿Te gusta el proyecto?

¡Dale una estrella en GitHub! ⭐

---

*Hecho con ❤️ para la comunidad*
