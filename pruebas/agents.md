# Proyecto: Frontend Egresos (Req 4, 12, 22)

## Restricciones
- SOLO frontend. No backend, no base de datos, no API real.
- Persistir todo en localStorage.
- Debe ser responsive (mobile portrait primero).
- No usar librerías pesadas innecesarias.

## Requerimientos a implementar
1) Login (Req 4)
- Form con email+password.
- Sesión en localStorage.
- Registrar auditoría: LOGIN_SUCCESS / LOGIN_FAIL.

2) Registrar egreso (Req 12)
- Form: fecha, monto, categoría, descripción.
- Guardar egreso asociado al usuario logueado.
- Mostrar listado simple "Mis egresos" para evidenciar guardado.

3) Historial de acceso (Req 22)
- Vista Admin: tabla de accessLogs con filtros (email y acción).
- Registrar también LOGOUT.

## Modelo de datos (localStorage)
- users: [{id,name,email,passwordHash,role,createdAt}]
- session: {userId,email,role,loginAt}
- expenses: [{id,userId,date,amount,category,description,createdAt}]
- accessLogs: [{id,at,action,email,success,userAgent}]

## UX mínima
- Rutas: /login, /app (usuario), /admin (solo admin)
- Si no hay sesión -> redirigir a /login
- Si user no es admin -> bloquear /admin

## Entregables
- App corriendo con: npm install, npm run dev
- Build OK: npm run build
- README con pasos y credenciales demo