import api from './api'

const AUTH_ENDPOINT = '/auth'

const unwrap = (response) => response.data?.data ?? response.data

export const authService = {
  // Register user
  register: async (userData) => {
    const response = await api.post(`${AUTH_ENDPOINT}/register`, userData)
    return unwrap(response)
  },

  // Login
  login: async (email, password) => {
    const response = await api.post(`${AUTH_ENDPOINT}/login`, { email, password })
    const payload = unwrap(response)
    if (payload.token) {
      localStorage.setItem('authToken', payload.token)
      localStorage.setItem('user', JSON.stringify(payload.user))
    }
    return payload
  },

  // Logout
  logout: () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
  },

  // Forgot password
  forgotPassword: async (email) => {
    const response = await api.post(`${AUTH_ENDPOINT}/forgot-password`, { email })
    return unwrap(response)
  },

  // Reset password
  resetPassword: async (token, newPassword) => {
    const response = await api.post(`${AUTH_ENDPOINT}/reset-password`, { token, newPassword })
    return unwrap(response)
  },

  // Get current user
  getCurrentUser: () => {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  },

  // Verify token
  verifyToken: async () => {
    const response = await api.get(`${AUTH_ENDPOINT}/verify`)
    return unwrap(response)
  },

  // Refresh token
  refreshToken: async () => {
    const response = await api.post(`${AUTH_ENDPOINT}/refresh`)
    const payload = unwrap(response)
    if (payload.token) {
      localStorage.setItem('authToken', payload.token)
    }
    return payload
  },
}

export default authService
