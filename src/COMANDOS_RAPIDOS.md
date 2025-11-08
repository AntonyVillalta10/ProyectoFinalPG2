# ⚡ COMANDOS RÁPIDOS - Copiar y Pegar

## 🚀 INICIO RÁPIDO (3 pasos)

### 1️⃣ Copiar componentes UI

**Mac / Linux:**
```bash
cp components/ui/*.tsx src/components/ui/ && cp components/ui/*.ts src/components/ui/
```

**Windows PowerShell:**
```powershell
Copy-Item -Path "components/ui/*" -Destination "src/components/ui/" -Recurse
```

**Windows CMD:**
```cmd
xcopy components\ui\*.tsx src\components\ui\ /Y && xcopy components\ui\*.ts src\components\ui\ /Y
```

### 2️⃣ Instalar dependencias
```bash
npm install
```

### 3️⃣ Ejecutar
```bash
npm run dev
```

---

## 🔧 COMANDOS POR PROBLEMA

### Error en npm install
```bash
npm install --legacy-peer-deps
```

### Limpiar y reinstalar
```bash
rm -rf node_modules package-lock.json .next
npm install
```

### Puerto 3000 ocupado
```bash
npm run dev -- -p 3001
```

### Matar proceso en puerto 3000 (Mac/Linux)
```bash
lsof -ti:3000 | xargs kill -9
```

### Matar proceso en puerto 3000 (Windows)
```cmd
netstat -ano | findstr :3000
taskkill /PID <PID_DEL_PROCESO> /F
```

---

## 📊 VERIFICAR INSTALACIÓN

### Verificar versiones
```bash
node --version      # Debe ser 18+
npm --version       # Debe ser 9+
```

### Contar archivos UI copiados
```bash
# Mac/Linux
ls -1 src/components/ui/ | wc -l
# Debe mostrar ~47

# Windows PowerShell
(Get-ChildItem src/components/ui/).Count
```

### Verificar archivos críticos
```bash
ls src/components/ui/utils.ts
ls src/components/ui/button.tsx
ls src/components/ui/card.tsx
ls src/components/ui/input.tsx
ls src/components/ui/badge.tsx
```

---

## 🏗️ COMANDOS DE BUILD

### Desarrollo
```bash
npm run dev
```

### Build producción
```bash
npm run build
```

### Ejecutar producción
```bash
npm run start
```

### Lint
```bash
npm run lint
```

### Type check
```bash
npm run type-check
```

---

## 🧹 COMANDOS DE LIMPIEZA

### Limpiar caché de Next.js
```bash
rm -rf .next
```

### Limpiar node_modules
```bash
rm -rf node_modules
```

### Limpiar package-lock
```bash
rm package-lock.json
```

### Limpiar TODO y reinstalar
```bash
rm -rf node_modules package-lock.json .next
npm install
```

---

## 📁 COMANDOS DE NAVEGACIÓN

### Ir a raíz del proyecto
```bash
cd /ruta/a/samaria-beach-house
```

### Ver estructura
```bash
tree -L 3 src/
# O
ls -R src/
```

### Ver archivos en carpeta
```bash
ls -la src/components/ui/
```

---

## 🎯 WORKFLOW COMPLETO

```bash
# 1. Copiar UI components
cp components/ui/*.tsx src/components/ui/
cp components/ui/*.ts src/components/ui/

# 2. Verificar que se copiaron
ls -1 src/components/ui/ | wc -l

# 3. Instalar dependencias
npm install

# 4. Ejecutar en desarrollo
npm run dev

# 5. Abrir navegador en http://localhost:3000
```

---

## 🔄 COMANDOS GIT

### Inicializar repo
```bash
git init
git add .
git commit -m "Initial commit - Samaria Beach House"
```

### Crear .gitignore si falta
```bash
cat > .gitignore << EOF
node_modules/
.next/
.env.local
.DS_Store
*.log
EOF
```

### Push a GitHub
```bash
git remote add origin https://github.com/tu-usuario/samaria-beach-house.git
git branch -M main
git push -u origin main
```

---

## 🚀 DEPLOY RÁPIDO

### Deploy a Vercel
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Build local para test
```bash
npm run build
npm run start
```

---

## 💡 COMANDOS ÚTILES DE VS CODE

### Abrir en VS Code
```bash
code .
```

### Buscar texto en archivos
```bash
grep -r "texto_a_buscar" src/
```

### Contar líneas de código
```bash
find src/ -name "*.tsx" -o -name "*.ts" | xargs wc -l
```

---

## ⚠️ SOLUCIÓN RÁPIDA A ERRORES COMUNES

### "Cannot find module"
```bash
# Copiar UI components
cp components/ui/*.tsx src/components/ui/
cp components/ui/*.ts src/components/ui/

# Reinstalar
rm -rf node_modules
npm install
```

### "Port already in use"
```bash
# Cambiar puerto
npm run dev -- -p 3001

# O matar proceso
lsof -ti:3000 | xargs kill -9
```

### "TypeScript error"
```bash
# Verificar tsconfig
cat tsconfig.json | grep paths

# Limpiar y rebuild
rm -rf .next
npm run dev
```

### "Module not found '@/...'"
```bash
# Verificar tsconfig.json tiene paths correcto
# Debería tener: "paths": { "@/*": ["./src/*"] }
```

---

## 📦 ONE-LINER SETUP COMPLETO

**Mac/Linux:**
```bash
cp components/ui/*.tsx src/components/ui/ && cp components/ui/*.ts src/components/ui/ && npm install && npm run dev
```

**Windows PowerShell:**
```powershell
Copy-Item -Path "components/ui/*" -Destination "src/components/ui/" -Recurse; npm install; npm run dev
```

---

## ✅ CHECKLIST EJECUTABLE

```bash
# 1. Copiar UI
[ ] cp components/ui/*.tsx src/components/ui/
[ ] cp components/ui/*.ts src/components/ui/

# 2. Verificar
[ ] ls -1 src/components/ui/ | wc -l

# 3. Instalar
[ ] npm install

# 4. Ejecutar
[ ] npm run dev

# 5. Abrir
[ ] http://localhost:3000
```

---

**¡Copia estos comandos directamente en tu terminal! 🚀**
