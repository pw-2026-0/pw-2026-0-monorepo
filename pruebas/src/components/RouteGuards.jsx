import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export const ProtectedRoute = () => {
  const { session } = useAuth()
  if (!session) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export const AdminRoute = () => {
  const { session } = useAuth()
  if (!session) {
    return <Navigate to="/login" replace />
  }

  if (session.role !== 'admin') {
    return <Navigate to="/app" replace />
  }

  return <Outlet />
}

export const UserRoute = () => {
  const { session } = useAuth()
  if (!session) {
    return <Navigate to="/login" replace />
  }

  if (session.role === 'admin') {
    return <Navigate to="/admin" replace />
  }

  return <Outlet />
}
