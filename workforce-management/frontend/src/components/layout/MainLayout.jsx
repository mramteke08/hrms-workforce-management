import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import { useUiStore } from '../../context/store'

function MainLayout() {
  const { sidebarOpen } = useUiStore()

  return (
    <div className="flex h-screen bg-slate-100 text-slate-950">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main
          className={`flex-1 overflow-auto transition-all duration-300 ${sidebarOpen ? 'ml-0' : 'ml-0'}`}
        >
          <div className="min-h-full bg-slate-100">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default MainLayout
