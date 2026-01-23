const STORAGE_KEYS = {
  users: 'users',
  session: 'session',
  expenses: 'expenses',
  accessLogs: 'accessLogs',
}

const readJson = (key, fallback) => {
  if (typeof localStorage === 'undefined') {
    return fallback
  }

  const raw = localStorage.getItem(key)
  if (!raw) {
    return fallback
  }

  try {
    return JSON.parse(raw)
  } catch (error) {
    return fallback
  }
}

const writeJson = (key, value) => {
  if (typeof localStorage === 'undefined') {
    return
  }

  localStorage.setItem(key, JSON.stringify(value))
}

export const createId = (prefix = 'id') => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }

  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(16).slice(2)}`
}

export const getUsers = () => readJson(STORAGE_KEYS.users, [])
export const setUsers = (users) => writeJson(STORAGE_KEYS.users, users)

export const getSession = () => readJson(STORAGE_KEYS.session, null)
export const setSession = (session) => writeJson(STORAGE_KEYS.session, session)
export const clearSession = () => {
  if (typeof localStorage === 'undefined') {
    return
  }

  localStorage.removeItem(STORAGE_KEYS.session)
}

export const getExpenses = () => readJson(STORAGE_KEYS.expenses, [])
export const setExpenses = (expenses) => writeJson(STORAGE_KEYS.expenses, expenses)
export const addExpense = (expense) => {
  const entry = {
    id: createId('expense'),
    createdAt: new Date().toISOString(),
    ...expense,
  }

  const next = [entry, ...getExpenses()]
  setExpenses(next)
  return entry
}
export const getExpensesByUser = (userId) =>
  getExpenses().filter((expense) => expense.userId === userId)

export const getAccessLogs = () => readJson(STORAGE_KEYS.accessLogs, [])
export const setAccessLogs = (logs) => writeJson(STORAGE_KEYS.accessLogs, logs)
export const addAccessLog = ({ action, email, success }) => {
  const entry = {
    id: createId('log'),
    at: new Date().toISOString(),
    action,
    email,
    success,
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
  }

  const next = [entry, ...getAccessLogs()]
  setAccessLogs(next)
  return entry
}
