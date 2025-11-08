# 🚀 Scripts de Automatización - Hotel & Restaurant

## 📁 Archivos .bat Disponibles

| Script | Descripción | Cuándo usar |
|--------|-------------|-------------|
| `01-INICIAR-BD.bat` | Inicia MySQL con Docker | Primer uso o después de reiniciar PC |
| `02-DETENER-BD.bat` | Detiene la base de datos | Al terminar el día |
| `03-RESETEAR-BD.bat` | Recrea BD desde cero | Cambios en estructura de tablas |
| `04-ACTUALIZAR-DATOS.bat` | Aplica nuevos datos | Cambios solo en datos |
| `05-INICIAR-BACKEND.bat` | Inicia servidor Node.js | Para probar APIs |
| `06-DESARROLLO-COMPLETO.bat` | Inicia todo el stack | Desarrollo diario completo |
| `07-ACTUALIZAR-SQL.bat` | Flujo de actualización SQL | Después de modificar SQL |

## 🔄 Flujo de Trabajo Diario

### Primera vez / Setup inicial:
```
1. Doble clic en: 06-DESARROLLO-COMPLETO.bat
2. Esperar a que todo inicie
3. ¡Listo para desarrollar!
```

### Desarrollo normal:
```
1. Modificar código React/TypeScript
2. Los cambios se reflejan automáticamente (hot reload)
3. Al terminar: 02-DETENER-BD.bat
```

### Cuando modificas datos SQL:
```
1. Editar: docker\mysql\02-seed-data.sql
2. Ejecutar: 07-ACTUALIZAR-SQL.bat
3. Elegir opción 1 (Solo datos - RÁPIDO)
4. ¡Nuevos datos aplicados!
```

### Cuando modificas estructura SQL:
```
1. Editar: docker\mysql\01-schema.sql
2. Ejecutar: 07-ACTUALIZAR-SQL.bat  
3. Elegir opción 2 (Recrear todo - SEGURO)
4. Esperar recreación completa
```

## 🎯 Ventajas de este Sistema

### ✅ **Automatización completa:**
- Un clic inicia todo el entorno
- No necesitas recordar comandos Docker
- Manejo de errores integrado

### ✅ **Flujo de desarrollo optimizado:**
- Actualización rápida de datos (opción 1)
- Recreación segura cuando cambias estructura (opción 2)
- Scripts inteligentes que verifican dependencias

### ✅ **Fácil mantenimiento:**
- Modificas SQL → Ejecutas script → Listo
- No necesitas tumbar/levantar contenedores manualmente
- Datos siempre actualizados

## 🛠️ URLs de Desarrollo

Después de ejecutar `06-DESARROLLO-COMPLETO.bat`:

- **Frontend React:** http://localhost:3000
- **Backend API:** http://localhost:3001
- **API Health Check:** http://localhost:3001/health
- **phpMyAdmin:** http://localhost:8080
- **Base de datos:** localhost:3306

## 📊 Credenciales de BD

- **Usuario:** hotel_user
- **Contraseña:** hotel_pass  
- **Base de datos:** hotel_rest

## ⚠️ Troubleshooting

### Error: "Docker no encontrado"
```
1. Instalar Docker Desktop
2. Reiniciar PC
3. Intentar de nuevo
```

### Error: "Puerto 3306 ocupado"
```
1. Detener MySQL local: net stop mysql
2. O cambiar puerto en docker-compose.yml
```

### Error: "Base de datos no responde"
```
1. Ejecutar: 03-RESETEAR-BD.bat
2. Esperar inicialización completa
```

### Datos no actualizados
```
1. Usar: 07-ACTUALIZAR-SQL.bat
2. Elegir opción 2 (Recrear todo)
```

## 💡 Tips de Productividad

1. **Crear accesos directos** en el escritorio de los scripts más usados
2. **Usar 07-ACTUALIZAR-SQL.bat** cada vez que cambies datos
3. **Solo usar opción 2** cuando cambies estructura de tablas
4. **Mantener phpMyAdmin abierto** para verificar datos visualmente

## 🔧 Personalización

Puedes modificar los scripts para:
- Cambiar puertos
- Agregar más verificaciones
- Integrar con otros servicios
- Personalizar mensajes

¡Con este sistema tendrás un flujo de desarrollo súper eficiente! 🚀