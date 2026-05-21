import api from './api'

const ATTENDANCE_ENDPOINT = '/attendance'
const unwrap = (response) => response.data?.data ?? response.data

export const attendanceService = {
  // Punch In
  punchIn: async (locationData) => {
    const response = await api.post(`${ATTENDANCE_ENDPOINT}/punch-in`, locationData)
    return unwrap(response)
  },

  // Punch Out
  punchOut: async (locationData) => {
    const response = await api.post(`${ATTENDANCE_ENDPOINT}/punch-out`, locationData)
    return unwrap(response)
  },

  // Get today's attendance
  getTodayAttendance: async () => {
    const response = await api.get(`${ATTENDANCE_ENDPOINT}/today`)
    return unwrap(response)
  },

  // Get attendance history
  getAttendanceHistory: async (startDate, endDate) => {
    const response = await api.get(`${ATTENDANCE_ENDPOINT}/history`, {
      params: { startDate, endDate },
    })
    return unwrap(response)
  },

  // Get attendance by date
  getAttendanceByDate: async (date) => {
    const response = await api.get(`${ATTENDANCE_ENDPOINT}/date/${date}`)
    return unwrap(response)
  },

  // Request attendance correction
  requestCorrection: async (attendanceId, correctionData) => {
    const response = await api.post(`${ATTENDANCE_ENDPOINT}/${attendanceId}/request-correction`, correctionData)
    return unwrap(response)
  },

  // Get monthly attendance
  getMonthlyAttendance: async (year, month) => {
    const response = await api.get(`${ATTENDANCE_ENDPOINT}/monthly`, {
      params: { year, month },
    })
    return unwrap(response)
  },

  // Start break
  startBreak: async () => {
    const response = await api.post(`${ATTENDANCE_ENDPOINT}/break-start`)
    return unwrap(response)
  },

  // End break
  endBreak: async () => {
    const response = await api.post(`${ATTENDANCE_ENDPOINT}/break-end`)
    return unwrap(response)
  },

  // Get break history
  getBreakHistory: async (attendanceId) => {
    const response = await api.get(`${ATTENDANCE_ENDPOINT}/${attendanceId}/breaks`)
    return unwrap(response)
  },
}

export default attendanceService
