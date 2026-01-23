# Frontend Egresos

Demo frontend (React + Vite + Tailwind) con login, registro de egresos y auditoria. Todo se guarda en localStorage.

## Requisitos

- Node.js 18+

## Instalacion y uso

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Credenciales demo

- Admin: `admin@demo.com` / `Admin123!`
- Usuario: `jeff@demo.com` / `Jeff123!`

## Rutas

- `/login`
- `/app`
- `/admin` (solo admin)

## Notas

- Persistencia en `localStorage` (users, session, expenses, accessLogs).
- Passwords con hash SHA-256 via Web Crypto.
- Auditoria registra `LOGIN_SUCCESS`, `LOGIN_FAIL` y `LOGOUT`.
