import React, { useState, useEffect } from 'react'
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  DollarSign, 
  ShieldCheck, 
  AlertCircle,
  MoreVertical,
  CheckCircle,
  XCircle,
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts'
import api from '../../services/api'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStudents: 0,
    totalTeachers: 0,
    totalCourses: 0,
    totalRevenue: 0,
    pendingApprovals: 0
  })
  const [loading, setLoading] = useState(true)

  const chartData = [
    { name: 'Mon', users: 400, revenue: 2400 },
    { name: 'Tue', users: 300, revenue: 1398 },
    { name: 'Wed', users: 900, revenue: 9800 },
    { name: 'Thu', users: 278, revenue: 3908 },
    { name: 'Fri', users: 189, revenue: 4800 },
    { name: 'Sat', users: 239, revenue: 3800 },
    { name: 'Sun', users: 349, revenue: 4300 },
  ]

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const response = await api.get('/admin/stats')
        setStats({
          totalUsers: response.data.total_students + response.data.total_teachers,
          totalStudents: response.data.total_students,
          totalTeachers: response.data.total_teachers,
          totalCourses: response.data.total_courses,
          totalRevenue: response.data.total_revenue,
          pendingApprovals: 5 // Mocked for now
        })
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchAdminData()
  }, [])

  const statCards = [
    { name: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20', trend: '+24%', isUp: true },
    { name: 'Active Students', value: stats.totalStudents, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', trend: '+12%', isUp: true },
    { name: 'Total Courses', value: stats.totalCourses, icon: BookOpen, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20', trend: '+5', isUp: true },
    { name: 'Pending Approvals', value: stats.pendingApprovals, icon: AlertCircle, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20', trend: 'Needs Action', isUp: false },
  ]

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold dark:text-white mb-2 flex items-center space-x-3">
            <ShieldCheck className="text-primary-500" size={32} />
            <span>Admin Control Panel</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400">Comprehensive platform oversight and strategic analytics.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-5 py-2.5 bg-white dark:bg-dark-900 border border-gray-100 dark:border-dark-800 rounded-xl font-bold text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 transition-all">
            Download Report
          </button>
          <button className="btn-primary">
            System Settings
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <div key={stat.name} className="card group">
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-xl group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center space-x-1 text-xs font-bold px-2 py-1 rounded-lg ${
                stat.name === 'Pending Approvals' ? 'bg-orange-100 text-orange-600' :
                stat.isUp ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
              }`}>
                {stat.name !== 'Pending Approvals' && (stat.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />)}
                <span>{stat.trend}</span>
              </div>
            </div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{stat.name}</p>
            <p className="text-2xl font-bold dark:text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="card space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold dark:text-white flex items-center space-x-2">
              <TrendingUp className="text-primary-500" size={22} />
              <span>Revenue Growth</span>
            </h2>
            <select className="bg-gray-50 dark:bg-dark-800 border-none rounded-lg text-xs font-bold p-2 outline-none dark:text-gray-400">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5a4bda" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#5a4bda" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                />
                <Area type="monotone" dataKey="revenue" stroke="#5a4bda" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold dark:text-white flex items-center space-x-2">
              <Activity className="text-blue-500" size={22} />
              <span>User Engagement</span>
            </h2>
            <button className="text-primary-500 font-bold text-xs hover:underline">View Detailed Logs</button>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                />
                <Bar dataKey="users" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Approval & Management Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 card p-0 overflow-hidden">
          <div className="p-6 border-b border-gray-100 dark:border-dark-800 flex items-center justify-between">
            <h2 className="text-xl font-bold dark:text-white">Pending Course Approvals</h2>
            <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-bold rounded-full">
              5 New
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 dark:bg-dark-800/50 text-gray-500 dark:text-gray-400 text-xs uppercase font-bold">
                <tr>
                  <th className="px-6 py-4">Course Title</th>
                  <th className="px-6 py-4">Instructor</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-dark-800">
                {[
                  { id: 1, title: 'Quantum Mechanics Masterclass', teacher: 'Dr. Sarah Smith', cat: 'Physics', price: '₹4,999' },
                  { id: 2, title: 'Calculus for Beginners', teacher: 'Prof. John Doe', cat: 'Math', price: 'Free' },
                  { id: 3, title: 'Organic Chemistry 101', teacher: 'Dr. Robert Brown', cat: 'Chemistry', price: '₹2,499' },
                ].map((course) => (
                  <tr key={course.id} className="hover:bg-gray-50 dark:hover:bg-dark-800/30 transition-all">
                    <td className="px-6 py-4 font-bold dark:text-white">{course.title}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{course.teacher}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase rounded-md">
                        {course.cat}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold dark:text-white">{course.price}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button className="p-2 text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-all">
                          <CheckCircle size={18} />
                        </button>
                        <button className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                          <XCircle size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-dark-800/50 text-center">
            <button className="text-primary-500 font-bold text-sm hover:underline">View All Requests</button>
          </div>
        </div>

        <div className="card space-y-6">
          <h2 className="text-xl font-bold dark:text-white">Recent Transactions</h2>
          <div className="space-y-4">
            {[
              { id: 1, user: 'Rahul K.', amount: '₹4,999', status: 'Success', time: '2m ago' },
              { id: 2, user: 'Anjali M.', amount: '₹2,499', status: 'Success', time: '15m ago' },
              { id: 3, user: 'Vikram S.', amount: '₹4,999', status: 'Pending', time: '1h ago' },
              { id: 4, user: 'Priya D.', amount: '₹999', status: 'Success', time: '3h ago' },
            ].map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-dark-800 rounded-xl transition-all">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-100 dark:bg-dark-700 rounded-full flex items-center justify-center font-bold dark:text-white">
                    {tx.user[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold dark:text-white">{tx.user}</p>
                    <p className="text-[10px] text-gray-500">{tx.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold dark:text-white">{tx.amount}</p>
                  <p className={`text-[10px] font-bold ${tx.status === 'Success' ? 'text-green-500' : 'text-orange-500'}`}>
                    {tx.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full py-3 border-2 border-gray-100 dark:border-dark-800 rounded-xl font-bold text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-800 transition-all">
            All Transactions
          </button>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
