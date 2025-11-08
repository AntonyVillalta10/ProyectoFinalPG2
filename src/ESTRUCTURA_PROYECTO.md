# 📁 ESTRUCTURA DEL PROYECTO - Samaria Beach House

## 🎯 Descripción General

Este proyecto ha sido reestructurado para ser **100% compatible con Next.js 14+** utilizando el **App Router**. La organización modular facilita el mantenimiento, escalabilidad y migración desde React puro a Next.js.

---

## 📂 Estructura de Carpetas

```
samaria-beach-house/
│
├── 📁 src/                          # ✅ NUEVO: Todo el código fuente
│   │
│   ├── 📁 app/                      # ✅ App Router (Next.js 14+)
│   │   ├── layout.tsx               # Layout global con AuthProvider
│   │   ├── page.tsx                 # Página principal (/)
│   │   ├── globals.css              # Estilos globales Tailwind v4
│   │   ├── not-found.tsx            # Página 404
│   │   │
│   │   ├── 📁 auth/                 # Módulo: Autenticación
│   │   │   └── login/
│   │   │       └── page.tsx         # /auth/login
│   │   │
│   │   └── 📁 dashboard/            # Módulo: Dashboard principal
│   │       ├── layout.tsx           # Layout compartido con Header
│   │       │
│   │       ├── 📁 habitaciones/     # /dashboard/habitaciones
│   │       │   └── page.tsx
│   │       │
│   │       ├── 📁 menu/             # /dashboard/menu
│   │       │   └── page.tsx
│   │       │
│   │       ├── 📁 lugares/          # /dashboard/lugares (solo members)
│   │       │   └── page.tsx
│   │       │
│   │       ├── 📁 actividades/      # /dashboard/actividades
│   │       │   └── page.tsx
│   │       │
│   │       ├── 📁 eventos/          # /dashboard/eventos
│   │       │   └── page.tsx
│   │       │
│   │       ├── 📁 contacto/         # /dashboard/contacto
│   │       │   └── page.tsx
│   │       │
│   │       └── 📁 admin/            # /dashboard/admin (solo admins)
│   │           └── page.tsx
│   │
│   ├── 📁 components/               # Componentes React
│   │   │
│   │   ├── 📁 layout/               # Componentes de diseño global
│   │   │   ├── ModernHeader.tsx    # Header responsive con navegación
│   │   │   └── ModernHomePage.tsx  # Hero section principal
│   │   │
│   │   ├── 📁 shared/               # Componentes compartidos
│   │   │   ├── ChatWindow.tsx      # Ventana de chat
│   │   │   └── FloatingActionButtons.tsx  # Botones flotantes
│   │   │
│   │   ├── 📁 auth/                 # Componentes de autenticación
│   │   │   └── ModernAuthForm.tsx  # Formulario login/registro
│   │   │
│   │   ├── 📁 ui/                   # ✅ EXISTENTE: Componentes shadcn/ui
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ... (40+ componentes)
│   │   │
│   │   └── 📁 figma/                # ✅ PROTEGIDO: No modificar
│   │       └── ImageWithFallback.tsx
│   │
│   ├── 📁 features/                 # ✅ NUEVO: Lógica de negocio por módulo
│   │   │
│   │   ├── 📁 habitaciones/
│   │   │   ├── components/
│   │   │   │   ├── RoomsPage.tsx
│   │   │   │   ├── RoomCard.tsx
│   │   │   │   └── ReservationDialog.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useRooms.ts
│   │   │   └── types/
│   │   │       └── room.types.ts
│   │   │
│   │   ├── 📁 menu/
│   │   │   ├── components/
│   │   │   │   └── MenuPage.tsx
│   │   │   └── hooks/
│   │   │       └── useMenu.ts
│   │   │
│   │   ├── 📁 lugares/
│   │   │   ├── components/
│   │   │   │   └── LugaresPage.tsx
│   │   │   └── hooks/
│   │   │       └── useLugares.ts
│   │   │
│   │   ├── 📁 actividades/
│   │   │   ├── components/
│   │   │   │   └── ActividadesPage.tsx
│   │   │   └── data/
│   │   │       └── actividades.mock.ts
│   │   │
│   │   ├── 📁 eventos/
│   │   │   ├── components/
│   │   │   │   └── EventosPage.tsx
│   │   │   └── data/
│   │   │       └── eventos.mock.ts
│   │   │
│   │   ├── 📁 contacto/
│   │   │   └── components/
│   │   │       └── ContactPage.tsx
│   │   │
│   │   └── 📁 admin/
│   │       ├── components/
│   │       │   ├── AdminPanel.tsx
│   │       │   ├── SalesChart.tsx
│   │       │   └── RoomManagement.tsx
│   │       └── hooks/
│   │           └── useAdminData.ts
│   │
│   ├── 📁 context/                  # ✅ RENOMBRADO: contexts → context
│   │   └── AuthContext.tsx         # Contexto de autenticación global
│   │
│   ├── 📁 hooks/                    # ✅ NUEVO: Hooks globales reutilizables
│   │   ├── useScrollPosition.ts
│   │   └── useWindowSize.ts
│   │
│   ├── 📁 lib/                      # ✅ NUEVO: Utilidades y helpers
│   │   ├── api/
│   │   │   └── client.ts           # Cliente API (Axios/Fetch)
│   │   ├── utils/
│   │   │   ├── formatters.ts       # Formateo de fechas, precios
│   │   │   └── validators.ts       # Validaciones de formularios
│   │   └── constants/
│   │       └── app-config.ts       # Configuración de la app
│   │
│   ├── 📁 types/                    # ✅ EXISTENTE: Tipos TypeScript globales
│   │   └── index.ts
│   │
│   └── 📁 styles/                   # ✅ NUEVO: Estilos adicionales
│       └── custom.css              # Estilos personalizados extra
│
├── 📁 public/                       # Archivos estáticos
│   ├── favicon.ico
│   ├── logo.png
│   └── images/
│
├── 📁 components/                   # ⚠️ LEGACY: Archivos originales
├── 📁 contexts/                     # ⚠️ LEGACY: Archivos originales
├── 📁 types/                        # ⚠️ LEGACY: Archivos originales
├── 📁 styles/                       # ⚠️ LEGACY: Archivos originales
├── App.tsx                          # ⚠️ LEGACY: App original React
│
├── .env.local                       # Variables de entorno
├── next.config.js                   # Configuración Next.js
├── tailwind.config.js               # Configuración Tailwind v4
├── tsconfig.json                    # Configuración TypeScript
├── package.json                     # Dependencias
├── ESTRUCTURA_PROYECTO.md          # 📖 Este archivo
└── README.md                        # Documentación general

```

