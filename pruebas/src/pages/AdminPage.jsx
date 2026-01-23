import { useMemo, useState } from 'react'
import { getAccessLogs } from '../lib/storage'

const actionOptions = ['ALL', 'LOGIN_SUCCESS', 'LOGIN_FAIL', 'LOGOUT']

const formatDateTime = (value) => {
  if (!value) return ''
  return value.replace('T', ' ').slice(0, 19)
}

const AdminPage = () => {
  const [filters, setFilters] = useState({ email: '', action: 'ALL' })
  const [logs, setLogs] = useState(() => getAccessLogs())

  const filteredLogs = useMemo(() => {
    const emailFilter = filters.email.trim().toLowerCase()
    return logs.filter((log) => {
      const matchesEmail = emailFilter
        ? log.email?.toLowerCase().includes(emailFilter)
        : true
      const matchesAction =
        filters.action === 'ALL' ? true : log.action === filters.action
      return matchesEmail && matchesAction
    })
  }, [filters, logs])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  const handleRefresh = () => setLogs(getAccessLogs())

  return (
    <section className="card-surface p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            Historial de acceso
          </h2>
          <p className="text-sm text-slate-600">
            Filtra por correo o accion para revisar la auditoria.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:w-[420px]">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase text-slate-500">
              Email
            </label>
            <input
              type="text"
              name="email"
              className="input-field"
              placeholder="Buscar correo"
              value={filters.email}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase text-slate-500">
              Accion
            </label>
            <select
              name="action"
              className="select-field"
              value={filters.action}
              onChange={handleChange}
            >
              {actionOptions.map((option) => (
                <option key={option} value={option}>
                  {option === 'ALL' ? 'TODAS' : option}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="text-slate-600">
          {filteredLogs.length} registros visibles
        </span>
        <button type="button" className="btn-outline" onClick={handleRefresh}>
          Actualizar
        </button>
      </div>

      <div className="table-wrap mt-5">
        <table className="min-w-[860px] text-left text-sm text-slate-700">
          <thead className="border-b border-slate-200/80 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Fecha</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Accion</th>
              <th className="px-4 py-3">Exito</th>
              <th className="px-4 py-3">User Agent</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-6 text-center text-sm text-slate-500"
                >
                  No hay registros con estos filtros.
                </td>
              </tr>
            ) : (
              filteredLogs.map((log) => (
                <tr key={log.id} className="border-b border-slate-100/80">
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {formatDateTime(log.at)}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {log.email}
                  </td>
                  <td className="px-4 py-3">{log.action}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${
                        log.success
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : 'border-rose-200 bg-rose-50 text-rose-700'
                      }`}
                    >
                      {log.success ? 'OK' : 'FAIL'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {log.userAgent}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default AdminPage
