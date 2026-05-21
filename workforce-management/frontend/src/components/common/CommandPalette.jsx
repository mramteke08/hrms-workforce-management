import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BarChart3, Bot, CalendarDays, Command, FileText, Search, Settings, Users } from 'lucide-react'
import { allRolePages } from '../../data/hrmsPages'

const actions = [
  ...allRolePages.map((page) => ({ label: page.label, path: page.path, icon: page.icon === 'users' ? Users : page.icon === 'calendar' || page.icon === 'clock' ? CalendarDays : page.icon === 'document' ? FileText : page.icon === 'dashboard' ? BarChart3 : Bot })),
  { label: 'Settings', path: '/settings', icon: Settings },
]

function CommandPalette() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((current) => !current)
      }
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const filteredActions = actions.filter((action) => action.label.toLowerCase().includes(query.toLowerCase()))

  const runAction = (path) => {
    navigate(path)
    setOpen(false)
    setQuery('')
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-500 hover:border-slate-300 hover:bg-white hover:text-slate-950 md:flex"
      >
        <Search className="h-4 w-4" />
        Search
        <span className="ml-4 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-500">Ctrl K</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-slate-950/30 p-4 backdrop-blur-sm"
            onMouseDown={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="mx-auto mt-24 max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
                <Command className="h-5 w-5 text-slate-500" />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:shadow-none"
                  placeholder="Search pages, modules, reports..."
                />
              </div>
              <div className="max-h-80 overflow-y-auto p-2">
                {filteredActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <button
                      key={action.path}
                      onClick={() => runAction(action.path)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                    >
                      <Icon className="h-4 w-4 text-slate-500" />
                      {action.label}
                    </button>
                  )
                })}
                {filteredActions.length === 0 && <p className="px-3 py-8 text-center text-sm text-slate-500">No results found</p>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default CommandPalette
