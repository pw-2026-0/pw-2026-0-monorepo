import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navLinkClass = ({ isActive }) =>
  [
    'rounded-xl px-3 py-2 text-sm font-semibold transition',
    isActive
      ? 'bg-teal-700 text-white shadow-sm'
      : 'text-slate-700 hover:bg-teal-50',
  ].join(' ')

const AppLayout = () => {
  const { session, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen px-4 pb-10 pt-6 sm:px-6 lg:px-10">
      <header className="card-surface flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-3">
          <span className="tag">LOCAL STORAGE</span>
          <div>
            <h1 className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl">
              Frontend Egresos
            </h1>
            <p className="text-sm text-slate-600">
              Gestiona registros y accesos sin salir del navegador.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
            <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 font-semibold text-slate-700">
              Sesion: {session?.email}
            </span>
            <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 font-semibold uppercase text-slate-700">
              Rol: {session?.role}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {session?.role !== 'admin' && (
            <NavLink to="/app" className={navLinkClass}>
              Mis egresos
            </NavLink>
          )}
          {session?.role === 'admin' && (
            <NavLink to="/admin" className={navLinkClass}>
              Admin
            </NavLink>
          )}
          <button type="button" onClick={handleLogout} className="btn-outline">
            Salir
          </button>
        </div>
      </header>
      <main className="mt-6">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
