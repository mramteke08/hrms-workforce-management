import { useEffect } from 'react'
import { useAuthStore } from '../context/store'
import authService from '../services/authService'

export const useAuth = () => {
  const { user, token, isLoading, error, setUser, setToken, setLoading, setError, logout } = useAuthStore()

  const login = async (email, password) => {
    setLoading(true)
    try {
      const response = await authService.login(email, password)
      setUser(response.user)
      setToken(response.token)
      setError(null)
      return response
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const register = async (userData) => {
    setLoading(true)
    try {
      const response = await authService.register(userData)
      setError(null)
      return response
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    authService.logout()
    logout()
  }

  return {
    user,
    token,
    isLoading,
    error,
    isAuthenticated: !!token && !!user,
    login,
    register,
    logout: handleLogout,
  }
}

export const useAuthRequired = () => {
  const { isAuthenticated } = useAuth()
  const auth = useAuth()

  useEffect(() => {
    if (!isAuthenticated) {
      window.location.href = '/login'
    }
  }, [isAuthenticated])

  return auth
}

export default useAuth
