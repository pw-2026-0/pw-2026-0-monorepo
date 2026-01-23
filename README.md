# PW 2026-0

Repositorio de ejercicios, practicas y mini proyectos para PW 2026-0.

## Indice rapido de carpetas
- Ejercicio1..Ejercicio8: ejercicios HTML/Tailwind (archivos `index.html`, `tailwind.js`, `tailwind.config.js`).
- Caso_Amanecer01: UI tipo tarjeta/perfil con Tailwind y assets en `IMG/`.
- REPACHON: repaso HTML con varias paginas `repachon*.html` y CSS `estilo.css` + `fonts/`.
- grancama: varias paginas `index*.html` con Tailwind.
- SEM3: clases/semana 3 con JS basico y apps con Node/Vite (`hola_react`, `login_app`, `proyecto_node`).
- TDD_CLASES: ejercicios por semana (HTML/CSS/JS) con assets en `fonts/` e `imagenes/`.
- pruebas: app Vite + React con rutas y Tailwind.
- Documentos: PDFs y XLSX de referencia (solo lectura).

## Como ejecutar
### Proyectos estaticos (HTML)
- Abrir `index.html` en el navegador o usar Live Server en VS Code.

### Proyectos con Node (package.json)
- `pruebas`: `npm install` -> `npm run dev` (Vite).
- `SEM3/login_app`: `npm install` -> `npm run dev` (Vite).
- `SEM3/19&20.01.26/hola_react`: `npm install` -> `npm run dev` (Vite).
- `SEM3/19&20.01.26/proyecto_node`: `npm install` -> `npm run ejecutar` (Node).

## Convenciones observadas
- HTML base con `<!DOCTYPE html>`, `lang="en"`, `meta charset` y `meta viewport`.
- Tailwind se usa via script local `tailwind.js` o CDN (`https://cdn.tailwindcss.com/`).
- Clases frecuentes: `bg-*`, `text-*`, `flex`, `gap-*`, `rounded-*`, `shadow`, `border-*`, `hover:*`, `transition duration-300`.
- CSS custom en `estilo.css` y fuentes con `@font-face` (carpeta `fonts/`).
- Assets en `IMG/` o `imagenes/`; paginas extra con sufijos (`index1.html`, `repachon1.html`, etc.).
- JS simple con DOM (`document.getElementById`, `setAttribute`, eventos en `onclick`).