---

## 🚀 Rutas de la Aplicación

### 📄 Rutas Públicas
- **`/`** - Página de inicio (Hero section)
- **`/auth/login`** - Login y registro
- **`/dashboard/habitaciones`** - Visualización de habitaciones
- **`/dashboard/menu`** - Menú del restaurante
- **`/dashboard/actividades`** - Actividades disponibles
- **`/dashboard/eventos`** - Eventos especiales
- **`/dashboard/contacto`** - Información de contacto

### 🔒 Rutas Protegidas
- **`/dashboard/lugares`** - Solo para miembros registrados
- **`/dashboard/admin`** - Solo para administradores

---

## 🧩 Organización por Módulos (Features)

Cada módulo en `/src/features/` sigue esta estructura:

```
📁 nombre-modulo/
├── 📁 components/       # Componentes específicos del módulo
├── 📁 hooks/            # Custom hooks del módulo
├── 📁 types/            # Tipos TypeScript específicos
├── 📁 data/             # Datos mock y constantes
└── 📁 utils/            # Utilidades específicas del módulo
```

### Ventajas:
- ✅ **Aislamiento**: Cada módulo es independiente
- ✅ **Escalabilidad**: Fácil agregar nuevos módulos
- ✅ **Mantenibilidad**: Código organizado y fácil de encontrar
- ✅ **Reutilización**: Componentes compartidos en `/components/shared/`

---

## 🔄 Migración de Archivos Legacy

### Archivos que DEBES migrar manualmente:

1. **Componentes de páginas** (desde `/components/` a `/src/features/*/components/`)
   - `RoomsPage.tsx` → `/src/features/habitaciones/components/RoomsPage.tsx`
   - `MenuPage.tsx` → `/src/features/menu/components/MenuPage.tsx`
   - `LugaresPage.tsx` → `/src/features/lugares/components/LugaresPage.tsx`
   - `AdminPanel.tsx` → `/src/features/admin/components/AdminPanel.tsx`

2. **Componentes compartidos** (desde `/components/` a `/src/components/`)
   - Ya migrados: `ModernHeader`, `ChatWindow`, `FloatingActionButtons`
   - `ModernAuthForm.tsx` → `/src/components/auth/ModernAuthForm.tsx`
   - `ModernHomePage.tsx` → `/src/components/layout/ModernHomePage.tsx`

3. **Componentes UI** (desde `/components/ui/` a `/src/components/ui/`)
   - ⚠️ Estos 40+ archivos deben copiarse tal cual

---

## 📦 Datos Mock por Módulo

### Ubicación de datos simulados:

| Módulo | Archivo de datos mock |
|--------|----------------------|
| **Habitaciones** | `/src/features/habitaciones/data/rooms.mock.ts` |
| **Menú** | `/src/features/menu/data/menu-items.mock.ts` |
| **Lugares** | `/src/features/lugares/data/lugares.mock.ts` |
| **Actividades** | `/src/features/actividades/data/actividades.mock.ts` |
| **Eventos** | `/src/features/eventos/data/eventos.mock.ts` |
| **Admin** | `/src/features/admin/data/sales.mock.ts` |
| **Auth** | `/src/context/AuthContext.tsx` (dentro del provider) |

