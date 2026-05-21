import { motion } from 'framer-motion'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'

const events = [
  { title: 'Present', date: '2026-05-18', backgroundColor: '#10b981', borderColor: '#10b981' },
  { title: 'Late Login', date: '2026-05-19', backgroundColor: '#f59e0b', borderColor: '#f59e0b' },
  { title: 'Present', date: '2026-05-20', backgroundColor: '#10b981', borderColor: '#10b981' },
  { title: 'Working', date: '2026-05-21', backgroundColor: '#4FC3F7', borderColor: '#4FC3F7' },
  { title: 'WFH', date: '2026-05-22', backgroundColor: '#1976D2', borderColor: '#1976D2' },
  { title: 'Holiday', date: '2026-05-25', backgroundColor: '#64748b', borderColor: '#64748b' },
]

function CalendarPage() {
  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-4xl font-bold text-white mb-2">Attendance Calendar</h1>
        <p className="text-slate-400">Monthly view with present, leave, WFH, late, and holiday indicators.</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
        <section className="calendar-shell rounded-xl border border-slate-700/60 bg-slate-900/70 p-5 shadow-soft-lg backdrop-blur">
          <FullCalendar
            plugins={[dayGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            initialDate="2026-05-21"
            height="auto"
            events={events}
            headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth' }}
          />
        </section>
        <aside className="rounded-xl border border-slate-700/60 bg-white/[0.06] p-6 shadow-soft-lg backdrop-blur">
          <h2 className="text-lg font-semibold text-white">Legend</h2>
          <div className="mt-5 space-y-3">
            {[
              ['bg-emerald-500', 'Present'],
              ['bg-amber-500', 'Late login'],
              ['bg-blue-500', 'Work from home'],
              ['bg-slate-500', 'Holiday'],
              ['bg-red-500', 'Absent'],
            ].map(([color, label]) => (
              <div key={label} className="flex items-center gap-3 text-sm text-slate-300">
                <span className={`h-3 w-3 rounded-full ${color}`} />
                {label}
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-lg bg-slate-800/70 p-4">
            <p className="text-sm text-slate-400">Selected date insight</p>
            <p className="mt-2 text-white">May 21, 2026: currently working, punch-in recorded at 09:06 AM.</p>
          </div>
        </aside>
      </motion.div>
    </div>
  )
}

export default CalendarPage
