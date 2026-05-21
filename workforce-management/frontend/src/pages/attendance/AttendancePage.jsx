import { motion } from 'framer-motion'
import { ClockIcon, ExclamationTriangleIcon, PauseCircleIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

const attendanceRows = [
  { date: '21 May 2026', in: '09:06 AM', out: 'Working', hours: '06h 42m', status: 'Present', note: 'Slight late login' },
  { date: '20 May 2026', in: '08:58 AM', out: '06:14 PM', hours: '08h 46m', status: 'Present', note: 'Healthy day' },
  { date: '19 May 2026', in: '09:18 AM', out: '06:02 PM', hours: '08h 12m', status: 'Late', note: 'Auto late flag' },
  { date: '18 May 2026', in: 'WFH', out: '05:55 PM', hours: '07h 50m', status: 'WFH', note: 'Remote approved' },
]

const metrics = [
  { label: 'Today Worked', value: '06h 42m', icon: ClockIcon, tone: 'text-cyan-300' },
  { label: 'Break Time', value: '32m', icon: PauseCircleIcon, tone: 'text-blue-300' },
  { label: 'Overtime', value: '04h 10m', icon: CheckCircleIcon, tone: 'text-emerald-300' },
  { label: 'Late Marks', value: '2', icon: ExclamationTriangleIcon, tone: 'text-amber-300' },
]

function AttendancePage() {
  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-4xl font-bold text-white mb-2">Attendance Management</h1>
        <p className="text-slate-400">Track punch timing, breaks, overtime, late logins, and correction requests.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <motion.div key={metric.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-slate-700/60 bg-white/[0.06] p-5 shadow-soft-lg backdrop-blur">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{metric.label}</p>
              <metric.icon className={`h-5 w-5 ${metric.tone}`} />
            </div>
            <p className="mt-3 text-2xl font-semibold text-white">{metric.value}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <section className="xl:col-span-2 rounded-xl border border-slate-700/60 bg-slate-900/60 p-6 shadow-soft-lg backdrop-blur">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">Attendance History</h2>
              <p className="text-sm text-slate-400">Recent punch records with exception flags.</p>
            </div>
            <button className="rounded-lg border border-cyan-400/30 px-4 py-2 text-sm font-medium text-cyan-200 hover:bg-cyan-400/10">Request Correction</button>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-slate-400">
                <tr className="border-b border-slate-700/70">
                  <th className="py-3 font-medium">Date</th>
                  <th className="py-3 font-medium">Punch In</th>
                  <th className="py-3 font-medium">Punch Out</th>
                  <th className="py-3 font-medium">Hours</th>
                  <th className="py-3 font-medium">Status</th>
                  <th className="py-3 font-medium">Insight</th>
                </tr>
              </thead>
              <tbody>
                {attendanceRows.map((row) => (
                  <tr key={row.date} className="border-b border-slate-800 text-slate-200">
                    <td className="py-4">{row.date}</td>
                    <td>{row.in}</td>
                    <td>{row.out}</td>
                    <td>{row.hours}</td>
                    <td><span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-cyan-200">{row.status}</span></td>
                    <td className="text-slate-400">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="rounded-xl border border-slate-700/60 bg-white/[0.06] p-6 shadow-soft-lg backdrop-blur">
          <h2 className="text-xl font-semibold text-white">Live Controls</h2>
          <div className="mt-5 space-y-4">
            {['Focus work session running', 'Lunch break window configured', 'Auto inactivity alert enabled', 'Missing punch-out warning at 07:00 PM'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg bg-slate-800/60 p-3">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-glow" />
                <span className="text-sm text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </aside>
      </motion.div>
    </div>
  )
}

export default AttendancePage
