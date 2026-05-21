import api from './api'

const LEAVE_ENDPOINT = '/leaves'

export const leaveService = {
  // Apply leave
  applyLeave: async (leaveData) => {
    const response = await api.post(`${LEAVE_ENDPOINT}/apply`, leaveData)
    return response.data
  },

  // Get user leave balance
  getLeaveBalance: async () => {
    const response = await api.get(`${LEAVE_ENDPOINT}/balance`)
    return response.data
  },

  // Get leave history
  getLeaveHistory: async () => {
    const response = await api.get(`${LEAVE_ENDPOINT}/history`)
    return response.data
  },

  // Get pending leaves (for admin)
  getPendingLeaves: async () => {
    const response = await api.get(`${LEAVE_ENDPOINT}/pending`)
    return response.data
  },

  // Approve leave (for admin)
  approveLeave: async (leaveId) => {
    const response = await api.put(`${LEAVE_ENDPOINT}/${leaveId}/approve`)
    return response.data
  },

  // Reject leave (for admin)
  rejectLeave: async (leaveId, reason) => {
    const response = await api.put(`${LEAVE_ENDPOINT}/${leaveId}/reject`, { reason })
    return response.data
  },

  // Get all leave types
  getLeaveTypes: async () => {
    const response = await api.get(`${LEAVE_ENDPOINT}/types`)
    return response.data
  },

  // Get user leaves
  getUserLeaves: async (userId) => {
    const response = await api.get(`${LEAVE_ENDPOINT}/user/${userId}`)
    return response.data
  },

  // Cancel leave
  cancelLeave: async (leaveId) => {
    const response = await api.post(`${LEAVE_ENDPOINT}/${leaveId}/cancel`)
    return response.data
  },
}

export default leaveService
