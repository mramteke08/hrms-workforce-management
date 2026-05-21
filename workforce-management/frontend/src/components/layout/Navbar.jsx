import { useAuth } from '../../hooks'
import { BellIcon, MoonIcon, SunIcon } from '@heroicons/react/24/outline'
import { useUiStore } from '../../context/store'
import { Link } from 'react-router-dom'
import CommandPalette from '../common/CommandPalette'
import { roleLabel } from '../../utils/roles'

function Navbar() {
  const { user } = useAuth()
  const { darkMode, toggleDarkMode } = useUiStore()

  return (
    <nav className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/90 px-6 py-4 backdrop-blur-xl">
      <div>
        <h1 className="text-xl font-bold text-slate-950">Kavya HRMS</h1>
        <p className="mt-1 text-xs font-medium text-slate-500">
          Welcome back, {user?.name?.split(' ')[0]} · {roleLabel(user?.role)}
        </p>
      </div>

      <div className="flex items-center space-x-4">
        <CommandPalette />

        <Link to="/notifications" className="relative rounded-lg p-2 transition-colors hover:bg-slate-100">
          <BellIcon className="h-6 w-6 text-slate-500 hover:text-slate-950" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500"></span>
        </Link>

        <button onClick={toggleDarkMode} className="rounded-lg p-2 transition-colors hover:bg-slate-100">
          {darkMode ? (
            <SunIcon className="h-6 w-6 text-slate-500 hover:text-slate-950" />
          ) : (
            <MoonIcon className="h-6 w-6 text-slate-500 hover:text-slate-950" />
          )}
        </button>

        <Link to="/profile" className="flex items-center space-x-2 border-l border-slate-200 pl-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white">
            {user?.name?.charAt(0) || 'K'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-950">{user?.name}</p>
            <p className="text-xs text-slate-500">{roleLabel(user?.role)}</p>
          </div>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
