import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './context/AuthContext'
import { ensureSeedUsers } from './lib/seed'

const bootstrap = async () => {
  try {
    await ensureSeedUsers()
  } catch (error) {
    console.error('Failed to seed users', error)
  }

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <AuthProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AuthProvider>
    </StrictMode>,
  )
}

bootstrap()
