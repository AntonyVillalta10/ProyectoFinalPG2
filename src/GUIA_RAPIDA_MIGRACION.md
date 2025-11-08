# 🚀 Guía Rápida de Migración a Next.js

## ✅ ¿Qué se ha hecho?

### Estructura Creada

```
✅ /src/app/                      # NUEVO - App Router completo
✅ /src/components/layout/        # NUEVO - Header, HomePage
✅ /src/components/shared/        # NUEVO - Chat, FloatingButtons
✅ /src/context/                  # MIGRADO - AuthContext actualizado
✅ /src/types/                    # MIGRADO - Tipos globales
✅ /tsconfig.json                 # NUEVO - Configuración TS con alias @/
✅ /next.config.js                # NUEVO - Configuración Next.js
✅ /.env.example                  # NUEVO - Plantilla de variables
✅ /README.md                     # NUEVO - Documentación completa
✅ /ESTRUCTURA_PROYECTO.md        # NUEVO - Guía detallada
```

---

## ⏳ ¿Qué falta por hacer?

### 1. Copiar Componentes UI de shadcn

```bash
# Copiar todos los componentes UI
cp -r components/ui/* src/components/ui/
```

O manualmente:
- `/components/ui/button.tsx` → `/src/components/ui/button.tsx`
- `/components/ui/card.tsx` → `/src/components/ui/card.tsx`
- ... (40+ archivos)

### 2. Migrar Componentes de Páginas

Copiar y adaptar estos archivos:

| Archivo Original | Nuevo Destino |
|-----------------|---------------|
| `/components/RoomsPage.tsx` | `/src/features/habitaciones/components/RoomsPage.tsx` |
| `/components/MenuPage.tsx` | `/src/features/menu/components/MenuPage.tsx` |
| `/components/LugaresPage.tsx` | `/src/features/lugares/components/LugaresPage.tsx` |
| `/components/ModernAuthForm.tsx` | `/src/components/auth/ModernAuthForm.tsx` |
| `/components/ModernHomePage.tsx` | `/src/components/layout/ModernHomePage.tsx` |
| `/components/AdminPanel.tsx` | `/src/features/admin/components/AdminPanel.tsx` |

### 3. Actualizar Imports en Componentes Copiados

**❌ Antes (imports relativos):**
```typescript
import { Button } from './ui/button';
import { useAuth } from '../contexts/AuthContext';
import { Room } from '../types';
```

**✅ Después (con alias @/):**
```typescript
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { Room } from '@/types';
```

### 4. Crear Archivos de Features

Para cada módulo en `/src/features/`, necesitas:

#### Ejemplo: Habitaciones

```
/src/features/habitaciones/
├── components/
│   ├── RoomsPage.tsx       # ⏳ COPIAR desde /components/RoomsPage.tsx
│   ├── RoomCard.tsx        # 🆕 CREAR (extraer del RoomsPage)
│   └── ReservationDialog.tsx  # 🆕 CREAR (extraer del RoomsPage)
├── data/
│   └── rooms.mock.ts       # 🆕 CREAR (mover datos mock)
└── hooks/
    └── useRooms.ts         # 🆕 CREAR (lógica de habitaciones)
```

---

## 📋 Checklist de Migración Paso a Paso

### Paso 1: Instalar Next.js
```bash
npm install next@latest react@latest react-dom@latest
```

### Paso 2: Copiar componentes UI
```bash
[ ] Copiar /components/ui/* a /src/components/ui/*
[ ] Verificar que todos los archivos estén copiados (40+ archivos)
```

### Paso 3: Migrar componentes de páginas
```bash
[ ] Copiar RoomsPage.tsx a /src/features/habitaciones/components/
[ ] Copiar MenuPage.tsx a /src/features/menu/components/
[ ] Copiar LugaresPage.tsx a /src/features/lugares/components/
[ ] Copiar AdminPanel.tsx a /src/features/admin/components/
[ ] Copiar ModernAuthForm.tsx a /src/components/auth/
[ ] Copiar ModernHomePage.tsx a /src/components/layout/
```

