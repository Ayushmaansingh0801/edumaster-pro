import api from './api'

const aiService = {
  solveDoubt: async (question) => {
    const response = await api.post('/ai/solve-doubt', { question })
    return response.data
  }
}

export default aiService
