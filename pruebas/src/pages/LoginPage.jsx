import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getHomeRoute } from '../lib/routes'

const LoginPage = () => {
  const navigate = useNavigate()
  const { login, session } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (session) {
      navigate(getHomeRoute(session), { replace: true })
    }
  }, [session, navigate])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const result = await login(form.email, form.password)
      if (!result.success) {
        setError('Credenciales invalidas. Intenta de nuevo.')
      } else {
        navigate(getHomeRoute(result.session), { replace: true })
      }
    } catch (submitError) {
      setError('No se pudo iniciar sesion. Intenta de nuevo.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <span className="tag">REQ 4 / 12 / 22</span>
          <div className="space-y-3">
            <h1 className="font-display text-4xl font-semibold text-slate-900 sm:text-5xl">
              Egresos en foco
            </h1>
            <p className="text-base text-slate-600 sm:text-lg">
              Accede a la demo frontend, registra egresos y revisa auditoria en
              localStorage sin depender de backend.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card-quiet p-4">
              <p className="text-sm font-semibold text-slate-900">
                Sesion local
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Guarda sesiones y registros de acceso con hashing SHA-256.
              </p>
            </div>
            <div className="card-quiet p-4">
              <p className="text-sm font-semibold text-slate-900">
                Panel listo
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Navega entre egresos y auditoria con rutas protegidas.
              </p>
            </div>
          </div>
        </div>

        <div className="card-surface p-6 sm:p-8">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              Iniciar sesion
            </h2>
            <p className="text-sm text-slate-600">
              Usa un correo demo para explorar la app.
            </p>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                className="input-field"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="admin@demo.com"
                autoComplete="email"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Contrasena
              </label>
              <input
                className="input-field"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Admin123!"
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Validando...' : 'Entrar'}
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900">
            <p className="font-semibold">Credenciales demo</p>
            <p className="mt-2">Admin: admin@demo.com / Admin123!</p>
            <p>Usuario: jeff@demo.com / Jeff123!</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
