import React, { useState } from 'react'
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/authSlice'
import { useTheme } from '../store/ThemeContext'
import { 
  LayoutDashboard, 
  BookOpen, 
  HelpCircle, 
  FileText, 
  Users, 
  LogOut, 
  Bell,
  Menu,
  X,
  Sun,
  Moon,
  Search,
  User as UserIcon,
  CheckCircle,
  TrendingUp,
  Award
} from 'lucide-react'
import { VideoCameraIcon } from '@heroicons/react/24/outline'

const DashboardLayout = () => {
  const { user } = useSelector((state) => state.auth)
  const { isDarkMode, toggleTheme } = useTheme()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/auth/login')
  }

  const menuItems = {
    student: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/student/dashboard' },
      { name: 'Browse Courses', icon: Search, path: '/student/courses' },
      { name: 'My Learning', icon: BookOpen, path: '/student/my-courses' },
      { name: 'Live Classes', icon: VideoCameraIcon, path: '/student/live' },
      { name: 'AI Roadmap', icon: Award, path: '/student/roadmap' },
      { name: 'Mock Interview', icon: TrendingUp, path: '/student/interview' },
      { name: 'AI Doubt Solver', icon: HelpCircle, path: '/student/doubts' },
      { name: 'Tests & Quizzes', icon: FileText, path: '/student/tests' },
      { name: 'Leaderboard', icon: TrendingUp, path: '/student/leaderboard' },
      { name: 'My Profile', icon: UserIcon, path: '/student/profile' },
    ],
    teacher: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/teacher/dashboard' },
      { name: 'Create Course', icon: BookOpen, path: '/teacher/create-course' },
      { name: 'Create Test', icon: FileText, path: '/teacher/create-test' },
      { name: 'Student Doubts', icon: HelpCircle, path: '/teacher/doubts' },
      { name: 'Analytics', icon: TrendingUp, path: '/teacher/analytics' },
      { name: 'My Profile', icon: UserIcon, path: '/teacher/profile' },
    ],
    admin: [
      { name: 'Overview', icon: LayoutDashboard, path: '/admin/dashboard' },
      { name: 'User Management', icon: Users, path: '/admin/users' },
      { name: 'Course Approvals', icon: CheckCircle, path: '/admin/approvals' },
      { name: 'Revenue Tracking', icon: TrendingUp, path: '/admin/revenue' },
      { name: 'My Profile', icon: UserIcon, path: '/admin/profile' },
    ],
  }

  const currentMenuItems = menuItems[user?.role] || []

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''} bg-gray-50 dark:bg-dark-950 transition-colors duration-200`}>
      {/* Sidebar */}
      <aside 
        className={`fixed top-0 left-0 h-full bg-white dark:bg-dark-900 border-r border-gray-100 dark:border-dark-800 transition-all duration-300 z-50 ${
          sidebarOpen ? 'w-72' : 'w-0 -translate-x-full'
        }`}
      >
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center space-x-3 mb-10 px-2">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center text-white shadow-premium">
              <Award size={24} />
            </div>
            <span className="text-xl font-bold dark:text-white">EduMaster Pro</span>
          </div>

          <nav className="flex-1 space-y-2 overflow-y-auto custom-scrollbar">
            {currentMenuItems.map((item) => {
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                >
                  <item.icon size={20} />
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          <div className="pt-6 border-t border-gray-100 dark:border-dark-800">
            <button
              onClick={handleLogout}
              className="w-full nav-link text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'pl-72' : 'pl-0'}`}>
        {/* Navbar */}
        <header className="h-20 bg-white/80 dark:bg-dark-900/80 backdrop-blur-md border-b border-gray-100 dark:border-dark-800 sticky top-0 z-40 px-8 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2.5 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl transition-all"
            >
              {sidebarOpen ? <X size={20} className="dark:text-gray-400" /> : <Menu size={20} className="dark:text-gray-400" />}
            </button>
            <div className="hidden md:flex items-center bg-gray-100 dark:bg-dark-800 px-4 py-2 rounded-xl w-80">
              <Search size={18} className="text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="bg-transparent border-none outline-none text-sm w-full dark:text-gray-300"
              />
            </div>
          </div>

          <div className="flex items-center space-x-5">
            <button 
              onClick={toggleTheme}
              className="p-2.5 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl transition-all text-gray-600 dark:text-gray-400"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            <button className="p-2.5 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl transition-all relative text-gray-600 dark:text-gray-400">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-dark-900"></span>
            </button>

            <div className="h-10 w-px bg-gray-200 dark:bg-dark-800 mx-2"></div>

            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold dark:text-white group-hover:text-primary-500 transition-colors">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
              <div className="w-11 h-11 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-xl flex items-center justify-center font-bold shadow-sm group-hover:shadow-premium transition-all">
                {user?.name?.[0].toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="p-8 max-w-[1600px] mx-auto animate-in fade-in duration-500">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