---

## 🎨 Sistema de Estilos

### Tailwind CSS v4.0
- **Ubicación principal**: `/src/app/globals.css`
- **Variables CSS**: Sistema de tokens personalizados
- **Componentes UI**: shadcn/ui en `/src/components/ui/`

### Paleta de Colores (Tema Playero)
```css
:root {
  /* Dorados y naranjas */
  --primary: #030213;
  --amber-400: #fbbf24;
  --amber-500: #f59e0b;
  --amber-600: #d97706;
  --orange-500: #f97316;
  --orange-600: #ea580c;
}
```

---

## 🔧 Configuración para Next.js

### 1. Instalar Next.js

```bash
npm install next@latest react@latest react-dom@latest
```

### 2. Crear `next.config.js`

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com'],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

module.exports = nextConfig;
```

### 3. Crear `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### 4. Actualizar `package.json`

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

---

## 🚀 Pasos para Migrar Completamente

### Fase 1: Preparación ✅ COMPLETADO
- [x] Crear estructura `/src/`
- [x] Configurar App Router (`/src/app/`)
- [x] Migrar layout global
- [x] Crear rutas de páginas
- [x] Migrar contextos y tipos

### Fase 2: Migración de Componentes ⏳ PENDIENTE
- [ ] Copiar `/components/ui/` → `/src/components/ui/`
- [ ] Mover componentes de páginas a `/src/features/*/components/`
- [ ] Actualizar imports (de `./` a `@/`)
- [ ] Crear `ModernAuthForm.tsx` en `/src/components/auth/`
- [ ] Crear `ModernHomePage.tsx` en `/src/components/layout/`

### Fase 3: Extracción de Datos Mock ⏳ PENDIENTE
- [ ] Crear archivos `.mock.ts` en cada feature
- [ ] Mover datos mock desde componentes a archivos dedicados
- [ ] Crear custom hooks para consumir datos

### Fase 4: Testing y Limpieza 🔜 PRÓXIMO
- [ ] Probar todas las rutas
- [ ] Verificar autenticación y roles
- [ ] Eliminar carpetas legacy (`/components/`, `/contexts/`, etc.)
- [ ] Limpiar imports no utilizados

---

## 📚 Documentación de Imports

### ✅ Imports Correctos (con alias `@/`)

```typescript
// Componentes UI
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Componentes compartidos
import { ModernHeader } from "@/components/layout/ModernHeader";
import { ChatWindow } from "@/components/shared/ChatWindow";

// Context y hooks
import { useAuth } from "@/context/AuthContext";

// Tipos
import { User, Room, MenuItem } from "@/types";

// Features
import { RoomsPage } from "@/features/habitaciones/components/RoomsPage";
```

### ❌ Imports Antiguos (NO usar)

```typescript
// ❌ Imports relativos largos
import { Button } from "../../components/ui/button";

// ❌ Sin alias
import { useAuth } from "../contexts/AuthContext";
```

---

## 🎯 Próximos Pasos Recomendados

1. **Completar migración de componentes UI**
   ```bash
   cp -r components/ui/* src/components/ui/
   ```

2. **Crear archivos de features faltantes**
   - Copiar componentes de páginas existentes
   - Actualizar rutas de imports

3. **Instalar Next.js y dependencias**
   ```bash
   npm install next@latest
   ```

4. **Probar el proyecto**
   ```bash
   npm run dev
   ```

5. **Eliminar archivos legacy** (una vez confirmado que todo funciona)
   ```bash
   rm -rf components/ contexts/ types/ App.tsx
   ```

---

## 🆘 Solución de Problemas

### Error: "Module not found: Can't resolve '@/...'"
**Solución**: Verifica que `tsconfig.json` tenga:
```json
"paths": {
  "@/*": ["./src/*"]
}
```

### Error: "useAuth must be used within an AuthProvider"
**Solución**: Asegúrate de que `layout.tsx` envuelva children con `<AuthProvider>`

### Error: Estilos no se aplican
**Solución**: Verifica que `/src/app/globals.css` esté importado en `layout.tsx`

---

## 📖 Referencias

- **Next.js 14 Docs**: https://nextjs.org/docs
- **App Router**: https://nextjs.org/docs/app
- **Tailwind v4**: https://tailwindcss.com/docs
- **shadcn/ui**: https://ui.shadcn.com/

---

## ✅ Checklist Final de Migración

- [ ] Todos los componentes en `/src/`
- [ ] Rutas funcionando con Next.js
- [ ] Imports actualizados con alias `@/`
- [ ] Datos mock extraídos a archivos dedicados
- [ ] Autenticación funcionando
- [ ] Chat y botones flotantes operativos
- [ ] Roles (guest, member, admin) funcionando
- [ ] Archivos legacy eliminados
- [ ] Documentación actualizada
- [ ] Proyecto corriendo con `npm run dev`

---

**🎉 ¡Estructura lista para Next.js 14!**
