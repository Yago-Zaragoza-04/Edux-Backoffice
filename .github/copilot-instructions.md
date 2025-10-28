# Edux Backoffice - Proyecto Astro + React

Este proyecto utiliza **Astro** como framework principal con integración de **React** para componentes interactivos.

## Tecnologías
- Astro v5.x
- React v19.x
- TypeScript (strict mode)
- HTML5 y CSS3

## Estructura del Proyecto
- `src/pages/` - Páginas Astro (rutas del sitio)
- `src/components/` - Componentes React y Astro
- `public/` - Archivos estáticos

## Componentes Disponibles
- **Welcome.tsx** - Componente de bienvenida con estado interactivo
- **Counter.tsx** - Contador interactivo con React

## Scripts
- `npm run dev` - Servidor de desarrollo (puerto 4321)
- `npm run build` - Build de producción
- `npm run preview` - Previsualizar build

## Directivas de Cliente
Los componentes React usan directivas para controlar la hidratación:
- `client:load` - Hidrata inmediatamente
- `client:idle` - Hidrata cuando el navegador está inactivo
- `client:visible` - Hidrata cuando es visible
- `client:only` - Solo en el cliente

## Estado del Proyecto
✅ Proyecto configurado y funcionando
✅ Integración de React completada
✅ Componentes de ejemplo creados
✅ Compilación verificada sin errores
✅ Servidor de desarrollo configurado
