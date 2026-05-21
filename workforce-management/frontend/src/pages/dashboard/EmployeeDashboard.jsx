import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth, useTimer } from '../../hooks'
import { formatDateForDisplay } from '../../utils/helpers'
import attendanceService from '../../services/attendanceService'
import { useAttendanceStore } from '../../context/store'
import toast from 'react-hot-toast'
import {
  CheckIcon,
  CalendarIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline'
import StatCard from '../../components/cards/StatCard'
import AttendanceTimer from '../../components/attendance/AttendanceTimer'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function EmployeeDashboard() {
  const { user } = useAuth()
  const { punchedIn, setPunchedIn, setTodayAttendance } = useAttendanceStore()
  const { formattedTime, reset: resetTimer } = useTimer(punchedIn)
  const [loading, setLoading] = useState(false)

  // Load today's attendance
  useEffect(() => {
    loadTodayAttendance()
  }, [])

  const loadTodayAttendance = async () => {
    try {
      setLoading(true)
      const response = await attendanceService.getTodayAttendance()
      setTodayAttendance(response)
      if (response?.punchInTime && !response?.punchOutTime) {
        setPunchedIn(true)
      }
    } catch (error) {
      console.error('Failed to load attendance:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePunchIn = async () => {
    try {
      setLoading(true)
      await attendanceService.punchIn({
        latitude: 0,
        longitude: 0,
        location: 'Office',
      })
      setPunchedIn(true)
      resetTimer()
      await loadTodayAttendance()
      toast.success('Punched In successfully!')
    } catch (error) {
      toast.error('Failed to punch in')
    } finally {
      setLoading(false)
    }
  }

  const handlePunchOut = async () => {
    try {
      setLoading(true)
      await attendanceService.punchOut({
        latitude: 0,
        longitude: 0,
        location: 'Office',
      })
      setPunchedIn(false)
      await loadTodayAttendance()
      toast.success('Punched Out successfully!')
    } catch (error) {
      toast.error('Failed to punch out')
    } finally {
      setLoading(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Welcome back, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-slate-400">{formatDateForDisplay(new Date())}</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-4 gap-6"
      >
        {/* Punch In/Out Card */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <AttendanceTimer
            punchedIn={punchedIn}
            formattedTime={formattedTime}
            onPunchIn={handlePunchIn}
            onPunchOut={handlePunchOut}
            loading={loading}
          />
        </motion.div>

        {/* Stats */}
        <motion.div variants={itemVariants}>
          <StatCard
            title="Attendance"
            value="94%"
            subtitle="This month"
            icon={<CheckIcon className="w-6 h-6" />}
            color="from-green-500 to-emerald-600"
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <StatCard
            title="Leave Balance"
            value="8 days"
            subtitle="Remaining"
            icon={<CalendarIcon className="w-6 h-6" />}
            color="from-blue-500 to-cyan-600"
          />
        </motion.div>
      </motion.div>

      {/* Charts and Info */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Weekly Chart */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Weekly Working Hours</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                labelStyle={{ color: '#f1f5f9' }}
              />
              <Line type="monotone" dataKey="hours" stroke="#3d67d6" strokeWidth={2} dot={{ fill: '#3d67d6' }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Quick Info */}
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-4">
            <p className="text-slate-400 text-sm mb-2">Today Duration</p>
            <p className="text-2xl font-bold text-white">{formattedTime}</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-4">
            <p className="text-slate-400 text-sm mb-2">Status</p>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${punchedIn ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
              <p className="text-white font-medium">{punchedIn ? 'Working' : 'Not Working'}</p>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-4">
            <p className="text-slate-400 text-sm mb-2">Department</p>
            <p className="text-white font-medium">{user?.department || 'N/A'}</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Upcoming Events */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <CalendarIcon className="w-5 h-5 mr-2 text-cyan-400" />
            Upcoming Holidays
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-lg">
              <span className="text-slate-300">New Year</span>
              <span className="text-sm text-slate-400">Jan 1</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-lg">
              <span className="text-slate-300">Republic Day</span>
              <span className="text-sm text-slate-400">Jan 26</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <ArrowTrendingUpIcon className="w-5 h-5 mr-2 text-green-400" />
            Productivity
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-slate-300">Work Focus</span>
                <span className="text-sm font-semibold text-cyan-400">85%</span>
              </div>
              <div className="w-full bg-slate-700/50 rounded-full h-2">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

const weeklyData = [
  { day: 'Mon', hours: 8 },
  { day: 'Tue', hours: 8.5 },
  { day: 'Wed', hours: 7.5 },
  { day: 'Thu', hours: 9 },
  { day: 'Fri', hours: 8.5 },
  { day: 'Sat', hours: 0 },
  { day: 'Sun', hours: 0 },
]

export default EmployeeDashboard
