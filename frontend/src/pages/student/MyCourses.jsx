import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { 
  BookOpen, 
  PlayCircle, 
  Clock, 
  BarChart3, 
  ChevronRight,
  Search,
  LayoutGrid,
  List as ListIcon
} from 'lucide-react'
import api from '../../services/api'

const MyCourses = () => {
  const { user } = useSelector((state) => state.auth)
  const navigate = useNavigate()
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [viewType, setViewType] = useState('grid')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const res = await api.get('/courses/my-courses')
        setCourses(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchMyCourses()
  }, [])

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-10 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black dark:text-white mb-2 flex items-center space-x-3">
            <BookOpen className="text-primary-500" size={36} />
            <span>My Learning</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400">Continue where you left off and track your progress.</p>
        </div>
        
        <div className="flex items-center space-x-4 bg-white dark:bg-dark-900 p-2 rounded-2xl shadow-soft border border-gray-100 dark:border-dark-800">
          <button 
            onClick={() => setViewType('grid')}
            className={`p-2 rounded-xl transition-all ${viewType === 'grid' ? 'bg-primary-500 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-800'}`}
          >
            <LayoutGrid size={20} />
          </button>
          <button 
            onClick={() => setViewType('list')}
            className={`p-2 rounded-xl transition-all ${viewType === 'list' ? 'bg-primary-500 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-800'}`}
          >
            <ListIcon size={20} />
          </button>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="relative group max-w-2xl">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-indigo-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
        <div className="relative flex items-center bg-white dark:bg-dark-900 rounded-2xl shadow-soft border border-gray-100 dark:border-dark-800 overflow-hidden">
          <Search className="ml-5 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search your courses..." 
            className="w-full p-5 bg-transparent border-none focus:ring-0 dark:text-white font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Course Grid/List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => <div key={i} className="h-80 bg-gray-100 dark:bg-dark-800 animate-pulse rounded-3xl"></div>)}
        </div>
      ) : (
        <div className={viewType === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-6"}>
          {filteredCourses.map((course) => (
            <div 
              key={course._id} 
              onClick={() => navigate(`/student/course/${course._id}`)}
              className={`card group overflow-hidden hover:shadow-premium cursor-pointer transition-all duration-500 border-none ${viewType === 'list' ? 'flex flex-row h-52 p-0' : 'p-0 flex flex-col'}`}
            >
              {/* Thumbnail */}
              <div className={`${viewType === 'list' ? 'w-80 h-full' : 'w-full h-48'} bg-gray-100 dark:bg-dark-800 relative flex-shrink-0 overflow-hidden`}>
                <img 
                  src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60'} 
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <PlayCircle className="text-white drop-shadow-2xl" size={48} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-[10px] font-black uppercase tracking-widest rounded-lg">
                      {course.category || 'Science'}
                    </span>
                    <div className="flex items-center text-xs font-bold text-gray-400">
                      <BarChart3 size={14} className="mr-1" />
                      <span>75% Done</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-black dark:text-white mb-2 line-clamp-1 group-hover:text-primary-500 transition-colors">
                    {course.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="w-full bg-gray-100 dark:bg-dark-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-primary-500 h-full w-[75%] shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-1000" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-500 text-xs font-bold">
                      <Clock size={14} className="mr-1.5" />
                      <span>Next: Module 4</span>
                    </div>
                    <button className="p-2 bg-primary-500 text-white rounded-xl shadow-premium transform group-hover:translate-x-1 transition-all">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {!loading && filteredCourses.length === 0 && (
            <div className="col-span-full py-32 text-center card bg-gray-50/50 dark:bg-dark-900/50 border-dashed border-2">
              <div className="w-20 h-20 bg-gray-100 dark:bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="text-gray-400" size={32} />
              </div>
              <h3 className="text-xl font-bold dark:text-white mb-2">No Courses Found</h3>
              <p className="text-gray-500 mb-8">You haven't enrolled in any courses matching your search.</p>
              <button 
                onClick={() => navigate('/student/courses')}
                className="px-8 py-4 bg-primary-500 text-white font-black rounded-2xl shadow-premium hover:bg-primary-600 transition-all"
              >
                Browse All Courses
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default MyCourses
