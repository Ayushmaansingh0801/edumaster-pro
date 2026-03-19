import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { 
  VideoCameraIcon, 
  UserGroupIcon, 
  CalendarDaysIcon,
  PlayCircleIcon,
  ClockIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'

const LiveClasses = () => {
  const { user } = useSelector((state) => state.auth)
  
  const upcomingClasses = [
    { id: 1, title: 'Quantum Mechanics: Wave-Particle Duality', teacher: 'Dr. Verma', time: 'Today, 4:00 PM', duration: '60 min', attendees: 156 },
    { id: 2, title: 'JEE Main 2024 Strategy Session', teacher: 'Prof. Sharma', time: 'Tomorrow, 10:00 AM', duration: '45 min', attendees: 890 },
    { id: 3, title: 'Doubt Clearing: Thermodynamics', teacher: 'Mr. Gupta', time: 'Mar 22, 5:30 PM', duration: '90 min', attendees: 45 }
  ]

  const joinClass = (id) => {
    // In real implementation, this would redirect to a Jitsi/Zoom/Custom link
    alert(`Joining Live Class #${id}. This would typically open a video stream!`)
    window.open('https://meet.jit.si/EduMasterProLiveRoom', '_blank')
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
        <div className="flex-1">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-500/10 text-red-500 text-xs font-black uppercase tracking-widest border border-red-500/20 mb-6 animate-pulse">
            <div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div> Live Now
          </div>
          <h1 className="text-5xl font-black text-gray-900 dark:text-white mb-4">Live Interactive Classes</h1>
          <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl">
            Learn in real-time with India's top educators. Ask doubts instantly and participate in live polls.
          </p>
        </div>
        <div className="w-full md:w-80 bg-gradient-to-br from-primary to-indigo-700 rounded-3xl p-8 text-white shadow-2xl shadow-primary/30 relative overflow-hidden">
          <SparklesIcon className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 rotate-12" />
          <h3 className="text-lg font-bold mb-2">My Live Stats</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">Classes Attended</span>
              <span className="font-bold">14</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">Learning Hours</span>
              <span className="font-bold">22.5h</span>
            </div>
            <button className="w-full py-3 bg-white text-primary font-bold rounded-xl mt-4 text-sm hover:bg-gray-50 transition-all">
              View Schedule
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Schedule */}
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-2xl font-black flex items-center">
            <CalendarDaysIcon className="w-7 h-7 mr-3 text-primary" /> Upcoming Sessions
          </h2>
          
          <div className="space-y-6">
            {upcomingClasses.map((session) => (
              <div key={session.id} className="group bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all hover:border-primary/30">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-900 text-[10px] font-black uppercase tracking-widest text-gray-500">Physics</span>
                      <span className="flex items-center text-xs text-gray-400 font-bold"><ClockIcon className="w-3 h-3 mr-1" /> {session.duration}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors">{session.title}</h3>
                    <div className="flex items-center gap-6 text-sm text-gray-500">
                      <span className="flex items-center font-medium"><UserGroupIcon className="w-4 h-4 mr-2" /> {session.teacher}</span>
                      <span className="flex items-center font-medium"><PlayCircleIcon className="w-4 h-4 mr-2 text-primary" /> {session.attendees} Attending</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center md:items-end gap-3">
                    <div className="text-sm font-black text-primary uppercase tracking-tighter">{session.time}</div>
                    <button 
                      onClick={() => joinClass(session.id)}
                      className="px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-black shadow-lg shadow-primary/20 transition-all active:scale-95"
                    >
                      Remind Me
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Now Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border-2 border-red-500/20">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-black text-xl flex items-center">
                <VideoCameraIcon className="w-6 h-6 mr-2 text-red-500" /> Currently Live
              </h3>
              <div className="w-2 h-2 rounded-full bg-red-500 animate-ping"></div>
            </div>
            
            <div className="relative rounded-2xl overflow-hidden mb-6 aspect-video bg-gray-900 flex items-center justify-center group cursor-pointer" onClick={() => joinClass(0)}>
              <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60" className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" alt="Live Class" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center text-white shadow-2xl transition-transform group-hover:scale-125">
                  <PlayCircleIcon className="w-10 h-10" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                <span className="px-3 py-1 bg-red-500 text-white text-[10px] font-black uppercase rounded-lg">Live</span>
                <span className="text-white text-xs font-bold drop-shadow-lg">1.2k Watching</span>
              </div>
            </div>

            <h4 className="font-bold text-lg mb-2">Electrostatics: Advanced Numerical Problems</h4>
            <p className="text-sm text-gray-500 mb-8">with Alakh Pandey Sir</p>
            
            <button 
              onClick={() => joinClass(0)}
              className="w-full py-4 bg-red-500 hover:bg-red-600 text-white font-black rounded-2xl shadow-xl shadow-red-500/20 transition-all transform active:scale-95"
            >
              Join Class Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LiveClasses
