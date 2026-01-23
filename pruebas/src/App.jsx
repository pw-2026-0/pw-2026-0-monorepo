import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import { AdminRoute, ProtectedRoute, UserRoute } from './components/RouteGuards'
import { useAuth } from './context/AuthContext'
import { getHomeRoute } from './lib/routes'
import AdminPage from './pages/AdminPage'
import ExpensesPage from './pages/ExpensesPage'
import LoginPage from './pages/LoginPage'

function App() {
  const { session } = useAuth()
  const fallbackRoute = getHomeRoute(session)

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route element={<UserRoute />}>
            <Route path="/app" element={<ExpensesPage />} />
          </Route>
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Route>
      </Route>
      <Route path="/" element={<Navigate to={fallbackRoute} replace />} />
      <Route path="*" element={<Navigate to={fallbackRoute} replace />} />
    </Routes>
  )
}

export default App
