import axios from 'axios'

// Use Environment Variables for dynamic hosting
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'
export const AI_SERVICE_URL = import.meta.env.VITE_AI_URL || 'http://localhost:8001'

const api = axios.create({
  baseURL: API_BASE_URL,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
