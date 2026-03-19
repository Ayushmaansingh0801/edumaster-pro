import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { API_BASE_URL } from '../../services/api'
import { 
  PlayIcon, 
  BookOpenIcon, 
  ClockIcon, 
  CheckBadgeIcon,
  ChevronRightIcon,
  LockClosedIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline'
import Forum from '../../components/course/Forum'

const CourseDetails = () => {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { user, token } = useSelector((state) => state.auth)
  const [course, setCourse] = useState(null)
  const [lectures, setLectures] = useState([])
  const [loading, setLoading] = useState(true)
  const [enrolling, setEnrolling] = useState(false)
  const [activeTab, setActiveTab] = useState('syllabus') // 'syllabus' or 'forum'

  const isEnrolled = user?.enrolled_courses?.includes(courseId)

  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        const [courseRes, lecturesRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/courses/${courseId}`),
          axios.get(`${API_BASE_URL}/lectures/${courseId}`)
        ])
        setCourse(courseRes.data)
        setLectures(lecturesRes.data)
      } catch (error) {
        console.error("Error fetching course data:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchCourseData()
  }, [courseId])

  const handleEnroll = async () => {
    if (!token) {
      navigate('/auth/login')
      return
    }
    setEnrolling(true)
    try {
      await axios.post(`${API_BASE_URL}/courses/${courseId}/enroll`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      // Refresh user data or just update local state
      window.location.reload() // Simple way to refresh enrollment status
    } catch (error) {
      alert("Enrollment failed. Please try again.")
    } finally {
      setEnrolling(false)
    }
  }

  if (loading) return <div className="p-8 text-center">Loading course details...</div>
  if (!course) return <div className="p-8 text-center text-red-500">Course not found.</div>

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Course Info & Syllabus */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{course.title}</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">{course.description}</p>
            
            <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center"><BookOpenIcon className="w-5 h-5 mr-1" /> {lectures.length} Lectures</span>
              <span className="flex items-center"><ClockIcon className="w-5 h-5 mr-1" /> {course.duration || '20+'} Hours</span>
              <span className="flex items-center"><CheckBadgeIcon className="w-5 h-5 mr-1" /> Certificate of Completion</span>
            </div>
          </div>

          {/* Tabs for Syllabus & Forum */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-2 shadow-sm border border-gray-100 dark:border-gray-700 flex gap-2">
            <button 
              onClick={() => setActiveTab('syllabus')}
              className={`flex-1 py-3 rounded-xl font-bold transition-all flex items-center justify-center ${
                activeTab === 'syllabus' ? 'bg-primary text-white shadow-lg' : 'hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-500'
              }`}
            >
              <BookOpenIcon className="w-5 h-5 mr-2" /> Syllabus
            </button>
            <button 
              onClick={() => setActiveTab('forum')}
              className={`flex-1 py-3 rounded-xl font-bold transition-all flex items-center justify-center ${
                activeTab === 'forum' ? 'bg-primary text-white shadow-lg' : 'hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-500'
              }`}
            >
              <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" /> Discussion Board
            </button>
          </div>

          {activeTab === 'syllabus' ? (
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-semibold mb-6">Course Syllabus</h2>
              <div className="space-y-4">
                {lectures.length > 0 ? (
                  lectures.sort((a, b) => a.order - b.order).map((lecture, index) => (
                    <div 
                      key={lecture._id}
                      onClick={() => isEnrolled && navigate(`/student/lecture/${lecture._id}`)}
                      className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                        isEnrolled 
                          ? 'cursor-pointer hover:bg-primary/5 border-gray-100 dark:border-gray-700' 
                          : 'bg-gray-50 dark:bg-gray-900/50 border-transparent opacity-75'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold mr-4">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">{lecture.title}</h3>
                          <p className="text-sm text-gray-500">{lecture.duration} mins</p>
                        </div>
                      </div>
                      {isEnrolled ? (
                        <PlayIcon className="w-6 h-6 text-primary" />
                      ) : (
                        <LockClosedIcon className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 italic">No lectures added yet.</p>
                )}
              </div>
            </div>
          ) : (
            <Forum courseId={courseId} user={user} token={token} />
          )}
        </div>

        {/* Right Column: Enrollment Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
            <img 
              src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60'} 
              alt={course.title}
              className="w-full h-48 object-cover rounded-xl mb-6"
            />
            
            <div className="mb-6">
              <div className="flex items-baseline mb-1">
                <span className="text-3xl font-bold">₹{course.price}</span>
                {course.price > 0 && (
                  <span className="ml-2 text-gray-500 line-through text-sm">₹{course.price * 2}</span>
                )}
              </div>
              <p className="text-green-600 text-sm font-medium">50% OFF Limited Time Offer</p>
            </div>

            {isEnrolled ? (
              <button 
                onClick={() => navigate(`/student/lecture/${lectures[0]?._id}`)}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center"
              >
                Go to Course <ChevronRightIcon className="w-5 h-5 ml-2" />
              </button>
            ) : (
              <button 
                onClick={handleEnroll}
                disabled={enrolling}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl transition-all disabled:opacity-50"
              >
                {enrolling ? 'Enrolling...' : 'Enroll Now'}
              </button>
            )}

            <div className="mt-6 space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-500">Includes:</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center"><CheckBadgeIcon className="w-4 h-4 mr-2 text-green-500" /> Lifetime Access</li>
                <li className="flex items-center"><CheckBadgeIcon className="w-4 h-4 mr-2 text-green-500" /> Mobile & TV Access</li>
                <li className="flex items-center"><CheckBadgeIcon className="w-4 h-4 mr-2 text-green-500" /> Doubt Support</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetails
