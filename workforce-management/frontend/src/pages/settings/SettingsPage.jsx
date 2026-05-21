import { motion } from 'framer-motion'
import { ShieldCheckIcon, ClockIcon, BellIcon } from '@heroicons/react/24/outline'

const settings = [
  { icon: ShieldCheckIcon, label: 'JWT session security', value: 'Enabled' },
  { icon: ClockIcon, label: 'Auto logout on inactivity', value: '30 minutes' },
  { icon: BellIcon, label: 'Browser notifications', value: 'Enabled' },
]

function SettingsPage() {
  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
        <p className="text-slate-400">Manage security, notification, and attendance preferences.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {settings.map((setting) => (
          <motion.div key={setting.label} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-slate-700/60 bg-white/[0.06] p-6 shadow-soft-lg backdrop-blur">
            <setting.icon className="h-7 w-7 text-cyan-300" />
            <p className="mt-5 text-sm text-slate-400">{setting.label}</p>
            <p className="mt-2 text-xl font-semibold text-white">{setting.value}</p>
          </motion.div>
        ))}
      </div>

      <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-slate-700/60 bg-slate-900/70 p-6 shadow-soft-lg backdrop-blur">
        <h2 className="text-xl font-semibold text-white">Preference Controls</h2>
        <div className="mt-5 divide-y divide-slate-800">
          {['Late-login alerts', 'Missing punch-out reminders', 'Weekly productivity digest', 'Admin monitoring visibility'].map((item, index) => (
            <label key={item} className="flex items-center justify-between py-4">
              <span className="text-slate-300">{item}</span>
              <input type="checkbox" defaultChecked={index !== 3} className="h-5 w-5 rounded border-slate-600 bg-slate-800" />
            </label>
          ))}
        </div>
      </motion.section>
    </div>
  )
}

export default SettingsPage
