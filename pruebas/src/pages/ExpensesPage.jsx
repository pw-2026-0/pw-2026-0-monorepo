import { useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { addExpense, getExpensesByUser } from '../lib/storage'

const categoryOptions = [
  'Alimentacion',
  'Transporte',
  'Servicios',
  'Salud',
  'Educacion',
  'Otros',
]

const formatAmount = (value) =>
  new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
  }).format(value)

const formatDateTime = (value) => {
  if (!value) return ''
  return value.replace('T', ' ').slice(0, 16)
}

const ExpensesPage = () => {
  const { session } = useAuth()
  const [form, setForm] = useState(() => ({
    date: new Date().toISOString().slice(0, 10),
    amount: '',
    category: '',
    description: '',
  }))
  const [error, setError] = useState('')
  const [expenses, setExpenses] = useState(() =>
    session ? getExpensesByUser(session.userId) : [],
  )

  const total = useMemo(
    () => expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    [expenses],
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')

    if (!session) {
      setError('No hay sesion activa.')
      return
    }

    if (
      !form.date ||
      !form.amount ||
      !form.category ||
      !form.description.trim()
    ) {
      setError('Completa todos los campos.')
      return
    }

    const amountValue = Number(form.amount)
    if (!Number.isFinite(amountValue) || amountValue <= 0) {
      setError('Monto invalido.')
      return
    }

    const entry = addExpense({
      userId: session.userId,
      date: form.date,
      amount: amountValue,
      category: form.category,
      description: form.description.trim(),
    })

    setExpenses((prev) => [entry, ...prev])
    setForm((prev) => ({
      ...prev,
      amount: '',
      category: '',
      description: '',
    }))
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <section className="card-surface p-6">
        <div className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            Registrar egreso
          </h2>
          <p className="text-sm text-slate-600">
            Completa los campos y guarda el gasto asociado a tu sesion.
          </p>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Fecha
            </label>
            <input
              type="date"
              name="date"
              className="input-field"
              value={form.date}
              onChange={handleChange}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Monto
            </label>
            <input
              type="number"
              name="amount"
              className="input-field"
              value={form.amount}
              onChange={handleChange}
              placeholder="250.00"
              min="0"
              step="0.01"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Categoria
            </label>
            <select
              name="category"
              className="select-field"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona</option>
              {categoryOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Descripcion
            </label>
            <textarea
              name="description"
              className="input-field min-h-[96px] resize-none"
              value={form.description}
              onChange={handleChange}
              placeholder="Ej: Taxi al aeropuerto"
              required
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {error}
            </div>
          )}

          <button type="submit" className="btn-primary w-full">
            Guardar egreso
          </button>
        </form>
      </section>

      <section className="card-surface p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900">
              Mis egresos
            </h2>
            <p className="text-sm text-slate-600">
              Total registrado: {formatAmount(total)}
            </p>
          </div>
          <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700">
            {expenses.length} registros
          </span>
        </div>

        <div className="table-wrap mt-5">
          <table className="min-w-[720px] text-left text-sm text-slate-700">
            <thead className="border-b border-slate-200/80 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Fecha</th>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Descripcion</th>
                <th className="px-4 py-3 text-right">Monto</th>
                <th className="px-4 py-3">Registrado</th>
              </tr>
            </thead>
            <tbody>
              {expenses.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-6 text-center text-sm text-slate-500"
                  >
                    Aun no hay egresos registrados.
                  </td>
                </tr>
              ) : (
                expenses.map((expense) => (
                  <tr key={expense.id} className="border-b border-slate-100/80">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {expense.date}
                    </td>
                    <td className="px-4 py-3">{expense.category}</td>
                    <td className="px-4 py-3">{expense.description}</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-900">
                      {formatAmount(expense.amount)}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {formatDateTime(expense.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default ExpensesPage
