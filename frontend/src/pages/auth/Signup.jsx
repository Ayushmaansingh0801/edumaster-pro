import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import authService from '../../services/authService'
import { User, Mail, Lock, UserPlus, AlertCircle, Loader2 } from 'lucide-react'

const Signup = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      console.log('Attempting signup for:', email)
      const response = await authService.signup(name, email, password, role)
      console.log('Signup successful:', response)
      
      // Force navigation to login
      window.location.href = '/auth/login'
    } catch (err) {
      console.error('Signup error details:', err)
      const errorMessage = err.response?.data?.detail || 'Signup failed. Check console for details.'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-extrabold dark:text-white">Create Account</h2>
        <p className="text-gray-500 dark:text-gray-400">Join the best learning community</p>
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        {error && (
          <div className="flex items-center space-x-2 text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-4 rounded-xl border border-red-200 dark:border-red-800">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <div className="space-y-4">
          <div className="relative group">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" size={20} />
            <input
              type="text"
              required
              className="input-field pl-12"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" size={20} />
            <input
              type="email"
              required
              className="input-field pl-12"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" size={20} />
            <input
              type="password"
              required
              className="input-field pl-12"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1 uppercase tracking-widest text-[10px]">Select Your Role</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'student', label: 'Student', icon: '🎓' },
              { id: 'teacher', label: 'Teacher', icon: '👨‍🏫' }
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id)}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all ${
                  role === r.id 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 shadow-md' 
                    : 'border-gray-100 dark:border-dark-800 hover:border-primary-200 text-gray-500 dark:text-gray-400'
                }`}
              >
                <span className="text-xl mb-1">{r.icon}</span>
                <span className="text-[10px] font-bold uppercase">{r.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center space-x-2 py-4 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <UserPlus size={20} />}
            <span>{loading ? 'Creating account...' : 'Create Account'}</span>
          </button>
        </div>
        
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">
          Already have an account?{' '}
          <Link to="/auth/login" className="text-primary-500 font-bold hover:underline">
            Sign in
          </Link>
        </div>
      </form>
    </div>
  )
}

export default Signup
