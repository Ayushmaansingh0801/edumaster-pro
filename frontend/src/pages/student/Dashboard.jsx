import React, { useState, useEffect } from 'react'
import { 
  BookOpen, 
  Clock, 
  TrendingUp, 
  PlayCircle, 
  HelpCircle, 
  ChevronRight,
  Zap,
  Star,
  Users
} from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import courseService from '../../services/courseService'
import api from '../../services/api'

const StudentDashboard = () => {
  const { user } = useSelector((state) => state.auth)
  const navigate = useNavigate()
  const [courses, setCourses] = useState([])
  const [stats, setStats] = useState({
    enrolled: 0,
    completed: 0,
    avgScore: 0,
    streak: user?.streak || 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [courseRes, userRes] = await Promise.all([
          api.get('/courses/my-courses'),
          api.get(`/users/${user.id}`)
        ])
        setCourses(courseRes.data.slice(0, 3))
        // Calculate dynamic stats from user data
        const userData = userRes.data
        setStats({
          enrolled: userData.enrolled_courses?.length || 0,
          completed: userData.completed_lectures?.length || 0,
          avgScore: userData.test_scores?.length > 0 
            ? (userData.test_scores.reduce((a, b) => a + b.score, 0) / userData.test_scores.length).toFixed(1)
            : 0,
          streak: userData.streak || 0
        })
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [user.id])

  const statCards = [
    { name: 'Enrolled Courses', value: stats.enrolled, icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { name: 'Lectures Watched', value: stats.completed, icon: PlayCircle, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
    { name: 'Average Score', value: `${stats.avgScore}%`, icon: TrendingUp, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
    { name: 'Learning Streak', value: `${stats.streak} Days`, icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
  ]

  return (
    <div className="space-y-10">
      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-3xl bg-primary-500 p-10 text-white shadow-premium">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl font-extrabold mb-4">Master Your Future, {user?.name.split(' ')[0]}! 🚀</h1>
          <p className="text-primary-100 text-lg mb-8">
            You've completed 75% of your weekly goals. Keep the momentum going and unlock the "Physics Pro" badge today!
          </p>
          <button className="bg-white text-primary-600 font-bold py-3 px-8 rounded-xl shadow-lg hover:bg-primary-50 transition-all transform hover:scale-105 active:scale-95">
            Continue Learning
          </button>
        </div>
        {/* Abstract background elements */}
        <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-primary-400/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-20%] left-[40%] w-64 h-64 bg-primary-600/40 rounded-full blur-3xl"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <div key={stat.name} className="card group hover:border-primary-500/30 transition-all cursor-default">
            <div className="flex items-center space-x-4">
              <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                <stat.icon size={28} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.name}</p>
                <p className="text-2xl font-bold dark:text-white">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Recent Courses */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold dark:text-white flex items-center space-x-2">
              <Star className="text-yellow-500 fill-yellow-500" size={24} />
              <span>Continue Learning</span>
            </h2>
            <button className="text-primary-500 font-bold text-sm hover:underline">View All</button>
          </div>

          <div className="space-y-4">
            {loading ? (
              [1, 2].map(i => <div key={i} className="h-32 bg-gray-100 dark:bg-dark-800 animate-pulse rounded-3xl"></div>)
            ) : (
              courses.map((course) => (
                <div 
                  key={course._id} 
                  onClick={() => navigate(`/student/course/${course._id}`)}
                  className="card group flex flex-col sm:flex-row items-center p-4 hover:shadow-premium cursor-pointer"
                >
                  <div className="w-full sm:w-48 h-32 bg-gray-100 dark:bg-dark-800 rounded-2xl overflow-hidden mb-4 sm:mb-0 sm:mr-6 flex-shrink-0 relative">
                    <img 
                      src={course.thumbnail || 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=60'} 
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                  </div>
                  <div className="flex-1 min-w-0 py-2">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-[10px] font-bold uppercase rounded-md">
                        {course.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold dark:text-white mb-2 truncate group-hover:text-primary-500 transition-colors">
                      {course.title}
                    </h3>
                    <div className="w-full bg-gray-100 dark:bg-dark-800 h-2 rounded-full overflow-hidden mb-2">
                      <div className="bg-primary-500 h-full w-[65%]" />
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>65% Completed</span>
                      <span>Next: Module 4 • 15m</span>
                    </div>
                  </div>
                  <div className="ml-6 hidden sm:block">
                    <div className="w-12 h-12 rounded-full border-2 border-gray-100 dark:border-dark-800 flex items-center justify-center group-hover:bg-primary-500 group-hover:border-primary-500 transition-all">
                      <ChevronRight size={24} className="text-gray-400 group-hover:text-white" />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Sidebar - Tests & Doubts */}
        <div className="space-y-8">
          <div className="card space-y-6">
            <h2 className="text-xl font-bold dark:text-white flex items-center space-x-2">
              <Clock className="text-blue-500" size={22} />
              <span>Upcoming Tests</span>
            </h2>
            <div className="space-y-4">
              {[
                { title: 'Units & Measurements Quiz', time: 'Tomorrow, 10:00 AM', icon: '📝' },
                { title: 'JEE Main Mock Test #4', time: 'Mar 25, 02:00 PM', icon: '🏆' },
              ].map((test, i) => (
                <div key={i} className="p-4 bg-gray-50 dark:bg-dark-800 rounded-2xl border border-transparent hover:border-blue-500/20 transition-all cursor-pointer">
                  <div className="flex items-center space-x-4">
                    <div className="text-2xl">{test.icon}</div>
                    <div>
                      <p className="font-bold text-sm dark:text-white">{test.title}</p>
                      <p className="text-xs text-gray-500">{test.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-3 border-2 border-gray-100 dark:border-dark-800 rounded-xl font-bold text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-800 transition-all">
              Go to Test Center
            </button>
          </div>

          <div className="card bg-gradient-to-br from-purple-500 to-indigo-600 text-white border-none shadow-premium">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                <HelpCircle size={24} />
              </div>
              <span className="px-2 py-1 bg-white/20 rounded-lg text-[10px] font-bold uppercase backdrop-blur-md">AI Powered</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Stuck on a problem?</h3>
            <p className="text-white/80 text-sm mb-6 leading-relaxed">
              Our instant AI doubt solver is available 24/7 to help you with physics and math concepts.
            </p>
            <button className="w-full py-3 bg-white text-indigo-600 font-bold rounded-xl shadow-lg hover:bg-indigo-50 transition-all">
              Ask AI Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
