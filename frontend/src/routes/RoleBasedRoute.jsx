import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

const RoleBasedRoute = ({ allowedRoles }) => {
  const { user } = useSelector((state) => state.auth)

  if (!user || !allowedRoles.includes(user.role)) {
    // If not authorized, redirect to their own dashboard or login
    const dashboard = user ? `/${user.role}/dashboard` : '/auth/login'
    return <Navigate to={dashboard} replace />
  }

  return <Outlet />
}

export default RoleBasedRoute
