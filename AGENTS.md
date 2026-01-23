# AGENTS

## Como navegar el repo
- Lee `README.md` primero para el mapa general.
- Usa `rg --files` para ubicar `index.html`, `estilo.css`, `tailwind.js`, `tailwind.config.js` y `*.jsx`.
- `Documentos/` y los PDFs/XLSX en la raiz son solo referencia.

## Como decidir donde tocar codigo
- Si el usuario menciona un ejercicio/caso, trabaja solo dentro de esa carpeta.
- UI HTML/Tailwind: edita `index.html` y, si existe, `estilo.css` en la misma carpeta.
- JS basico: revisa archivos como `codigo.js`, `miprograma.js`, `ejercicio8.js`.
- React/Vite: `pruebas/`, `SEM3/login_app/`, `SEM3/19&20.01.26/hola_react/`.
- Node script: `SEM3/19&20.01.26/proyecto_node/micodigo.js` con `npm run ejecutar`.

## Reglas de estilo detectadas del repo
- Mantener esqueleto HTML: `<!DOCTYPE html>`, `lang="en"`, `meta charset`, `meta viewport`.
- Tailwind se usa via `tailwind.js` local o CDN (`https://cdn.tailwindcss.com/`) en el `<head>`.
- Clases tipicas: `bg-*`, `text-*`, `flex`, `gap-*`, `rounded-*`, `shadow`, `border-*`, `hover:*`, `transition duration-300`.
- Archivos frecuentes: `index.html` (principal), `estilo.css` (custom), `tailwind.config.js` (a veces vacio).
- Assets: `IMG/` o `imagenes/`; fuentes en `fonts/` con `@font-face` + clase dedicada.
- JS en ejercicios: DOM directo (`document.getElementById`, `setAttribute`, `onclick = ...`).
- Comentarios en HTML en espanol para guiar pasos/estructuras.

## No tocar X sin pedir
- `Documentos/` y archivos de referencia (PDF/XLSX) en la raiz.
- `node_modules/`, `dist/`, `build/`, `out/`, `.cache/`, `.next/`, `.parcel-cache/`.
- No ejecutar formateadores automaticos ni reescribir estilo existente.

## Checklist de calidad antes de entregar
- `git status` limpio.
- `git submodule status` vacio.
- `git ls-files -s | findstr 160000` sin resultados.
- Nada nuevo en `node_modules/` o `dist/` en tracking.
- Rutas de assets correctas (`IMG/`, `fonts/`, `imagenes/`).
- Cambios concentrados en la carpeta objetivo.