import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import AuthLayout from '../layouts/AuthLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import ProtectedRoute from './ProtectedRoute'
import RoleBasedRoute from './RoleBasedRoute'

// Auth Pages
import Login from '../pages/auth/Login'
import Signup from '../pages/auth/Signup'

// Student Pages
import StudentDashboard from '../pages/student/Dashboard'
import StudentCourses from '../pages/student/Courses'
import StudentDoubts from '../pages/student/Doubts'
import StudentTests from '../pages/student/Tests'
import CourseDetails from '../pages/student/CourseDetails'
import VideoPlayer from '../pages/student/VideoPlayer'
import TestAttempt from '../pages/student/TestAttempt'
import LiveClasses from '../pages/student/LiveClasses'
import Leaderboard from '../pages/student/Leaderboard'
import MyCourses from '../pages/student/MyCourses'

// Teacher Pages
import TeacherDashboard from '../pages/teacher/Dashboard'
import CreateCourse from '../pages/teacher/CreateCourse'
import TestCreator from '../pages/teacher/TestCreator'

// Admin Pages
import AdminDashboard from '../pages/admin/Dashboard'
import UserManagement from '../pages/admin/UserManagement'

// Common & AI
import Profile from '../pages/common/Profile'
import Roadmap from '../pages/ai/Roadmap'
import MockInterview from '../pages/ai/MockInterview'

const AppRoutes = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth)

  // Safety: If somehow authenticated but no role, fallback to login (and handle logout)
  const dashboardPath = user?.role ? `/${user.role}/dashboard` : '/auth/login'

  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route path="/auth" element={(!isAuthenticated || !user?.role) ? <AuthLayout /> : <Navigate to={dashboardPath} replace />}>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route index element={<Navigate to="/auth/login" replace />} />
      </Route>

      {/* Protected Dashboard Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          {/* Student Routes */}
          <Route element={<RoleBasedRoute allowedRoles={['student']} />}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/courses" element={<StudentCourses />} />
            <Route path="/student/course/:courseId" element={<CourseDetails />} />
            <Route path="/student/lecture/:lectureId" element={<VideoPlayer />} />
            <Route path="/student/test/:testId" element={<TestAttempt />} />
            <Route path="/student/my-courses" element={<MyCourses />} />
            <Route path="/student/doubts" element={<StudentDoubts />} />
            <Route path="/student/tests" element={<StudentTests />} />
            <Route path="/student/live" element={<LiveClasses />} />
            <Route path="/student/leaderboard" element={<Leaderboard />} />
            <Route path="/student/profile" element={<Profile />} />
            <Route path="/student/roadmap" element={<Roadmap />} />
            <Route path="/student/interview" element={<MockInterview />} />
          </Route>

          {/* Teacher Routes */}
          <Route element={<RoleBasedRoute allowedRoles={['teacher']} />}>
            <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
            <Route path="/teacher/courses" element={<TeacherDashboard />} /> {/* Placeholder */}
            <Route path="/teacher/create-course" element={<CreateCourse />} />
            <Route path="/teacher/create-test" element={<TestCreator />} />
            <Route path="/teacher/doubts" element={<StudentDoubts />} />
            <Route path="/teacher/tests" element={<TeacherDashboard />} /> {/* Placeholder */}
            <Route path="/teacher/analytics" element={<TeacherDashboard />} /> {/* Placeholder */}
            <Route path="/teacher/profile" element={<Profile />} />
          </Route>

          {/* Admin Routes */}
          <Route element={<RoleBasedRoute allowedRoles={['admin']} />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/approvals" element={<AdminDashboard />} />
            <Route path="/admin/revenue" element={<AdminDashboard />} />
            <Route path="/admin/profile" element={<Profile />} />
          </Route>
        </Route>
      </Route>

      {/* Default Redirect */}
      <Route path="/" element={<Navigate to={(isAuthenticated && user?.role) ? dashboardPath : "/auth/login"} replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
