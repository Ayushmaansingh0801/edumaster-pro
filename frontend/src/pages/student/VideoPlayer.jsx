import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { API_BASE_URL, AI_SERVICE_URL } from '../../services/api'
import { 
  ChevronLeftIcon,
  ChevronRightIcon,
  QuestionMarkCircleIcon,
  ChatBubbleBottomCenterTextIcon,
  VideoCameraIcon,
  CheckCircleIcon,
  DocumentArrowDownIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'

const VideoPlayer = () => {
  const { lectureId } = useParams()
  const navigate = useNavigate()
  const { user, token } = useSelector((state) => state.auth)
  const [lecture, setLecture] = useState(null)
  const [allLectures, setAllLectures] = useState([])
  const [loading, setLoading] = useState(true)
  const [aiDoubt, setAiDoubt] = useState("")
  const [aiResponse, setAiResponse] = useState("")
  const [askingAi, setAskingAi] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    const fetchLectureData = async () => {
      try {
        // First get the current lecture
        const res = await axios.get(`${API_BASE_URL}/lectures/detail/${lectureId}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setLecture(res.data)
        
        // Then get all lectures for this course to show in the sidebar
        const allRes = await axios.get(`${API_BASE_URL}/lectures/${res.data.course_id}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setAllLectures(allRes.data.sort((a, b) => a.order - b.order))
      } catch (error) {
        console.error("Error fetching lecture:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchLectureData()
  }, [lectureId, token])

  const handleAiDoubt = async (e) => {
    e.preventDefault()
    if (!aiDoubt.trim()) return
    setAskingAi(true)
    try {
      const res = await axios.post(`${AI_SERVICE_URL}/solve`, {
        question: aiDoubt,
        context: lecture?.title
      })
      setAiResponse(res.data.solution)
    } catch (error) {
      setAiResponse("Sorry, AI service is currently unavailable.")
    } finally {
      setAskingAi(false)
    }
  }

  const markComplete = async () => {
    try {
      await axios.post(`http://localhost:8000/users/progress/${lectureId}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      // Optional: Show a success toast or update UI
    } catch (error) {
      console.error("Error marking completion:", error)
    }
  }

  if (loading) return <div className="p-8 text-center">Loading lecture...</div>
  if (!lecture) return <div className="p-8 text-center text-red-500">Lecture not found.</div>

  const currentIndex = allLectures.findIndex(l => l._id === lectureId)
  const prevLecture = currentIndex > 0 ? allLectures[currentIndex - 1] : null
  const nextLecture = currentIndex < allLectures.length - 1 ? allLectures[currentIndex + 1] : null

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden bg-gray-50 dark:bg-gray-950">
      {/* Left Column: Video & AI Solver */}
      <div className="flex-1 flex flex-col overflow-y-auto custom-scrollbar">
        {/* Video Section */}
        <div className="aspect-video w-full bg-black relative group">
          <iframe 
            src={lecture.video_url.includes('youtube.com') 
              ? lecture.video_url.replace('watch?v=', 'embed/') 
              : lecture.video_url}
            title={lecture.title}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        {/* Info & AI Section */}
        <div className="p-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{lecture.title}</h1>
              <div className="flex items-center text-sm text-gray-500 gap-4">
                <span className="flex items-center"><VideoCameraIcon className="w-4 h-4 mr-1" /> Lecture {currentIndex + 1}</span>
                <span className="flex items-center"><CheckCircleIcon className="w-4 h-4 mr-1" /> 100% Complete</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {lecture.notes_url && (
                <button 
                  onClick={() => setShowNotes(true)}
                  className="flex items-center px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <DocumentArrowDownIcon className="w-5 h-5 mr-2" /> View Notes
                </button>
              )}
              <button 
                onClick={markComplete}
                className="px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors"
              >
                Mark as Completed
              </button>
            </div>
          </div>

          <hr className="border-gray-200 dark:border-gray-800" />

          {/* AI Doubt Solver Widget */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-500 mr-3">
                <QuestionMarkCircleIcon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold">AI Doubt Solver</h2>
                <p className="text-sm text-gray-500">Ask anything related to this lecture</p>
              </div>
            </div>

            <form onSubmit={handleAiDoubt} className="space-y-4">
              <div className="relative">
                <textarea 
                  value={aiDoubt}
                  onChange={(e) => setAiDoubt(e.target.value)}
                  placeholder="Type your question here..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-primary focus:border-transparent outline-none min-h-[100px] resize-none"
                />
                <button 
                  type="submit"
                  disabled={askingAi}
                  className="absolute bottom-3 right-3 p-2 bg-primary text-white rounded-lg hover:bg-primary-dark disabled:opacity-50"
                >
                  {askingAi ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <ChatBubbleBottomCenterTextIcon className="w-5 h-5" />
                  )}
                </button>
              </div>
            </form>

            {aiResponse && (
              <div className="mt-6 p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-xl">
                <div className="flex items-center text-indigo-500 text-sm font-bold mb-2 uppercase tracking-wider">
                  <CheckCircleIcon className="w-4 h-4 mr-2" /> AI Solution
                </div>
                <div className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                  {aiResponse}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Column: Playlist & Navigation */}
      <div className="w-full lg:w-96 border-l border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col">
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold mb-4">Course Content</h2>
          <div className="flex justify-between items-center gap-2">
            <button 
              disabled={!prevLecture}
              onClick={() => navigate(`/student/lecture/${prevLecture?._id}`)}
              className="flex-1 flex items-center justify-center px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-30 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <ChevronLeftIcon className="w-4 h-4 mr-1" /> Prev
            </button>
            <button 
              disabled={!nextLecture}
              onClick={() => navigate(`/student/lecture/${nextLecture?._id}`)}
              className="flex-1 flex items-center justify-center px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-30 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              Next <ChevronRightIcon className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {allLectures.map((item, index) => (
            <Link
              key={item._id}
              to={`/student/lecture/${item._id}`}
              className={`flex items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800 transition-colors ${
                item._id === lectureId ? 'bg-primary/5 border-l-4 border-l-primary' : ''
              }`}
            >
              <div className="w-8 h-8 rounded-full flex-shrink-0 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs font-bold mr-4">
                {index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`text-sm font-medium truncate ${item._id === lectureId ? 'text-primary' : ''}`}>
                  {item.title}
                </h3>
                <p className="text-xs text-gray-500">{item.duration} mins</p>
              </div>
              {item._id === lectureId && <PlayIcon className="w-5 h-5 text-primary ml-2" />}
            </Link>
          ))}
        </div>
      </div>

      {/* Notes Modal/Viewer */}
      {showNotes && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-gray-900 w-full max-w-5xl h-[90vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center">
                <DocumentArrowDownIcon className="w-6 h-6 mr-2 text-primary" /> Study Material: {lecture.title}
              </h3>
              <button 
                onClick={() => setShowNotes(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 bg-gray-100 dark:bg-gray-950 p-4">
              {/* Note: Real PDF viewer would use react-pdf or similar. Placeholder iframe for now. */}
              <iframe 
                src={lecture.notes_url}
                className="w-full h-full rounded-xl border border-gray-200 dark:border-gray-800"
                title="Notes Viewer"
              ></iframe>
            </div>
            <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex justify-end gap-3">
              <a 
                href={lecture.notes_url} 
                download 
                className="px-6 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl text-sm font-bold transition-all"
              >
                Download PDF
              </a>
              <button 
                onClick={() => setShowNotes(false)}
                className="px-6 py-2 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-dark transition-all"
              >
                Close Viewer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default VideoPlayer
