import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { 
  UserCircleIcon, 
  EnvelopeIcon, 
  ShieldCheckIcon, 
  AcademicCapIcon, 
  TrophyIcon,
  CalendarIcon,
  PencilSquareIcon,
  CheckCircleIcon,
  StarIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'

const Profile = () => {
  const { user } = useSelector((state) => state.auth)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || 'Learning never stops! 🚀',
  })

  // Mock achievements for demo
  const achievements = [
    { id: 1, title: 'Early Bird', icon: CalendarIcon, color: 'text-blue-500', bg: 'bg-blue-500/10', description: 'Joined the platform in its early days.' },
    { id: 2, title: 'Quick Learner', icon: AcademicCapIcon, color: 'text-green-500', bg: 'bg-green-500/10', description: 'Completed 5+ lectures in a single day.' },
    { id: 3, title: 'Top Scorer', icon: TrophyIcon, color: 'text-yellow-500', bg: 'bg-yellow-500/10', description: 'Scored 100% in a mock test.' },
    { id: 4, title: 'Consistency King', icon: StarIcon, color: 'text-purple-500', bg: 'bg-purple-500/10', description: 'Logged in for 7 consecutive days.' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsEditing(false)
    // Update logic would go here
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Profile Header */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700 mb-12 relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/5 rounded-full -ml-24 -mb-24 blur-3xl"></div>

        <div className="relative flex flex-col md:flex-row items-center gap-10">
          <div className="relative">
            <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-primary to-indigo-600 flex items-center justify-center text-white shadow-2xl">
              <span className="text-6xl font-black uppercase tracking-tighter">{user?.name?.charAt(0) || 'U'}</span>
            </div>
            <div className="absolute bottom-2 right-2 p-3 bg-white dark:bg-gray-900 rounded-full shadow-lg border-2 border-primary/20">
              <ShieldCheckIcon className="w-6 h-6 text-primary" />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
              <h1 className="text-4xl font-black text-gray-900 dark:text-white">{user?.name || 'User'}</h1>
              <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest border border-primary/20">
                {user?.role || 'Student'}
              </span>
            </div>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-6 max-w-xl leading-relaxed">
              {formData.bio}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-gray-500 dark:text-gray-400 font-medium">
              <span className="flex items-center"><EnvelopeIcon className="w-5 h-5 mr-2" /> {user?.email}</span>
              <span className="flex items-center"><CalendarIcon className="w-5 h-5 mr-2" /> Joined March 2024</span>
            </div>
          </div>

          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="px-6 py-3 bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-2xl font-bold transition-all flex items-center shadow-sm"
          >
            <PencilSquareIcon className="w-5 h-5 mr-2" /> Edit Profile
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Stats Section */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-8 flex items-center">
              <ChartBarIcon className="w-6 h-6 mr-3 text-primary" /> Learning Stats
            </h3>
            
            <div className="space-y-6">
              <div className="flex justify-between items-center p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                <span className="text-gray-500 font-medium">Courses Enrolled</span>
                <span className="text-2xl font-black text-primary">{user?.enrolled_courses?.length || 0}</span>
              </div>
              <div className="flex justify-between items-center p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                <span className="text-gray-500 font-medium">Tests Attempted</span>
                <span className="text-2xl font-black text-green-500">12</span>
              </div>
              <div className="flex justify-between items-center p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                <span className="text-gray-500 font-medium">Doubt Solved</span>
                <span className="text-2xl font-black text-indigo-500">45</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-primary/20">
            <h4 className="text-xl font-bold mb-4">Go Pro ✨</h4>
            <p className="text-white/80 text-sm mb-6 leading-relaxed">Unlock advanced analytics, certificate verification, and personalized roadmap creation.</p>
            <button className="w-full py-4 bg-white text-primary font-black rounded-2xl hover:bg-gray-50 transition-all">
              Upgrade Now
            </button>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-8 flex items-center">
              <TrophyIcon className="w-6 h-6 mr-3 text-primary" /> Achievements & Badges
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((item) => (
                <div key={item.id} className="group p-6 rounded-3xl border border-gray-100 dark:border-gray-700 hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/5 bg-gray-50/50 dark:bg-gray-900/30">
                  <div className="flex items-start gap-5">
                    <div className={`w-14 h-14 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 duration-300`}>
                      <item.icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-8 flex items-center">
              <CheckCircleIcon className="w-6 h-6 mr-3 text-primary" /> Recently Completed
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center p-4 rounded-2xl border border-gray-100 dark:border-gray-800">
                  <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-900 flex items-center justify-center mr-4">
                    <AcademicCapIcon className="w-6 h-6 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-sm">Introduction to Quantum Physics - Module {i}</h4>
                    <p className="text-xs text-gray-500">Completed on March {10+i}, 2024</p>
                  </div>
                  <CheckCircleIcon className="w-6 h-6 text-green-500" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
