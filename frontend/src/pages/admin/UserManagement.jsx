import React, { useState, useEffect } from 'react'
import { 
  Users, 
  ShieldAlert, 
  UserPlus, 
  MoreVertical, 
  Search, 
  Filter,
  CheckCircle2,
  XCircle,
  Mail,
  UserCheck,
  UserX,
  History
} from 'lucide-react'
import api from '../../services/api'

const UserManagement = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeRole, setActiveRole] = useState('all')

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await api.get('/admin/users')
      setUsers(response.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleBlockUser = async (userId, currentStatus) => {
    try {
      await api.put(`/admin/users/${userId}/block?is_blocked=${!currentStatus}`)
      fetchUsers()
    } catch (err) {
      console.error(err)
    }
  }

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = activeRole === 'all' || u.role === activeRole
    return matchesSearch && matchesRole
  })

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold dark:text-white mb-2 flex items-center space-x-3">
            <Users className="text-primary-500" size={32} />
            <span>User Management</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400">Control user access, permissions, and platform security.</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <UserPlus size={20} />
          <span>Add New User</span>
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" size={20} />
          <input
            type="text"
            placeholder="Search by name or email..."
            className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-dark-900 border border-gray-100 dark:border-dark-800 rounded-2xl shadow-soft focus:ring-2 focus:ring-primary-500 outline-none transition-all dark:text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex bg-white dark:bg-dark-900 p-1.5 rounded-2xl shadow-soft border border-gray-100 dark:border-dark-800">
          {['all', 'student', 'teacher', 'admin'].map(role => (
            <button 
              key={role}
              onClick={() => setActiveRole(role)}
              className={`px-6 py-2 rounded-xl text-xs font-bold capitalize transition-all ${activeRole === role ? 'bg-primary-500 text-white shadow-lg' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {/* Users Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-dark-800/50 text-gray-500 dark:text-gray-400 text-[10px] uppercase font-bold tracking-widest">
              <tr>
                <th className="px-8 py-5">User Profile</th>
                <th className="px-8 py-5">Role</th>
                <th className="px-8 py-5">Enrolled</th>
                <th className="px-8 py-5">Joined Date</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-dark-800">
              {loading ? (
                [1, 2, 3, 4, 5].map(i => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan="6" className="px-8 py-6 h-20 bg-gray-50/50 dark:bg-dark-900/50"></td>
                  </tr>
                ))
              ) : (
                filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50/80 dark:hover:bg-dark-800/30 transition-all group">
                    <td className="px-8 py-5">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-2xl flex items-center justify-center font-bold text-lg shadow-sm">
                          {u.name[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold dark:text-white group-hover:text-primary-500 transition-colors">{u.name}</p>
                          <p className="text-xs text-gray-500 flex items-center">
                            <Mail size={12} className="mr-1" />
                            {u.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider ${
                        u.role === 'admin' ? 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400' :
                        u.role === 'teacher' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400' :
                        'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center text-sm font-medium dark:text-gray-300">
                        <BookOpen size={14} className="mr-2 text-gray-400" />
                        {u.enrolled_courses?.length || 0} Courses
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm text-gray-500 dark:text-gray-400">
                      {new Date(u.created_at).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-8 py-5">
                      <div className={`flex items-center space-x-1.5 text-xs font-bold ${u.is_blocked ? 'text-red-500' : 'text-green-500'}`}>
                        <div className={`w-2 h-2 rounded-full ${u.is_blocked ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
                        <span>{u.is_blocked ? 'Blocked' : 'Active'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button 
                          onClick={() => handleBlockUser(u.id, u.is_blocked)}
                          title={u.is_blocked ? "Unblock User" : "Block User"}
                          className={`p-2.5 rounded-xl transition-all ${
                            u.is_blocked ? 'bg-green-50 text-green-600 hover:bg-green-100' : 'bg-red-50 text-red-600 hover:bg-red-100'
                          }`}
                        >
                          {u.is_blocked ? <UserCheck size={18} /> : <UserX size={18} />}
                        </button>
                        <button className="p-2.5 bg-gray-50 dark:bg-dark-800 text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-xl transition-all">
                          <History size={18} />
                        </button>
                        <button className="p-2.5 bg-gray-50 dark:bg-dark-800 text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-xl transition-all">
                          <MoreVertical size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {!loading && filteredUsers.length === 0 && (
          <div className="py-20 text-center card border-none shadow-none">
            <div className="w-20 h-20 bg-gray-50 dark:bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldAlert size={32} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold dark:text-white mb-2">No users found</h3>
            <p className="text-gray-500">No results match your search criteria.</p>
          </div>
        )}
        <div className="p-6 bg-gray-50/50 dark:bg-dark-800/30 border-t border-gray-100 dark:border-dark-800 flex items-center justify-between">
          <p className="text-xs text-gray-500 font-medium">Showing {filteredUsers.length} of {users.length} total users</p>
          <div className="flex space-x-2">
            <button className="px-4 py-2 bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 rounded-lg text-xs font-bold text-gray-600 dark:text-gray-400 disabled:opacity-50">Previous</button>
            <button className="px-4 py-2 bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 rounded-lg text-xs font-bold text-gray-600 dark:text-gray-400">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserManagement
