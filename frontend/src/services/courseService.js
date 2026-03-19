import api from './api'

const courseService = {
  getCourses: async () => {
    const response = await api.get('/courses/')
    return response.data
  },
  getCourse: async (id) => {
    const response = await api.get(`/courses/${id}`)
    return response.data
  },
  createCourse: async (courseData) => {
    const response = await api.post('/courses/', courseData)
    return response.data
  },
  getLectures: async (courseId) => {
    const response = await api.get(`/lectures/${courseId}`)
    return response.data
  },
  createLecture: async (lectureData) => {
    const response = await api.post('/lectures/', lectureData)
    return response.data
  }
}

export default courseService
