import { motion } from 'framer-motion'
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const monthlyHours = [
  { week: 'W1', hours: 39, productivity: 82 },
  { week: 'W2', hours: 42, productivity: 88 },
  { week: 'W3', hours: 41, productivity: 86 },
  { week: 'W4', hours: 44, productivity: 91 },
]

const aiInsights = [
  'Attendance consistency is strong at 94% with two late-login exceptions.',
  'Peak focus window is between 10:30 AM and 01:00 PM based on work-session density.',
  'Recommended monthly action: reduce meeting load on Friday afternoons to protect delivery time.',
]

function ReportsPage() {
  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-4xl font-bold text-white mb-2">Reports & Analytics</h1>
        <p className="text-slate-400">Daily, weekly, and monthly performance reporting with AI-ready summaries.</p>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="xl:col-span-2 rounded-xl border border-slate-700/60 bg-slate-900/70 p-6 shadow-soft-lg backdrop-blur">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Monthly Work Hours</h2>
            <div className="flex gap-2">
              <button className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800">PDF</button>
              <button className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800">Excel</button>
            </div>
          </div>
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyHours}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="week" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
                <Bar dataKey="hours" fill="#1976D2" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        <motion.aside initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-cyan-400/20 bg-white/[0.06] p-6 shadow-soft-lg backdrop-blur">
          <h2 className="text-xl font-semibold text-white">AI Productivity Summary</h2>
          <div className="mt-5 space-y-4">
            {aiInsights.map((insight) => (
              <p key={insight} className="rounded-lg bg-slate-800/70 p-4 text-sm leading-6 text-slate-300">{insight}</p>
            ))}
          </div>
        </motion.aside>
      </div>

      <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-slate-700/60 bg-slate-900/70 p-6 shadow-soft-lg backdrop-blur">
        <h2 className="text-xl font-semibold text-white">Productivity Trend</h2>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyHours}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="week" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
              <Line type="monotone" dataKey="productivity" stroke="#4FC3F7" strokeWidth={3} dot={{ fill: '#4FC3F7' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.section>
    </div>
  )
}

export default ReportsPage
