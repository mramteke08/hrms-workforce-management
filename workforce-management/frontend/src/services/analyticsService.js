import api from './api'

const ANALYTICS_ENDPOINT = '/analytics'
const unwrap = (response) => response.data?.data ?? response.data

export const analyticsService = {
  // Get dashboard analytics
  getDashboardAnalytics: async (params = {}) => {
    const response = await api.get(`${ANALYTICS_ENDPOINT}/dashboard`, { params })
    return unwrap(response)
  },

  // Get attendance analytics
  getAttendanceAnalytics: async (startDate, endDate) => {
    const response = await api.get(`${ANALYTICS_ENDPOINT}/attendance`, {
      params: { startDate, endDate },
    })
    return unwrap(response)
  },

  // Get productivity analytics
  getProductivityAnalytics: async (params = {}) => {
    const response = await api.get(`${ANALYTICS_ENDPOINT}/productivity`, { params })
    return unwrap(response)
  },

  // Get department analytics
  getDepartmentAnalytics: async (params = {}) => {
    const response = await api.get(`${ANALYTICS_ENDPOINT}/department`, { params })
    return unwrap(response)
  },

  // Get work hours analytics
  getWorkHoursAnalytics: async (params = {}) => {
    const response = await api.get(`${ANALYTICS_ENDPOINT}/work-hours`, { params })
    return unwrap(response)
  },

  // Export report
  exportReport: async (format, params = {}) => {
    const response = await api.get(`${ANALYTICS_ENDPOINT}/export`, {
      params: { format, ...params },
      responseType: 'blob',
    })
    return response.data
  },

  // Get attendance heatmap
  getAttendanceHeatmap: async () => {
    const response = await api.get(`${ANALYTICS_ENDPOINT}/heatmap`)
    return unwrap(response)
  },

  // Get monthly report
  getMonthlyReport: async (year, month) => {
    const response = await api.get(`${ANALYTICS_ENDPOINT}/monthly-report`, {
      params: { year, month },
    })
    return unwrap(response)
  },
}

export default analyticsService
