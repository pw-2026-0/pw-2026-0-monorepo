import { addAccessLog, clearSession, getUsers, setSession } from './storage'
import { hashPassword } from './crypto'

export const login = async (email, password) => {
  const normalizedEmail = (email || '').trim().toLowerCase()
  const users = getUsers()
  const user = users.find(
    (candidate) => candidate.email.toLowerCase() === normalizedEmail,
  )

  const passwordHash = await hashPassword(password || '')
  const success = Boolean(user && user.passwordHash === passwordHash)

  addAccessLog({
    action: success ? 'LOGIN_SUCCESS' : 'LOGIN_FAIL',
    email: normalizedEmail,
    success,
  })

  if (!success) {
    return { success: false }
  }

  const session = {
    userId: user.id,
    email: user.email,
    role: user.role,
    loginAt: new Date().toISOString(),
  }

  setSession(session)
  return { success: true, session, user }
}

export const logout = (email) => {
  const normalizedEmail = email?.trim().toLowerCase() || ''

  addAccessLog({
    action: 'LOGOUT',
    email: normalizedEmail,
    success: true,
  })

  clearSession()
}
