import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthPage } from './pages/AuthPage'
import { Layout } from './components/Layout'
import { DashboardPage } from './pages/DashboardPage'
import { AstrologersPage } from './pages/AstrologersPage'
import { AppointmentsPage } from './pages/AppointmentsPage'
import { useAuth } from './context/AuthContext'

function ProtectedRoute({ children }) {
  const { token } = useAuth()
  if (!token) {
    return <Navigate to="/auth" replace />
  }
  return children
}

export default function App() {
  const { token } = useAuth()

  return (
    <Routes>
      <Route
        path="/auth"
        element={token ? <Navigate to="/dashboard" replace /> : <AuthPage />}
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="astrologers" element={<AstrologersPage />} />
        <Route path="appointments" element={<AppointmentsPage />} />
      </Route>
      <Route path="*" element={<Navigate to={token ? '/dashboard' : '/auth'} replace />} />
    </Routes>
  )
}