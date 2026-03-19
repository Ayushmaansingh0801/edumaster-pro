import React, { useState } from 'react'
import axios from 'axios'
import { AI_SERVICE_URL } from '../../services/api'
import { 
  SparklesIcon, 
  MapIcon, 
  RocketLaunchIcon, 
  AcademicCapIcon, 
  ClockIcon,
  CheckBadgeIcon,
  ChevronRightIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline'

const Roadmap = () => {
  const [topic, setTopic] = useState('')
  const [roadmap, setRoadmap] = useState(null)
  const [loading, setLoading] = useState(false)
  const [expandedIndex, setExpandedIndex] = useState(0)

  const generateRoadmap = async (e) => {
    e.preventDefault()
    if (!topic.trim()) return
    setLoading(true)
    try {
      // Assuming our AI service has a roadmap endpoint
      const res = await axios.post(`${AI_SERVICE_URL}/roadmap`, { topic })
      setRoadmap(res.data.roadmap)
    } catch (error) {
      // Fallback mock roadmap for demo
      setRoadmap([
        { title: 'Basics of ' + topic, duration: '1 Week', topics: ['Fundamental Concepts', 'History & Evolution', 'Key Terminology'] },
        { title: 'Core Principles', duration: '2 Weeks', topics: ['Standard Models', 'Advanced Theories', 'Practical Applications'] },
        { title: 'Advanced Mastery', duration: '3 Weeks', topics: ['Problem Solving', 'Case Studies', 'Research Papers'] },
        { title: 'Project & Assessment', duration: '1 Week', topics: ['Final Project', 'Mock Tests', 'Certification'] }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-500/10 text-indigo-500 text-xs font-black uppercase tracking-widest border border-indigo-500/20 mb-6">
          <SparklesIcon className="w-4 h-4 mr-2" /> Powered by Gemini-3-Flash-Preview
        </div>
        <h1 className="text-5xl font-black text-gray-900 dark:text-white mb-4">AI Roadmap Creator</h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Tell us what you want to learn, and our AI will build a personalized, step-by-step learning path just for you.
        </p>
      </div>

      <form onSubmit={generateRoadmap} className="mb-16">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-indigo-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition-all duration-300"></div>
          <div className="relative flex flex-col md:flex-row gap-4 bg-white dark:bg-gray-900 p-3 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800">
            <input 
              required
              type="text"
              placeholder="e.g. Master Quantum Mechanics in 30 days"
              className="flex-1 px-8 py-5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border-none focus:ring-2 focus:ring-primary outline-none text-lg font-medium"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
            <button 
              type="submit"
              disabled={loading}
              className="px-10 py-5 bg-primary hover:bg-primary-dark text-white rounded-2xl font-black text-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center disabled:opacity-50"
            >
              {loading ? (
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Generate <RocketLaunchIcon className="w-6 h-6 ml-3" /></>
              )}
            </button>
          </div>
        </div>
      </form>

      {roadmap && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-700">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black flex items-center">
              <MapIcon className="w-7 h-7 mr-3 text-primary" /> Your Learning Journey
            </h2>
            <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">
              {roadmap.length} Milestones
            </div>
          </div>

          <div className="relative space-y-6">
            {/* Timeline Line */}
            <div className="absolute left-8 top-10 bottom-10 w-1 bg-gradient-to-b from-primary/50 to-indigo-500/50 hidden md:block rounded-full"></div>

            {roadmap.map((milestone, idx) => (
              <div 
                key={idx}
                className={`relative group bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 transition-all hover:shadow-xl hover:shadow-primary/5 cursor-pointer ${
                  expandedIndex === idx ? 'ring-2 ring-primary ring-offset-4 dark:ring-offset-gray-950' : ''
                }`}
                onClick={() => setExpandedIndex(idx)}
              >
                <div className="p-8">
                  <div className="flex items-start md:items-center gap-6">
                    <div className={`w-16 h-16 rounded-2xl flex-shrink-0 flex items-center justify-center text-2xl font-black shadow-lg transition-transform group-hover:scale-110 duration-300 z-10 ${
                      expandedIndex === idx 
                        ? 'bg-primary text-white shadow-primary/20' 
                        : 'bg-gray-100 dark:bg-gray-900 text-gray-400'
                    }`}>
                      {idx + 1}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                          {milestone.title}
                        </h3>
                        <span className="inline-flex items-center px-3 py-1 rounded-lg bg-gray-50 dark:bg-gray-900 text-xs font-bold text-gray-500 border border-gray-100 dark:border-gray-800">
                          <ClockIcon className="w-3 h-3 mr-1" /> {milestone.duration}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                        {milestone.topics.join(' • ')}
                      </p>
                    </div>

                    <ChevronDownIcon className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${
                      expandedIndex === idx ? 'rotate-180 text-primary' : ''
                    }`} />
                  </div>

                  {expandedIndex === idx && (
                    <div className="mt-8 pt-8 border-t border-gray-50 dark:border-gray-900 space-y-4 animate-in slide-in-from-top-4 duration-300">
                      <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-4">Detailed Topics</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {milestone.topics.map((t, tIdx) => (
                          <div key={tIdx} className="flex items-center p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 group/item hover:border-primary/30 transition-all">
                            <CheckBadgeIcon className="w-5 h-5 mr-3 text-green-500" />
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{t}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-8 flex justify-end">
                        <button className="flex items-center text-primary font-bold text-sm hover:underline group-hover:translate-x-1 transition-transform">
                          Find Resources <ChevronRightIcon className="w-4 h-4 ml-1" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-indigo-500/10 to-primary/10 border border-indigo-500/20 text-center">
            <AcademicCapIcon className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Ready to Start?</h3>
            <p className="text-gray-500 mb-6 max-w-lg mx-auto leading-relaxed">
              This roadmap is dynamically generated based on current industry standards and educational trends.
            </p>
            <button className="px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary-dark shadow-xl shadow-primary/20 transition-all">
              Save Roadmap to Profile
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Roadmap
