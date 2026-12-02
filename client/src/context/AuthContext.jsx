import { createContext, useContext, useEffect, useState } from 'react'
import { apiRequest, getToken, saveToken, clearToken } from '../services/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Runs once when the app opens or the page is refreshed
  useEffect(() => {
    async function restoreSession() {
      if (!getToken()) {
        setLoading(false)
        return
      }
      try {
        const data = await apiRequest('/auth/me')
        setUser(data.user)
      } catch (error) {
        if (error.status === 401) clearToken() // token expired or invalid
        setUser(null)
      }
      setLoading(false)
    }
    restoreSession()
  }, [])

  function login(data) {
    saveToken(data.token)
    setUser(data.user)
  }

  function logout() {
    clearToken()
    setUser(null)
  }

  function updateUser(newUser) {
    setUser(newUser)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}