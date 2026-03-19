import React from 'react'
import { Outlet } from 'react-router-dom'
import { Award } from 'lucide-react'

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-dark-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-dark-900 p-10 rounded-3xl shadow-premium border border-gray-100 dark:border-dark-800 relative overflow-hidden">
        {/* Decorative background blur */}
        <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-primary-500/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-24 h-24 bg-primary-500/10 rounded-full blur-2xl"></div>

        <div className="text-center relative z-10">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center text-white shadow-premium">
              <Award size={32} />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold dark:text-white tracking-tight">
            EduMaster Pro
          </h2>
          <div className="h-1 w-12 bg-primary-500 mx-auto mt-2 rounded-full"></div>
        </div>
        
        <div className="relative z-10">
          <Outlet />
        </div>
      </div>
      
      <p className="mt-8 text-center text-xs text-gray-400 dark:text-gray-600 uppercase tracking-[0.2em] font-bold">
        Premium Learning Experience
      </p>
    </div>
  )
}

export default AuthLayout
