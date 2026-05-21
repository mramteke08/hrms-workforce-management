import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useUiStore, useAuthStore } from '../../context/store'
import {
  Bars3Icon,
  XMarkIcon,
  AcademicCapIcon,
  BanknotesIcon,
  BuildingOffice2Icon,
  CalendarIcon,
  DocumentTextIcon,
  ClockIcon,
  UserGroupIcon,
  CogIcon,
  BellIcon,
  UserCircleIcon,
  ArrowLeftOnRectangleIcon,
  ChartBarIcon,
  CubeIcon,
  LifebuoyIcon,
  LockClosedIcon,
  ShieldCheckIcon,
  Squares2X2Icon,
} from '@heroicons/react/24/outline'
import { roleLabel } from '../../utils/roles'
import { getGroupsForRole } from '../../data/hrmsPages'

const iconMap = {
  academic: AcademicCapIcon,
  banknotes: BanknotesIcon,
  building: BuildingOffice2Icon,
  calendar: CalendarIcon,
  chart: ChartBarIcon,
  clock: ClockIcon,
  clipboard: DocumentTextIcon,
  cube: CubeIcon,
  dashboard: ChartBarIcon,
  document: DocumentTextIcon,
  lifebuoy: LifebuoyIcon,
  lock: LockClosedIcon,
  logout: ArrowLeftOnRectangleIcon,
  settings: CogIcon,
  shield: ShieldCheckIcon,
  users: UserGroupIcon,
}

function Sidebar() {
  const location = useLocation()
  const { sidebarOpen, toggleSidebar } = useUiStore()
  const { user, logout } = useAuthStore()
  const pageGroups = getGroupsForRole(user?.role)

  const bottomMenuItems = [
    { label: 'Profile', icon: UserCircleIcon, href: '/profile' },
    { label: 'Notifications', icon: BellIcon, href: '/notifications' },
    { label: 'Settings', icon: CogIcon, href: '/settings' },
  ]

  const isActiveLink = (href) => location.pathname === href

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg hover:bg-slate-700 transition-colors"
      >
        {sidebarOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -256 }}
        animate={{ x: sidebarOpen ? 0 : -256 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed left-0 top-0 z-40 flex h-screen w-72 flex-col border-r border-slate-200 bg-white shadow-xl shadow-slate-200/70 lg:relative lg:z-auto"
      >
        {/* Logo Section */}
        <div className="border-b border-slate-200 p-6">
          <div className="flex h-12 items-center justify-center rounded-lg bg-slate-950 text-white">
            <span className="text-lg font-bold text-white">KIPL</span>
          </div>
          <p className="mt-2 text-center text-xs font-semibold text-slate-500">Kavya HRMS</p>
        </div>

        {/* Main Menu */}
        <nav className="flex-1 overflow-y-auto px-4 py-5">
          {pageGroups.map((group) => (
            <div key={group.title} className="mb-5">
              <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">{group.title}</p>
              <div className="space-y-1">
                {group.pages.map((item) => {
                  const Icon = iconMap[item.icon] || Squares2X2Icon
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`relative flex items-center space-x-3 rounded-lg px-3 py-2.5 transition-all duration-200 ${
                        isActiveLink(item.path)
                          ? 'bg-slate-950 text-white shadow-sm'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                      }`}
                    >
                      <Icon className="h-5 w-5 flex-shrink-0" />
                      <span className="text-sm font-semibold">{item.label}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Menu */}
        <div className="space-y-2 border-t border-slate-200 p-4">
          {bottomMenuItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`flex items-center space-x-3 px-4 py-2 rounded-lg transition-all duration-200 text-sm ${
                isActiveLink(item.href)
                  ? 'bg-slate-950 text-white'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-950'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}

          {/* Logout Button */}
          <button
            onClick={() => {
              logout()
              window.location.href = '/login'
            }}
            className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-all duration-200 text-sm"
          >
            <ArrowLeftOnRectangleIcon className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium">Logout</span>
          </button>
        </div>

        {/* User Info */}
        <div className="border-t border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.charAt(0) || 'K'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-950 truncate">{user?.name || 'User'}</p>
              <p className="truncate text-xs text-slate-500">{roleLabel(user?.role)}</p>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={toggleSidebar}
        />
      )}
    </>
  )
}

export default Sidebar
