import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { loginStart, loginSuccess, loginFailure } from '../../store/authSlice'
import authService from '../../services/authService'
import { Mail, Lock, LogIn, AlertCircle } from 'lucide-react'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    dispatch(loginStart())
    try {
      const data = await authService.login(email, password)
      dispatch(loginSuccess({ 
        user: { 
          id: data.id,
          name: data.name, 
          email: data.email, 
          role: data.role 
        }, 
        token: data.access_token 
      }))
      navigate(`/${data.role}/dashboard`)
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed')
      dispatch(loginFailure(err.response?.data?.detail || 'Login failed'))
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-extrabold dark:text-white">Welcome Back</h2>
        <p className="text-gray-500 dark:text-gray-400">Sign in to your account to continue</p>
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

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input type="checkbox" className="h-4 w-4 text-primary-500 focus:ring-primary-500 border-gray-300 rounded" />
            <label className="ml-2 block text-sm text-gray-600 dark:text-gray-400">Remember me</label>
          </div>
          <div className="text-sm">
            <Link to="#" className="font-bold text-primary-500 hover:text-primary-600">Forgot password?</Link>
          </div>
        </div>

        <div>
          <button type="submit" className="btn-primary w-full flex items-center justify-center space-x-2 py-4">
            <LogIn size={20} />
            <span>Sign in</span>
          </button>
        </div>
        
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">
          Don't have an account?{' '}
          <Link to="/auth/signup" className="text-primary-500 font-bold hover:underline">
            Create an account
          </Link>
        </div>
      </form>
    </div>
  )
}

export default Login
