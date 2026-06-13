import { createContext, useContext, useEffect, useState } from 'react'
import { authApi } from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('astrologer-token'))
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('astrologer-user')
    return stored ? JSON.parse(stored) : null
  })

  useEffect(() => {
    if (token) {
      localStorage.setItem('astrologer-token', token)
    } else {
      localStorage.removeItem('astrologer-token')
    }
  }, [token])

  useEffect(() => {
    if (user) {
      localStorage.setItem('astrologer-user', JSON.stringify(user))
    } else {
      localStorage.removeItem('astrologer-user')
    }
  }, [user])

  const handleAuth = (response) => {
    setToken(response.data.token)
    setUser(response.data.user)
    return response.data
  }

  const login = async (payload) => handleAuth(await authApi.login(payload))
  const register = async (payload) => handleAuth(await authApi.register(payload))
  const logout = () => {
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}