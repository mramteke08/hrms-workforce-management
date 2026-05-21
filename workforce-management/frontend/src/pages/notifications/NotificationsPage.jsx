import { motion } from 'framer-motion'
import { BellAlertIcon, CheckCircleIcon, MegaphoneIcon } from '@heroicons/react/24/outline'

const notifications = [
  { icon: BellAlertIcon, title: 'Missing punch-out warning', body: 'You are still clocked in. Confirm punch-out before 07:00 PM.', time: '10 min ago', tone: 'text-amber-300' },
  { icon: CheckCircleIcon, title: 'Leave approved', body: 'Your WFH request for 22 May has been approved by Admin.', time: '1 hour ago', tone: 'text-emerald-300' },
  { icon: MegaphoneIcon, title: 'Admin announcement', body: 'Monthly performance reports will be reviewed this Friday.', time: 'Yesterday', tone: 'text-cyan-300' },
]

function NotificationsPage() {
  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-4xl font-bold text-white mb-2">Notifications</h1>
        <p className="text-slate-400">Late login alerts, leave updates, attendance warnings, and admin announcements.</p>
      </motion.div>

      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-slate-700/60 bg-slate-900/70 p-6 shadow-soft-lg backdrop-blur">
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div key={notification.title} className="flex gap-4 rounded-lg border border-slate-700 bg-slate-800/70 p-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-white/10">
                <notification.icon className={`h-6 w-6 ${notification.tone}`} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="font-semibold text-white">{notification.title}</h2>
                  <span className="text-xs text-slate-500">{notification.time}</span>
                </div>
                <p className="mt-2 text-sm text-slate-400">{notification.body}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  )
}

export default NotificationsPage
