import React, { useEffect } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import api from '../services/api'
import { loginSuccess } from '../store/authSlice'

const ProtectedRoute = () => {
  const { isAuthenticated, user, token } = useSelector((state) => state.auth)
  const dispatch = useDispatch()

  useEffect(() => {
    const syncUser = async () => {
      if (isAuthenticated && token && user?.id) {
        try {
          const res = await api.get(`/users/${user.id}`)
          // Update Redux with latest user data from DB
          dispatch(loginSuccess({
            token: token,
            user: {
              ...res.data,
              id: res.data._id || res.data.id
            }
          }))
        } catch (err) {
          console.error("Sync failed:", err)
        }
      }
    }
    syncUser()
  }, [isAuthenticated, token, user?.id, dispatch])

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
