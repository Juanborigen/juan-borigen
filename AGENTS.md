# Agentes del proyecto

## Stack
- Framework: Next.js 15 (App Router, Turbopack en dev)
- Lenguaje: TypeScript (modo strict)
- Estilos: Tailwind CSS v4 + SCSS (utility-first, sin estilos inline)
- Animaciones: GSAP · scroll suave con Lenis · partículas con React Three Fiber
- Estado global: Zustand
- React 19
- Contenido de escritos: WordPress (API REST de juanborigen.com)

## Estructura del proyecto
app/             → rutas (App Router) y `globals.scss`
components/      → componentes de UI reutilizables
lib/
  api/           → fetch a WordPress
  store/         → stores de Zustand
  contact.ts     → mail, WhatsApp y rutas de contacto
types/           → tipos TypeScript compartidos
lenis.ts         → re-export de `lenis/react`

## Colores y tema
- Los tokens viven en el `@theme` de `app/globals.scss` (fuente: design system "Juan Borigen").
- Marca: `main-white`, `main-black`. Elementos: `fire`, `water`, `earth`, `air`, cada uno con `-dark`.
- Semánticos: `background` / `foreground`, se invierten con `data-theme="dark"` en `<html>`.
- `fire`, `water` y `earth` no sirven como texto sobre `main-black`; `air` no sirve como texto sobre `main-white`.
- Ojo: `globals.scss` fija `color` en `a, p, button, h1, h2…` fuera de `@layer`, y eso pisa las utilidades de color de Tailwind. Usar `!` (`text-background!`) cuando haga falta.

## Componentes clave
- `TransitionLink` → links internos con la transición de página (no pasarle `onClick`).
- `CtaLink` → botón CTA; `external` para links fuera del sitio.
- `ElementSymbols` → los cuatro símbolos de los elementos.

## Comandos
- `npm run dev`        → servidor de desarrollo
- `npm run build`      → build de producción
- `npx tsc --noEmit`   → typecheck
- `npm run lint`       → ESLint (hoy falla: `eslint.config.mjs` usa `defineConfig` sin importarlo)

## Reglas para tareas autónomas
- No modificar `app/layout.tsx` sin preguntar antes
- No eliminar archivos sin pedido explícito — preferir renombrar o refactorizar
- Siempre ejecutar typecheck antes de dar una tarea por terminada
- No correr `npm run build` con `npm run dev` levantado: comparten `.next` y el dev queda roto
- Si hay dudas sobre una decisión de diseño, preguntar antes de implementar
- Las animaciones van en un hook dedicado `useGsap` o en la carpeta `animations/`

## Convenciones GSAP
- Todos los timelines usan `useLayoutEffect` + cleanup con `tl.kill()`
- ScrollTrigger siempre registrado: `gsap.registerPlugin(ScrollTrigger)`
- Preferir `gsap.context()` para animaciones con scope de componente
- Los valores de animación usan custom properties de CSS cuando sea posible
