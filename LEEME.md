# BON — Digital Experience (código fuente)

Presentación interactiva en React + TypeScript + Vite, con Framer Motion, Remotion (`@remotion/player`) y Lucide.

## Comandos
```
npm install        # solo la primera vez (necesita Internet)
npm run dev        # modo desarrollo: http://localhost:5173
npm run build      # genera dist/ (un solo index.html + images/ + videos/)
```
Después de `npm run build`, copia `dist/index.html` y `dist/images` a `../PRESENTACION_BON/`.

## Dónde cambiar cosas
- `src/data/team.ts` — integrantes, números de lista, datos del colegio, temas y expositores.
- `src/data/sources.ts` — fuentes consultadas (panel R).
- `src/slides/index.ts` — ORDEN de las diapositivas, transiciones y notas del expositor.
- `src/slides/*.tsx` — contenido de cada sección (apertura, tema1–4, cierre).
- `src/remotion/` — intro de portada e intro del Reel (composiciones Remotion).
- `src/styles/tokens.css` — colores y tipografías.
- `public/images/` — imágenes optimizadas (WebP). `public/videos/` — Reel.

## URL útiles
- `?nointro` — salta la intro · `?revista` — abre en modo revista
- `?presenter=1` — modo expositor · `?print=1` — vista para PDF

## Publicar en Internet
Ver **GUIA_DE_PUBLICACION.md** (GitHub Pages con GitHub Actions, ya configurado en `.github/workflows/deploy.yml`).

## Diseño responsive
- Pantallas horizontales (1920×1080, 1366×768, 1280×720, 1024×768): diapositiva 16:9 completa, escalada sin cortes.
- Pantallas verticales o de menos de 900 px (tablets en vertical, teléfonos): cada página se reorganiza en una columna editorial (`src/styles/reflow.css`), con tipografía fluida (`clamp()`) y desplazamiento vertical.
