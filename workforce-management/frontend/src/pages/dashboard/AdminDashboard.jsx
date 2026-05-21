import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import analyticsService from '../../services/analyticsService'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { UsersIcon, CheckIcon, CalendarIcon, ArrowTrendingUpIcon } from '@heroicons/react/24/outline'

function AdminDashboard() {
  const [analytics, setAnalytics] = useState({
    totalEmployees: 0,
    presentToday: 0,
    onLeave: 0,
    avgWorkHours: 0,
  })
  const [attendanceTrend, setAttendanceTrend] = useState([])
  const [departmentData, setDepartmentData] = useState([])
  const [workHoursData, setWorkHoursData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAnalytics()
  }, [])

  const loadAnalytics = async () => {
    try {
      setLoading(true)
      const today = new Date()
      const weekStart = new Date(today)
      weekStart.setDate(today.getDate() - 6)

      const toDateParam = (date) => date.toISOString().slice(0, 10)
      const [dashboard, attendance, productivity, departments] = await Promise.all([
        analyticsService.getDashboardAnalytics(),
        analyticsService.getAttendanceAnalytics(toDateParam(weekStart), toDateParam(today)),
        analyticsService.getProductivityAnalytics(toDateParam(weekStart), toDateParam(today)),
        analyticsService.getDepartmentAnalytics(),
      ])

      setAnalytics(dashboard)
      setAttendanceTrend(buildAttendanceTrend(attendance))
      setWorkHoursData(buildWorkHoursData(productivity))
      setDepartmentData(
        Object.entries(departments || {}).map(([name, value]) => ({
          name,
          value,
        }))
      )
    } catch (error) {
      console.error('Failed to load analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-full bg-slate-100 p-4 text-slate-950 sm:p-6 lg:p-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">HR DASHBOARD</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">Workforce overview</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
          Attendance, leave, departments, and work hours in a clean HR operations view.
        </p>
      </motion.div>

      {loading && <p className="text-sm text-slate-500">Loading workforce data...</p>}

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1 }}
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <DashboardStat title="Total Employees" value={analytics.totalEmployees} subtitle="In organization" icon={<UsersIcon className="h-6 w-6" />} />
        <DashboardStat title="Present Today" value={analytics.presentToday} subtitle="Employees checked in" icon={<CheckIcon className="h-6 w-6" />} />
        <DashboardStat title="On Leave" value={analytics.onLeave} subtitle="Approved today" icon={<CalendarIcon className="h-6 w-6" />} />
        <DashboardStat title="Avg Work Hours" value={`${analytics.avgWorkHours}h`} subtitle="Per employee" icon={<ArrowTrendingUpIcon className="h-6 w-6" />} />
      </motion.div>

      {/* Charts */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Attendance Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h3 className="mb-4 text-lg font-bold text-slate-950">Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={attendanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', color: '#0f172a' }} />
              <Legend />
              <Line type="monotone" dataKey="present" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="absent" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Department Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h3 className="mb-4 text-lg font-bold text-slate-950">Department Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </motion.div>

      {/* Work Hours Analytics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h3 className="mb-4 text-lg font-bold text-slate-950">Daily Work Hours</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={workHoursData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="day" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', color: '#0f172a' }} />
            <Bar dataKey="hours" fill="#0f172a" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  )
}

const buildAttendanceTrend = (attendance = {}) => [
  {
    day: 'Selected Range',
    present: attendance.present || 0,
    absent: attendance.absent || 0,
    wfh: attendance.wfh || 0,
  },
]

const buildWorkHoursData = (productivity = []) =>
  productivity.map((item) => ({
    day: item.date,
    hours: Number(item.hours || 0).toFixed(1),
  }))

const COLORS = ['#3d67d6', '#4FC3F7', '#10b981', '#f59e0b', '#ef4444']

function DashboardStat({ title, value, subtitle, icon }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold text-slate-950">{value}</p>
          <p className="mt-2 text-xs font-medium text-slate-500">{subtitle}</p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-950 text-white">
          {icon}
        </div>
      </div>
    </motion.div>
  )
}

export default AdminDashboard
