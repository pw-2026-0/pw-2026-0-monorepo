import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { login as loginUser, logout as logoutUser } from '../lib/auth'
import { getSession } from '../lib/storage'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(getSession())

  const login = async (email, password) => {
    const result = await loginUser(email, password)
    if (result.success) {
      setSession(result.session)
    }
    return result
  }

  const logout = () => {
    logoutUser(session?.email || '')
    setSession(null)
  }

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === 'session') {
        setSession(getSession())
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const value = useMemo(() => ({ session, login, logout }), [session])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
