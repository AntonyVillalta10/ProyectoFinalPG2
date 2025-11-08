# Script para Copiar Componentes UI

## Componentes Críticos Ya Copiados
✅ utils.ts
✅ button.tsx
✅ card.tsx
✅ input.tsx

## Componentes Pendientes de Copiar Manualmente

### Prioridad ALTA (usados en el proyecto)
- [ ] badge.tsx
- [ ] dialog.tsx
- [ ] label.tsx
- [ ] scroll-area.tsx
- [ ] sonner.tsx
- [ ] calendar.tsx
- [ ] select.tsx
- [ ] checkbox.tsx
- [ ] switch.tsx
- [ ] tabs.tsx
- [ ] table.tsx
- [ ] dropdown-menu.tsx

### Copiar TODOS los archivos de /components/ui/ a /src/components/ui/

```bash
# Desde la raíz del proyecto:
cp components/ui/*.tsx src/components/ui/
cp components/ui/*.ts src/components/ui/
```

O manualmente copia cada archivo de la carpeta `/components/ui/` a `/src/components/ui/`

## Lista completa de archivos a copiar:

1. accordion.tsx
2. alert-dialog.tsx
3. alert.tsx
4. aspect-ratio.tsx
5. avatar.tsx
6. badge.tsx
7. breadcrumb.tsx
8. calendar.tsx
9. carousel.tsx
10. chart.tsx
11. checkbox.tsx
12. collapsible.tsx
13. command.tsx
14. context-menu.tsx
15. dialog.tsx
16. drawer.tsx
17. dropdown-menu.tsx
18. form.tsx
19. hover-card.tsx
20. input-otp.tsx
21. label.tsx
22. menubar.tsx
23. navigation-menu.tsx
24. pagination.tsx
25. popover.tsx
26. progress.tsx
27. radio-group.tsx
28. resizable.tsx
29. scroll-area.tsx
30. select.tsx
31. separator.tsx
32. sheet.tsx
33. sidebar.tsx
34. skeleton.tsx
35. slider.tsx
36. sonner.tsx
37. switch.tsx
38. table.tsx
39. tabs.tsx
40. textarea.tsx
41. toggle-group.tsx
42. toggle.tsx
43. tooltip.tsx
44. use-mobile.ts

**IMPORTANTE**: Después de copiar, NO necesitas modificar los imports de estos archivos.
Todos usan `import { cn } from "./utils"` que ya está copiado.
