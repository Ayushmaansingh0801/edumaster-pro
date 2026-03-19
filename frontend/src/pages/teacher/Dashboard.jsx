import React, { useState, useEffect } from 'react'
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  PlusCircle, 
  DollarSign, 
  MoreVertical,
  ArrowUpRight,
  MessageCircle,
  Calendar,
  Layers
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import courseService from '../../services/courseService'
import api from '../../services/api'

const TeacherDashboard = () => {
  const { user } = useSelector((state) => state.auth)
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalStudents: 1248,
    activeCourses: 0,
    monthlyRevenue: 45200,
    doubtCount: 12
  })

  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        const data = await courseService.getCourses()
        const teacherCourses = data.filter(c => c.teacher_id === user.id)
        setCourses(teacherCourses)
        setStats(prev => ({
          ...prev,
          activeCourses: teacherCourses.length
        }))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchTeacherData()
  }, [user.id])

  const teacherStats = [
    { name: 'Total Students', value: stats.totalStudents, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', trend: '+12.5%' },
    { name: 'Active Courses', value: stats.activeCourses, icon: BookOpen, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20', trend: '+2' },
    { name: 'Monthly Revenue', value: `₹${stats.monthlyRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20', trend: '+18%' },
    { name: 'Pending Doubts', value: stats.doubtCount, icon: MessageCircle, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20', trend: 'Critical' },
  ]

  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold dark:text-white mb-2">Teacher Command Center</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage your curriculum, interact with students, and track your growth.</p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-3 bg-white dark:bg-dark-900 border border-gray-100 dark:border-dark-800 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-50 transition-all">
            <Calendar size={20} />
          </button>
          <Link 
            to="/teacher/create-course"
            className="btn-primary flex items-center space-x-2"
          >
            <PlusCircle size={20} />
            <span>Create New Course</span>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {teacherStats.map((stat) => (
          <div key={stat.name} className="card group">
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-xl group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-lg ${stat.trend.includes('+') ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{stat.name}</p>
            <p className="text-2xl font-bold dark:text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Course Management */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold dark:text-white flex items-center space-x-2">
              <Layers className="text-primary-500" size={24} />
              <span>Your Courses</span>
            </h2>
            <Link to="/teacher/courses" className="text-primary-500 font-bold text-sm hover:underline">Manage All</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loading ? (
              [1, 2].map(i => <div key={i} className="h-64 bg-gray-100 dark:bg-dark-800 animate-pulse rounded-3xl"></div>)
            ) : (
              courses.map((course) => (
                <div key={course._id} className="card group p-0 overflow-hidden hover:shadow-premium">
                  <div className="h-40 bg-gray-100 dark:bg-dark-800 relative">
                    <img 
                      src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60'} 
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 dark:bg-dark-900/90 backdrop-blur-md rounded-lg text-xs font-bold text-primary-600 shadow-sm">
                      {course.is_published ? 'Published' : 'Draft'}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold dark:text-white mb-2 line-clamp-1">{course.title}</h3>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-gray-500 text-xs font-medium">
                        <Users size={14} className="mr-1" />
                        <span>{course.enrollment_count} Students</span>
                      </div>
                      <div className="flex items-center text-gray-500 text-xs font-medium">
                        <Star size={14} className="mr-1 text-yellow-500 fill-yellow-500" />
                        <span>{course.rating || '4.5'}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button className="flex-1 py-2.5 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-bold rounded-xl text-sm hover:bg-primary-100 transition-all">
                        Edit Course
                      </button>
                      <button className="p-2.5 border border-gray-100 dark:border-dark-800 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-800 transition-all">
                        <MoreVertical size={18} className="text-gray-400" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
            {!loading && courses.length === 0 && (
              <div className="col-span-full py-20 text-center card border-dashed border-2">
                <p className="text-gray-500 mb-4">You haven't created any courses yet.</p>
                <Link to="/teacher/create-course" className="text-primary-500 font-bold hover:underline">Start creating now</Link>
              </div>
            )}
          </div>
        </div>

        {/* Recent Student Doubts */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold dark:text-white flex items-center space-x-2">
              <MessageCircle className="text-orange-500" size={24} />
              <span>Recent Doubts</span>
            </h2>
          </div>
          
          <div className="space-y-4">
            {[
              { id: 1, user: 'Rahul Sharma', question: 'How to calculate torque in a non-inertial frame?', time: '5m ago', course: 'Adv. Mechanics' },
              { id: 2, user: 'Sneha Gupta', question: 'Doubt in problem 4.2 of assignment.', time: '15m ago', course: 'Electrostatics' },
              { id: 3, user: 'Amit Patel', question: 'When is the next live session?', time: '1h ago', course: 'Adv. Mechanics' },
            ].map((doubt) => (
              <div key={doubt.id} className="card p-5 group hover:border-orange-500/20 transition-all cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 text-orange-600 rounded-full flex items-center justify-center font-bold">
                      {doubt.user[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold dark:text-white">{doubt.user}</p>
                      <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">{doubt.course}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-medium text-gray-400">{doubt.time}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed mb-4">
                  {doubt.question}
                </p>
                <button className="w-full py-2 bg-gray-50 dark:bg-dark-800 text-primary-600 dark:text-primary-400 text-xs font-bold rounded-lg group-hover:bg-primary-500 group-hover:text-white transition-all">
                  Reply Now
                </button>
              </div>
            ))}
          </div>
          <button className="w-full py-3 border-2 border-gray-100 dark:border-dark-800 rounded-xl font-bold text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-800 transition-all">
            View All Doubts
          </button>
        </div>
      </div>
    </div>
  )
}

export default TeacherDashboard
