import api from './api'

const authService = {
  login: async (email, password) => {
    const formData = new FormData()
    formData.append('username', email)
    formData.append('password', password)
    const response = await api.post('/auth/login', formData)
    return response.data
  },
  signup: async (name, email, password, role) => {
    const response = await api.post('/auth/signup', { name, email, password, role })
    return response.data
  },
  getCurrentUser: async () => {
    const response = await api.get('/users/me')
    return response.data
  }
}

export default authService