### Paso 4: Actualizar imports
```bash
[ ] Buscar y reemplazar '../components/' por '@/components/'
[ ] Buscar y reemplazar './components/' por '@/components/'
[ ] Buscar y reemplazar '../contexts/' por '@/context/'
[ ] Buscar y reemplazar '../types' por '@/types'
```

### Paso 5: Crear componentes de páginas simples
Crear estos archivos que envuelven los components:

**`/src/features/habitaciones/components/RoomsPage.tsx`**
```typescript
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Room } from '@/types';
// ... resto del código copiado de /components/RoomsPage.tsx
// Actualizar todos los imports con @/
```

**`/src/features/actividades/components/ActividadesPage.tsx`**
```typescript
"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
// ... copiar código desde App.tsx (componente ActividadesPage)
```

**`/src/features/eventos/components/EventosPage.tsx`**
```typescript
"use client";
// ... copiar código desde App.tsx (componente EventosPage)
```

**`/src/features/contacto/components/ContactPage.tsx`**
```typescript
"use client";
// ... copiar código desde App.tsx (componente ContactPage)
```

### Paso 6: Probar la aplicación
```bash
[ ] npm run dev
[ ] Probar página de inicio (/)
[ ] Probar /dashboard/habitaciones
[ ] Probar /dashboard/menu
[ ] Probar /dashboard/actividades
[ ] Probar /dashboard/eventos
[ ] Probar /dashboard/contacto
[ ] Probar /auth/login
[ ] Probar /dashboard/lugares (como member)
[ ] Probar /dashboard/admin (como admin)
```

### Paso 7: Limpiar archivos legacy
```bash
[ ] Eliminar /components/ (excepto figma/ si es necesario)
[ ] Eliminar /contexts/
[ ] Eliminar /types/
[ ] Eliminar /styles/
[ ] Eliminar App.tsx
```

---

## 🔧 Comandos Útiles

### Buscar y reemplazar imports
```bash
# En VS Code: Ctrl+Shift+H (Windows/Linux) o Cmd+Shift+H (Mac)

Buscar: from '\.\./components/
Reemplazar: from '@/components/

Buscar: from '\./components/
Reemplazar: from '@/components/

Buscar: from '\.\./contexts/
Reemplazar: from '@/context/

Buscar: from '\.\./types'
Reemplazar: from '@/types'
```

### Verificar estructura
```bash
# Ver estructura de carpetas
tree -L 3 src/

# Contar archivos migrados
find src/ -name "*.tsx" -o -name "*.ts" | wc -l
```

---

## 🐛 Problemas Comunes

### Error: Module not found '@/...'
**Causa**: Alias no configurado
**Solución**: Verificar tsconfig.json tiene:
```json
"paths": {
  "@/*": ["./src/*"]
}
```

### Error: React is not defined
**Causa**: Falta "use client" en componente
**Solución**: Agregar al inicio del archivo:
```typescript
"use client";
```

### Error: Cannot find module 'next'
**Causa**: Next.js no instalado
**Solución**:
```bash
npm install next@latest
```

### Estilos no se aplican
**Causa**: globals.css no importado
**Solución**: Verificar /src/app/layout.tsx tiene:
```typescript
import "./globals.css";
```

---

## 🎯 Resultado Final

Una vez completada la migración, tendrás:

✅ Proyecto 100% compatible con Next.js 14  
✅ Estructura modular y escalable  
✅ Todos los imports con alias `@/`  
✅ Separación clara entre features  
✅ Listo para deploy en Vercel/Netlify  
✅ Preparado para integración con Supabase  

---

## 📚 Recursos Adicionales

- **Documentación estructura**: [ESTRUCTURA_PROYECTO.md](./ESTRUCTURA_PROYECTO.md)
- **Documentación general**: [README.md](./README.md)
- **Next.js Docs**: https://nextjs.org/docs
- **App Router Guide**: https://nextjs.org/docs/app

---

## 🚀 Siguientes Pasos

1. ✅ Completar migración de archivos
2. ✅ Probar todas las rutas
3. ✅ Actualizar todos los imports
4. 🔄 Integrar Supabase (opcional)
5. 🔄 Deploy a producción

---

**¿Necesitas ayuda?** Consulta la documentación o abre un issue.

**¡Buena suerte con la migración! 🎉**
