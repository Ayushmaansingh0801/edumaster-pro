import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { API_BASE_URL } from '../../services/api'
import { 
  TrophyIcon, 
  FireIcon, 
  StarIcon, 
  BoltIcon,
  ChevronUpIcon,
  GiftIcon,
  AcademicCapIcon,
  SparklesIcon
} from '@heroicons/react/24/solid'
import { 
  TrophyIcon as TrophyOutline,
  FireIcon as FireOutline,
  StarIcon as StarOutline
} from '@heroicons/react/24/outline'

const Leaderboard = () => {
  const { user, token } = useSelector((state) => state.auth)
  const [leaderboard, setLeaderboard] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('global') // 'global' or 'weekly'

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/tests/leaderboard`)
        setLeaderboard(res.data)
      } catch (error) {
        console.error("Error fetching leaderboard:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchLeaderboard()
  }, [])

  const rewards = [
    { id: 1, title: 'Premium Access', pts: 5000, icon: SparklesIcon, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { id: 2, title: 'Exclusive Badge', pts: 2000, icon: StarIcon, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    { id: 3, title: 'Doubt Coins (100)', pts: 1000, icon: BoltIcon, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-yellow-500/10 text-yellow-600 text-xs font-black uppercase tracking-widest border border-yellow-500/20 mb-6">
          <TrophyIcon className="w-4 h-4 mr-2" /> Hall of Fame
        </div>
        <h1 className="text-5xl font-black text-gray-900 dark:text-white mb-4">Global Rankings</h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Compete with thousands of students worldwide and earn exclusive rewards.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Leaderboard Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
            {/* Top 3 Winners */}
            <div className="bg-gradient-to-br from-primary to-indigo-700 p-10 flex items-end justify-center gap-6 text-white relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
              
              {/* 2nd Place */}
              {leaderboard[1] && (
                <div className="flex flex-col items-center gap-3">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border-4 border-gray-300 overflow-hidden bg-gray-200">
                      <div className="w-full h-full flex items-center justify-center text-gray-500 font-bold text-xl">{leaderboard[1].student_name[0]}</div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-gray-300 text-gray-800 w-8 h-8 rounded-full flex items-center justify-center font-bold border-4 border-primary">2</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-sm truncate w-20">{leaderboard[1].student_name}</div>
                    <div className="text-xs text-white/70">{leaderboard[1].score} pts</div>
                  </div>
                </div>
              )}

              {/* 1st Place */}
              {leaderboard[0] && (
                <div className="flex flex-col items-center gap-4 -mt-8">
                  <TrophyIcon className="w-10 h-10 text-yellow-400 animate-bounce" />
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full border-4 border-yellow-400 overflow-hidden bg-gray-200 shadow-2xl">
                      <div className="w-full h-full flex items-center justify-center text-gray-500 font-bold text-3xl">{leaderboard[0].student_name[0]}</div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-gray-900 w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 border-primary text-lg">1</div>
                  </div>
                  <div className="text-center">
                    <div className="font-black text-lg">{leaderboard[0].student_name}</div>
                    <div className="text-sm text-yellow-400 font-bold">{leaderboard[0].score} pts</div>
                  </div>
                </div>
              )}

              {/* 3rd Place */}
              {leaderboard[2] && (
                <div className="flex flex-col items-center gap-3">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border-4 border-orange-400 overflow-hidden bg-gray-200">
                      <div className="w-full h-full flex items-center justify-center text-gray-500 font-bold text-xl">{leaderboard[2].student_name[0]}</div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-orange-400 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold border-4 border-primary">3</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-sm truncate w-20">{leaderboard[2].student_name}</div>
                    <div className="text-xs text-white/70">{leaderboard[2].score} pts</div>
                  </div>
                </div>
              )}
            </div>

            {/* Rest of the List */}
            <div className="p-4 space-y-2">
              {leaderboard.slice(3).map((entry, idx) => (
                <div key={idx} className={`flex items-center justify-between p-4 rounded-2xl transition-all ${
                  entry.student_id === user?.id ? 'bg-primary/5 border border-primary/20 ring-1 ring-primary/10' : 'hover:bg-gray-50 dark:hover:bg-gray-900/50'
                }`}>
                  <div className="flex items-center gap-4">
                    <span className="w-8 text-center font-bold text-gray-400">{idx + 4}</span>
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center font-bold text-gray-500">
                      {entry.student_name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white flex items-center">
                        {entry.student_name}
                        {entry.streak > 5 && <FireIcon className="w-4 h-4 ml-2 text-orange-500" />}
                      </h4>
                      <p className="text-xs text-gray-500">Global Rank #{idx + 4}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-primary">{entry.score}</div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Points</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: Rewards & Challenges */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-8 flex items-center">
              <GiftIcon className="w-6 h-6 mr-3 text-primary" /> Redeem Rewards
            </h3>
            <div className="space-y-6">
              {rewards.map((reward) => (
                <div key={reward.id} className="group p-5 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-primary/30 transition-all cursor-pointer bg-gray-50/50 dark:bg-gray-900/30">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${reward.bg} ${reward.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                      <reward.icon className="w-7 h-7" />
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Required</div>
                      <div className="font-black text-primary">{reward.pts} PTS</div>
                    </div>
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-1">{reward.title}</h4>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 h-1.5 rounded-full overflow-hidden mt-4">
                    <div className="bg-primary h-full w-[35%]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl p-8 text-white shadow-xl shadow-orange-500/20">
            <FireIcon className="w-12 h-12 mb-4" />
            <h3 className="text-xl font-bold mb-2">Weekly Challenge!</h3>
            <p className="text-white/80 text-sm mb-6 leading-relaxed">
              Complete 3 mock tests this week to earn the <strong>"Physics Ninja"</strong> badge and 500 bonus points.
            </p>
            <div className="flex items-center justify-between mb-6">
              <div className="text-xs font-bold uppercase tracking-widest text-white/60">Progress</div>
              <div className="text-xs font-bold uppercase tracking-widest">1 / 3 Tests</div>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden mb-8">
              <div className="bg-white h-full w-[33%]" />
            </div>
            <button className="w-full py-4 bg-white text-orange-600 font-black rounded-2xl hover:bg-gray-50 transition-all shadow-lg">
              View Challenges
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Leaderboard
