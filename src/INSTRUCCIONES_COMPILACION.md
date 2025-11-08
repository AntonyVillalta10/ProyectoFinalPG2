# 🚀 INSTRUCCIONES PARA COMPILAR EL PROYECTO

## ⚠️ PASO CRÍTICO ANTES DE COMPILAR

### 1. Copiar Componentes UI de shadcn

**IMPORTANTE**: Debes copiar manualmente TODOS los archivos de `/components/ui/` a `/src/components/ui/`

```bash
# Opción 1: Comando en terminal (Mac/Linux)
cp components/ui/*.tsx src/components/ui/
cp components/ui/*.ts src/components/ui/

# Opción 2: Comando en terminal (Windows PowerShell)
Copy-Item -Path "components/ui/*" -Destination "src/components/ui/" -Recurse

# Opción 3: Manualmente
# Copia cada archivo de components/ui/ a src/components/ui/
```

### Lista de archivos a copiar (47 archivos):

- accordion.tsx
- alert-dialog.tsx
- alert.tsx
- aspect-ratio.tsx
- avatar.tsx
- badge.tsx ✅ (ya copiado)
- breadcrumb.tsx
- button.tsx ✅ (ya copiado)
- calendar.tsx
- card.tsx ✅ (ya copiado)
- carousel.tsx
- chart.tsx
- checkbox.tsx
- collapsible.tsx
- command.tsx
- context-menu.tsx
- dialog.tsx
- drawer.tsx
- dropdown-menu.tsx
- form.tsx
- hover-card.tsx
- input-otp.tsx
- input.tsx ✅ (ya copiado)
- label.tsx
- menubar.tsx
- navigation-menu.tsx
- pagination.tsx
- popover.tsx
- progress.tsx
- radio-group.tsx
- resizable.tsx
- scroll-area.tsx
- select.tsx
- separator.tsx
- sheet.tsx
- sidebar.tsx
- skeleton.tsx
- slider.tsx
- sonner.tsx
- switch.tsx
- table.tsx
- tabs.tsx
- textarea.tsx
- toggle-group.tsx
- toggle.tsx
- tooltip.tsx
- use-mobile.ts
- utils.ts ✅ (ya copiado)

---

## 📦 PASOS PARA COMPILAR

### Paso 1: Copiar componentes UI (ver arriba)

### Paso 2: Instalar dependencias

```bash
npm install
```

Si hay errores con versiones:
```bash
npm install --legacy-peer-deps
```

### Paso 3: Ejecutar en modo desarrollo

```bash
npm run dev
```

### Paso 4: Abrir en navegador

```
http://localhost:3000
```

---

## ❗ SOLUCIÓN DE PROBLEMAS COMUNES

### Error: Cannot find module '@/components/ui/...'

**Causa**: No se copiaron los componentes UI

**Solución**: Ejecuta el comando de copia del Paso 1

### Error: Module not found: Can't resolve 'utils'

**Causa**: Falta el archivo utils.ts en src/components/ui/

**Solución**: 
```bash
cp components/ui/utils.ts src/components/ui/utils.ts
```

### Error: npm install falla

**Solución**: Intenta:
```bash
# Opción 1
npm install --legacy-peer-deps

# Opción 2
rm -rf node_modules package-lock.json
npm install

# Opción 3
npm cache clean --force
npm install
```

### Error: Port 3000 already in use

**Solución**:
```bash
# Ejecutar en otro puerto
npm run dev -- -p 3001

# O matar el proceso en puerto 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# O matar el proceso en puerto 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Error: TypeScript errors

**Solución**:
```bash
# Verificar tsconfig.json existe
# Si no existe, copiar el que está en la raíz
```

---

## 🎯 VERIFICACIÓN RÁPIDA

### Checklist antes de compilar:

- [ ] ✅ Todos los archivos de `/components/ui/` copiados a `/src/components/ui/`
- [ ] ✅ Archivo `package.json` existe en la raíz
- [ ] ✅ Archivo `tsconfig.json` existe en la raíz
- [ ] ✅ Archivo `next.config.js` existe en la raíz
- [ ] ✅ Carpeta `/src/app/` existe con layout.tsx y page.tsx
- [ ] ✅ Carpeta `/src/components/` existe
- [ ] ✅ Carpeta `/src/context/` existe con AuthContext.tsx
- [ ] ✅ Carpeta `/src/types/` existe con index.ts

### Comando de verificación:

```bash
# Verificar estructura
ls -la src/components/ui/ | wc -l
# Debe mostrar aproximadamente 50 archivos

# Verificar que existen archivos críticos
ls src/components/ui/button.tsx
ls src/components/ui/card.tsx
ls src/components/ui/utils.ts
ls src/components/ui/badge.tsx
ls src/components/ui/input.tsx
```

---

## 📁 ESTRUCTURA ESPERADA FINAL

```
samaria-beach-house/
├── src/
│   ├── app/                     ✅
│   ├── components/
│   │   ├── ui/                  ⚠️ DEBE tener ~47 archivos
│   │   ├── layout/              ✅
│   │   └── shared/              ✅
│   ├── context/                 ✅
│   └── types/                   ✅
├── components/                  ⚠️ Legacy (no tocar)
├── package.json                 ✅
├── tsconfig.json                ✅
├── next.config.js               ✅
└── .gitignore                   ✅
```

---

## 🚀 COMANDOS ÚTILES

```bash
# Desarrollo
npm run dev

# Build producción
npm run build

# Ejecutar producción
npm run start

# Linting
npm run lint

# Type checking
npm run type-check
```

---

## 📞 ¿PROBLEMAS?

Si después de seguir estos pasos sigues teniendo problemas:

1. Verifica que copiaste TODOS los archivos UI
2. Asegúrate de que `node_modules/` se instaló correctamente
3. Revisa que no haya errores de TypeScript
4. Consulta los logs detallados en la terminal

---

**¡Una vez copiados los componentes UI, el proyecto debería compilar sin problemas!** 🎉
