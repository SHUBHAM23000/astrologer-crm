import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('astrologer-token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authApi = {
  login: (payload) => api.post('/auth/login', payload),
  register: (payload) => api.post('/auth/register', payload),
}

export const astrologersApi = {
  list: (params = {}) => api.get('/astrologers', { params }),
  get: (id) => api.get(`/astrologers/${id}`),
  create: (payload) => api.post('/astrologers', payload),
  update: (id, payload) => api.put(`/astrologers/${id}`, payload),
  remove: (id) => api.delete(`/astrologers/${id}`),
}

export const appointmentsApi = {
  list: () => api.get('/appointments'),
  get: (id) => api.get(`/appointments/${id}`),
  create: (payload) => api.post('/appointments', payload),
  update: (id, payload) => api.put(`/appointments/${id}`, payload),
  remove: (id) => api.delete(`/appointments/${id}`),
}

export const dashboardApi = {
  stats: () => api.get('/dashboard/stats'),
}

export default api