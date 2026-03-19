import React, { useState, useEffect } from 'react'
import { 
  FileText, 
  Trophy, 
  Clock, 
  CheckCircle, 
  ChevronRight,
  Target,
  Zap,
  Award,
  BarChart3,
  Calendar
} from 'lucide-react'
import api from '../../services/api'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Tests = () => {
  const { user } = useSelector((state) => state.auth)
  const navigate = useNavigate()
  const [tests, setTests] = useState([])
  const [leaderboard, setLeaderboard] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [testsRes, lbRes] = await Promise.all([
          api.get('/tests/'),
          api.get('/tests/leaderboard')
        ])
        setTests(testsRes.data)
        setLeaderboard(lbRes.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold dark:text-white mb-2 flex items-center space-x-3">
            <Target className="text-primary-500" size={32} />
            <span>Test Center</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400">Challenge yourself and track your academic progress.</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-white dark:bg-dark-900 px-4 py-2.5 rounded-2xl shadow-soft border border-gray-100 dark:border-dark-800">
            <Calendar size={18} className="text-primary-500 mr-2" />
            <span className="text-sm font-bold dark:text-gray-300">Exam Schedule</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Test List */}
        <div className="xl:col-span-2 space-y-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="card p-5 bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/20">
              <div className="flex items-center justify-between mb-2">
                <BarChart3 size={20} className="text-blue-500" />
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Performance</span>
              </div>
              <p className="text-2xl font-bold dark:text-white">85.4%</p>
              <p className="text-xs text-gray-500">Average Accuracy</p>
            </div>
            <div className="card p-5 bg-purple-50/50 dark:bg-purple-900/10 border-purple-100 dark:border-purple-900/20">
              <div className="flex items-center justify-between mb-2">
                <Zap size={20} className="text-purple-500" />
                <span className="text-[10px] font-bold text-purple-500 uppercase tracking-widest">Activity</span>
              </div>
              <p className="text-2xl font-bold dark:text-white">12</p>
              <p className="text-xs text-gray-500">Tests Completed</p>
            </div>
            <div className="card p-5 bg-orange-50/50 dark:bg-orange-900/10 border-orange-100 dark:border-orange-900/20">
              <div className="flex items-center justify-between mb-2">
                <Award size={20} className="text-orange-500" />
                <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Global Rank</span>
              </div>
              <p className="text-2xl font-bold dark:text-white">#42</p>
              <p className="text-xs text-gray-500">In Physics Mastery</p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold dark:text-white flex items-center space-x-2">
              <Clock className="text-primary-500" size={24} />
              <span>Available Tests</span>
            </h2>

            {loading ? (
              [1, 2, 3].map(i => <div key={i} className="h-32 bg-gray-100 dark:bg-dark-800 animate-pulse rounded-3xl"></div>)
            ) : (
              <div className="space-y-4">
                {tests.map((test) => (
                  <div 
                    key={test._id} 
                    className="card group flex items-center p-6 hover:shadow-premium cursor-pointer transition-all border-l-4 border-l-transparent hover:border-l-primary-500"
                    onClick={() => navigate(`/student/test/${test._id}`)}
                  >
                    <div className="w-16 h-16 bg-primary-50 dark:bg-primary-900/20 text-primary-500 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform">
                      <FileText size={32} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="px-2 py-0.5 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-[10px] font-bold uppercase rounded-md">
                          Course Exam
                        </span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-400 font-medium">{test.duration} Minutes</span>
                      </div>
                      <h3 className="text-xl font-bold dark:text-white truncate group-hover:text-primary-500 transition-colors">
                        {test.title}
                      </h3>
                    </div>
                    <div className="ml-6 flex items-center space-x-8">
                      <div className="hidden sm:block text-right">
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Questions</p>
                        <p className="text-sm font-bold dark:text-white">{test.questions?.length || 0}</p>
                      </div>
                      <button className="p-3 bg-primary-500 text-white rounded-xl shadow-premium hover:bg-primary-600 transition-all transform active:scale-95">
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </div>
                ))}
                {tests.length === 0 && (
                  <div className="py-20 text-center card border-dashed border-2 bg-gray-50/50 dark:bg-dark-900/50">
                    <p className="text-gray-500">No tests are available at the moment. Check back later!</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Leaderboard Sidebar */}
        <div className="space-y-6">
          <div className="card p-0 overflow-hidden shadow-premium border-none bg-gradient-to-b from-white to-gray-50 dark:from-dark-900 dark:to-dark-950">
            <div className="p-6 bg-primary-500 text-white">
              <h2 className="text-xl font-bold flex items-center space-x-2">
                <Trophy size={22} />
                <span>Global Rankings</span>
              </h2>
              <p className="text-primary-100 text-xs mt-1">Based on weekly performance scores</p>
            </div>
            
            <div className="p-2">
              {leaderboard.length > 0 ? (
                leaderboard.map((entry, i) => (
                  <div 
                    key={i} 
                    className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                      entry.student_id === user?.id ? 'bg-primary-50 dark:bg-primary-900/20 ring-1 ring-primary-500/30' : 'hover:bg-gray-100 dark:hover:bg-dark-800'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold ${
                        i === 0 ? 'bg-yellow-400 text-white shadow-lg' :
                        i === 1 ? 'bg-gray-300 text-white shadow-lg' :
                        i === 2 ? 'bg-orange-400 text-white shadow-lg' :
                        'bg-gray-100 dark:bg-dark-800 text-gray-500'
                      }`}>
                        {i + 1}
                      </div>
                      <div>
                        <p className="text-sm font-bold dark:text-white flex items-center">
                          {entry.student_name}
                          {entry.streak > 5 && <Zap size={12} className="ml-1 text-yellow-500 fill-yellow-500" />}
                        </p>
                        <p className="text-[10px] text-gray-500 font-medium">Rank {entry.rank}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-extrabold text-primary-600 dark:text-primary-400">{entry.score}</p>
                      <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">pts</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-gray-500 text-sm">
                  No rankings available yet.
                </div>
              )}
            </div>
            <div className="p-4 bg-gray-50 dark:bg-dark-900/50 text-center">
              <button className="text-xs font-bold text-primary-500 hover:underline">View Full Leaderboard</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tests
