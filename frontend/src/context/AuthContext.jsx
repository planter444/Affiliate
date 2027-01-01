import React, { createContext, useContext, useState, useEffect } from 'react'
import { login as loginApi, verifyToken } from '../services/api'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('admin_token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) {
      verifyToken(token).then(response => {
        if (response.success) {
          setUser(response.admin)
        } else {
          localStorage.removeItem('admin_token')
          setToken(null)
        }
        setLoading(false)
      }).catch(() => {
        localStorage.removeItem('admin_token')
        setToken(null)
        setLoading(false)
      })
    } else {
      setLoading(false)
    }
  }, [token])

  const login = async (email, password) => {
    const response = await loginApi(email, password)
    if (response.success) {
      setUser(response.admin)
      setToken(response.token)
      localStorage.setItem('admin_token', response.token)
      return { success: true }
    }
    return { success: false, error: 'Invalid credentials' }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('admin_token')
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
