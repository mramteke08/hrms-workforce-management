import api from './api'

const HRMS_ENDPOINT = '/hrms'
const unwrap = (response) => response.data?.data ?? response.data

export const hrmsService = {
  getModules: async () => {
    const response = await api.get(`${HRMS_ENDPOINT}/modules`)
    return unwrap(response)
  },

  getRecords: async (module) => {
    const response = await api.get(`${HRMS_ENDPOINT}/records`, {
      params: module ? { module } : {},
    })
    return unwrap(response)
  },

  createRecord: async (record) => {
    const response = await api.post(`${HRMS_ENDPOINT}/records`, record)
    return unwrap(response)
  },

  updateRecord: async (id, record) => {
    const response = await api.put(`${HRMS_ENDPOINT}/records/${id}`, record)
    return unwrap(response)
  },
}

export default hrmsService
