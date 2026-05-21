import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bot, CheckCircle2, LineChart, ShieldCheck, Sparkles } from 'lucide-react'

const highlights = [
  'AI workforce insights',
  'Payroll, attendance, leave, recruitment',
  'Enterprise role-based security',
]

function AuthShell({ eyebrow, title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f9fc] text-slate-950">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(59,130,246,0.16),rgba(168,85,247,0.10),rgba(14,165,233,0.12))]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:44px_44px]" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <Link to="/home" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-sm font-bold text-white">K</span>
          <span className="text-lg font-bold">Kavya HRMS</span>
        </Link>
        <Link to="/home" className="rounded-lg border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur hover:bg-white">
          Back home
        </Link>
      </header>

      <main className="relative z-10 mx-auto grid min-h-[calc(100vh-96px)] max-w-7xl items-center gap-10 px-4 pb-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="hidden lg:block">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4 text-blue-600" />
            Billion-dollar HR tech experience
          </div>
          <h1 className="mt-6 max-w-3xl text-6xl font-extrabold leading-[1.03] tracking-normal text-slate-950">
            One secure command center for modern HR teams.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Sign in to manage attendance, payroll, hiring, employee data, leave workflows, AI insights, and enterprise reports from one premium workspace.
          </p>

          <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
            <PreviewMetric icon={LineChart} label="Live analytics" value="94%" />
            <PreviewMetric icon={Bot} label="AI actions" value="28" />
            <PreviewMetric icon={ShieldCheck} label="Secure roles" value="4" />
          </div>

          <div className="mt-8 max-w-xl rounded-2xl border border-white/80 bg-white/80 p-5 shadow-2xl shadow-slate-900/10 backdrop-blur-xl">
            <div className="rounded-xl bg-slate-950 p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">Workforce pulse</p>
                  <p className="text-xl font-bold">Today operations</p>
                </div>
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">Healthy</span>
              </div>
              <div className="mt-5 space-y-3">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-300">
                    <CheckCircle2 className="h-4 w-4 text-cyan-300" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5 }} className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border border-white/80 bg-white/85 p-6 shadow-2xl shadow-slate-900/15 backdrop-blur-xl sm:p-8">
            <div className="mb-8">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">{eyebrow}</p>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-950">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{subtitle}</p>
            </div>
            {children}
            {footer && <div className="mt-6">{footer}</div>}
          </div>
        </motion.section>
      </main>
    </div>
  )
}

function PreviewMetric({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-white/80 bg-white/80 p-4 shadow-sm backdrop-blur">
      <Icon className="h-5 w-5 text-blue-600" />
      <p className="mt-4 text-2xl font-bold text-slate-950">{value}</p>
      <p className="text-xs font-medium text-slate-500">{label}</p>
    </div>
  )
}

export default AuthShell
