import api from './api'

const EMPLOYEE_ENDPOINT = '/employees'
const unwrap = (response) => response.data?.data ?? response.data

export const employeeService = {
  // Get all employees (admin)
  getAllEmployees: async (params = {}) => {
    const response = await api.get(EMPLOYEE_ENDPOINT, { params })
    return unwrap(response)
  },

  // Get employee by ID
  getEmployeeById: async (id) => {
    const response = await api.get(`${EMPLOYEE_ENDPOINT}/${id}`)
    return unwrap(response)
  },

  // Get current employee profile
  getProfile: async () => {
    const response = await api.get(`${EMPLOYEE_ENDPOINT}/profile/current`)
    return unwrap(response)
  },

  // Update employee profile
  updateProfile: async (profileData) => {
    const response = await api.put(`${EMPLOYEE_ENDPOINT}/profile`, profileData)
    return response.data
  },

  // Upload profile image
  uploadProfileImage: async (file) => {
    const formData = new FormData()
    formData.append('file', file)
    const response = await api.post(`${EMPLOYEE_ENDPOINT}/upload-image`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  },

  // Get online employees (admin)
  getOnlineEmployees: async () => {
    const response = await api.get(`${EMPLOYEE_ENDPOINT}/online`)
    return unwrap(response)
  },

  // Search employees
  searchEmployees: async (query) => {
    const response = await api.get(`${EMPLOYEE_ENDPOINT}/search`, {
      params: { q: query },
    })
    return response.data
  },

  // Get employee department
  getEmployeeDepartment: async (employeeId) => {
    const response = await api.get(`${EMPLOYEE_ENDPOINT}/${employeeId}/department`)
    return response.data
  },

  // Get employee statistics
  getEmployeeStats: async (employeeId) => {
    const response = await api.get(`${EMPLOYEE_ENDPOINT}/${employeeId}/stats`)
    return response.data
  },
}

export default employeeService
