import { motion } from 'framer-motion'
import { CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/outline'

const leaveBalances = [
  { type: 'Casual Leave', used: 4, total: 12 },
  { type: 'Sick Leave', used: 2, total: 8 },
  { type: 'Earned Leave', used: 6, total: 18 },
]

const requests = [
  { employee: 'Aarav Sharma', type: 'Casual', range: '24 May - 25 May', status: 'Pending' },
  { employee: 'Priya Nair', type: 'Sick', range: '20 May', status: 'Approved' },
  { employee: 'Dev Mehta', type: 'WFH', range: '22 May', status: 'Rejected' },
]

function LeavePage() {
  const statusIcon = { Pending: ClockIcon, Approved: CheckCircleIcon, Rejected: XCircleIcon }

  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-4xl font-bold text-white mb-2">Leave Management</h1>
        <p className="text-slate-400">Apply leave, review balances, and track approval decisions.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2 rounded-xl border border-slate-700/60 bg-slate-900/70 p-6 shadow-soft-lg backdrop-blur">
          <h2 className="text-xl font-semibold text-white">Apply Leave</h2>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-3 text-slate-100" placeholder="Leave type" />
            <input className="rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-3 text-slate-100" placeholder="Date range" />
            <textarea className="md:col-span-2 min-h-28 rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-3 text-slate-100" placeholder="Reason and handover notes" />
          </div>
          <button className="mt-5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-glow hover:opacity-95">Submit Request</button>
        </motion.section>

        <motion.aside initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-slate-700/60 bg-white/[0.06] p-6 shadow-soft-lg backdrop-blur">
          <h2 className="text-xl font-semibold text-white">Leave Balance</h2>
          <div className="mt-5 space-y-5">
            {leaveBalances.map((leave) => {
              const percent = Math.round(((leave.total - leave.used) / leave.total) * 100)
              return (
                <div key={leave.type}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-300">{leave.type}</span>
                    <span className="text-cyan-200">{leave.total - leave.used} left</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800">
                    <div className="h-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" style={{ width: `${percent}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.aside>
      </div>

      <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-slate-700/60 bg-slate-900/70 p-6 shadow-soft-lg backdrop-blur">
        <h2 className="text-xl font-semibold text-white">Approval Queue</h2>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          {requests.map((request) => {
            const Icon = statusIcon[request.status]
            return (
              <div key={`${request.employee}-${request.range}`} className="rounded-lg border border-slate-700 bg-slate-800/70 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-white">{request.employee}</p>
                  <Icon className="h-5 w-5 text-cyan-300" />
                </div>
                <p className="mt-3 text-sm text-slate-400">{request.type} leave</p>
                <p className="text-sm text-slate-300">{request.range}</p>
                <span className="mt-4 inline-flex rounded-full bg-blue-500/10 px-3 py-1 text-xs text-cyan-200">{request.status}</span>
              </div>
            )
          })}
        </div>
      </motion.section>
    </div>
  )
}

export default LeavePage
