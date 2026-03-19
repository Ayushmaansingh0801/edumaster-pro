import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { API_BASE_URL } from '../../services/api'
import { 
  PlusIcon, 
  TrashIcon, 
  DocumentPlusIcon,
  AcademicCapIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

const TestCreator = () => {
  const navigate = useNavigate()
  const { user, token } = useSelector((state) => state.auth)
  
  const [testInfo, setTestInfo] = useState({
    title: '',
    description: '',
    course_id: '',
    duration: 30, // minutes
  })
  
  const [questions, setQuestions] = useState([
    { id: Date.now(), text: '', options: ['', '', '', ''], correct_option: 0 }
  ])
  
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/courses/my-courses`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setCourses(res.data)
      } catch (error) {
        console.error("Error fetching courses:", error)
      }
    }
    fetchMyCourses()
  }, [token])

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { id: Date.now(), text: '', options: ['', '', '', ''], correct_option: 0 }
    ])
  }

  const removeQuestion = (id) => {
    if (questions.length === 1) return
    setQuestions(questions.filter(q => q.id !== id))
  }

  const handleQuestionChange = (id, field, value) => {
    setQuestions(questions.map(q => q.id === id ? { ...q, [field]: value } : q))
  }

  const handleOptionChange = (qId, oIdx, value) => {
    setQuestions(questions.map(q => {
      if (q.id === qId) {
        const newOptions = [...q.options]
        newOptions[oIdx] = value
        return { ...q, options: newOptions }
      }
      return q
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!testInfo.course_id) return alert("Please select a course")
    
    setLoading(true)
    try {
      await axios.post(`${API_BASE_URL}/tests/`, {
        ...testInfo,
        questions: questions
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      alert("Test created successfully!")
      navigate('/teacher/dashboard')
    } catch (error) {
      alert("Failed to create test")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mr-4 shadow-sm">
            <DocumentPlusIcon className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white">Create New Test</h1>
            <p className="text-gray-500 font-medium">Design your custom assessment</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Test Settings */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold mb-8 flex items-center">
            <AcademicCapIcon className="w-6 h-6 mr-2 text-primary" /> Test Configuration
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="block text-sm font-bold uppercase tracking-wider text-gray-500">Test Title</label>
              <input
                required
                type="text"
                placeholder="e.g. Unit 1: Physics Basics"
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none transition-all"
                value={testInfo.title}
                onChange={(e) => setTestInfo({ ...testInfo, title: e.target.value })}
              />
            </div>
            
            <div className="space-y-4">
              <label className="block text-sm font-bold uppercase tracking-wider text-gray-500">Target Course</label>
              <select
                required
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none transition-all"
                value={testInfo.course_id}
                onChange={(e) => setTestInfo({ ...testInfo, course_id: e.target.value })}
              >
                <option value="">Select a Course</option>
                {courses.map(course => (
                  <option key={course._id} value={course._id}>{course.title}</option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold uppercase tracking-wider text-gray-500">Duration (Minutes)</label>
              <div className="relative">
                <input
                  required
                  type="number"
                  min="1"
                  className="w-full px-5 py-4 pl-12 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none transition-all"
                  value={testInfo.duration}
                  onChange={(e) => setTestInfo({ ...testInfo, duration: parseInt(e.target.value) })}
                />
                <ClockIcon className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold uppercase tracking-wider text-gray-500">Description</label>
              <input
                type="text"
                placeholder="e.g. Final mock test for Unit 1"
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none transition-all"
                value={testInfo.description}
                onChange={(e) => setTestInfo({ ...testInfo, description: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Questions Section */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black">Questions ({questions.length})</h2>
            <button
              type="button"
              onClick={addQuestion}
              className="flex items-center px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold shadow-lg shadow-primary/20 transition-all"
            >
              <PlusIcon className="w-5 h-5 mr-2" /> Add Question
            </button>
          </div>

          {questions.map((q, qIdx) => (
            <div key={q.id} className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 relative group">
              <button
                type="button"
                onClick={() => removeQuestion(q.id)}
                className="absolute top-6 right-6 p-2 text-gray-300 hover:text-red-500 transition-colors"
              >
                <TrashIcon className="w-6 h-6" />
              </button>

              <div className="mb-8">
                <label className="block text-xs font-black uppercase tracking-widest text-primary mb-4">Question {qIdx + 1}</label>
                <textarea
                  required
                  placeholder="Enter your question here..."
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none resize-none min-h-[100px] font-medium"
                  value={q.text}
                  onChange={(e) => handleQuestionChange(q.id, 'text', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {q.options.map((opt, oIdx) => (
                  <div key={oIdx} className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleQuestionChange(q.id, 'correct_option', oIdx)}
                      className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold border-2 transition-all ${
                        q.correct_option === oIdx 
                          ? 'bg-green-500 border-green-500 text-white' 
                          : 'border-gray-200 dark:border-gray-700 text-gray-400 hover:border-primary'
                      }`}
                    >
                      {String.fromCharCode(65 + oIdx)}
                    </button>
                    <input
                      required
                      type="text"
                      placeholder={`Option ${String.fromCharCode(65 + oIdx)}`}
                      className="flex-1 px-5 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none"
                      value={opt}
                      onChange={(e) => handleOptionChange(q.id, oIdx, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-12 py-5 bg-primary hover:bg-primary-dark text-white rounded-3xl font-black text-lg shadow-xl shadow-primary/30 transition-all flex items-center"
          >
            {loading ? 'Creating Test...' : 'Publish Test'} <CheckCircleIcon className="w-6 h-6 ml-3" />
          </button>
        </div>
      </form>
    </div>
  )
}

export default TestCreator
