import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Search, 
  Filter, 
  BookOpen, 
  Star, 
  Clock, 
  Users, 
  LayoutGrid, 
  List,
  ChevronDown,
  ArrowRight,
  ShieldCheck
} from 'lucide-react'
import courseService from '../../services/courseService'

const Courses = () => {
  const navigate = useNavigate()
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [viewType, setViewType] = useState('grid') // grid or list

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await courseService.getCourses()
        setCourses(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchCourses()
  }, [])

  const filteredCourses = courses.filter(course => 
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-10">
      {/* Search & Hero Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex-1 max-w-2xl">
          <h1 className="text-3xl font-extrabold dark:text-white mb-4">Explore Knowledge 📚</h1>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" size={20} />
            <input
              type="text"
              placeholder="What do you want to learn today? (e.g. Physics, Math, Chemistry)"
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-dark-900 border border-gray-100 dark:border-dark-800 rounded-2xl shadow-soft focus:ring-2 focus:ring-primary-500 outline-none transition-all dark:text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex bg-white dark:bg-dark-900 border border-gray-100 dark:border-dark-800 p-1.5 rounded-xl shadow-soft">
            <button 
              onClick={() => setViewType('grid')}
              className={`p-2 rounded-lg transition-all ${viewType === 'grid' ? 'bg-primary-500 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-800'}`}
            >
              <LayoutGrid size={20} />
            </button>
            <button 
              onClick={() => setViewType('list')}
              className={`p-2 rounded-lg transition-all ${viewType === 'list' ? 'bg-primary-500 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-800'}`}
            >
              <List size={20} />
            </button>
          </div>
          <button className="flex items-center space-x-2 px-6 py-3 bg-white dark:bg-dark-900 border border-gray-100 dark:border-dark-800 rounded-xl shadow-soft text-gray-600 dark:text-gray-400 font-bold hover:bg-gray-50 transition-all">
            <Filter size={20} />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center space-x-4 overflow-x-auto pb-2 custom-scrollbar">
        {['All Courses', 'Physics', 'Chemistry', 'Mathematics', 'Biology', 'JEE Prep', 'NEET Prep'].map((cat, i) => (
          <button 
            key={cat}
            className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
              i === 0 ? 'bg-primary-500 text-white shadow-premium' : 'bg-white dark:bg-dark-900 text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-dark-800 hover:border-primary-500/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-[400px] bg-white dark:bg-dark-900 animate-pulse rounded-3xl border border-gray-100 dark:border-dark-800"></div>
          ))}
        </div>
      ) : (
        <div className={viewType === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-6"}>
          {filteredCourses.map((course) => (
            <div 
              key={course._id} 
              onClick={() => navigate(`/student/course/${course._id}`)}
              className={`card group p-0 overflow-hidden hover:shadow-premium cursor-pointer transition-all duration-500 ${viewType === 'list' ? 'flex flex-row h-52' : ''}`}
            >
              {/* Thumbnail */}
              <div className={`${viewType === 'list' ? 'w-72' : 'h-52'} bg-gray-100 dark:bg-dark-800 relative overflow-hidden flex-shrink-0`}>
                <img 
                  src={course.thumbnail || 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=60'} 
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <button className="w-full py-2.5 bg-white text-primary-600 font-bold rounded-xl shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    View Details
                  </button>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 dark:bg-dark-900/90 backdrop-blur-md rounded-lg text-[10px] font-extrabold text-primary-600 shadow-sm uppercase tracking-wider">
                    {course.category}
                  </span>
                </div>
                {course.price === 0 && (
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-green-500 text-white rounded-lg text-[10px] font-extrabold shadow-sm uppercase tracking-wider">
                      Free
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center text-xs text-gray-500 font-medium">
                    <Users size={14} className="mr-1" />
                    <span>{course.enrollment_count} Enrolled</span>
                  </div>
                  <div className="flex items-center text-xs text-yellow-500 font-bold">
                    <Star size={14} className="mr-1 fill-yellow-500" />
                    <span>{course.rating || '4.8'}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold dark:text-white mb-2 line-clamp-1 group-hover:text-primary-500 transition-colors">
                  {course.title}
                </h3>
                
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-6 leading-relaxed flex-1">
                  {course.description}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-dark-800">
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Price</p>
                    <p className="text-xl font-extrabold dark:text-white">
                      {course.price > 0 ? `₹${course.price}` : 'FREE'}
                    </p>
                  </div>
                  <button className="flex items-center space-x-2 text-primary-500 font-bold group/btn">
                    <span>Enroll Now</span>
                    <ArrowRight size={18} className="transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {filteredCourses.length === 0 && (
            <div className="col-span-full py-32 text-center card border-dashed border-2 bg-gray-50/50 dark:bg-dark-900/50">
              <div className="w-20 h-20 bg-gray-100 dark:bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search size={32} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-bold dark:text-white mb-2">No courses found</h3>
              <p className="text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
            </div>
          )}
        </div>
      )}

      {/* Trust Banner */}
      <div className="card bg-primary-50 dark:bg-primary-900/10 border-primary-100 dark:border-primary-900/20 flex flex-col md:flex-row items-center justify-between p-8 gap-6">
        <div className="flex items-center space-x-4">
          <div className="p-4 bg-primary-500 rounded-2xl text-white shadow-premium">
            <ShieldCheck size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold dark:text-white">Premium Quality Content</h3>
            <p className="text-gray-500 dark:text-gray-400">All our courses are verified by industry experts and top teachers.</p>
          </div>
        </div>
        <button className="btn-primary whitespace-nowrap">
          Become a Teacher
        </button>
      </div>
    </div>
  )
}

export default Courses
