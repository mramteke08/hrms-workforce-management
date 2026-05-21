import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuth } from './hooks'
import MainLayout from './components/layout/MainLayout'

// Pages
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'
import LandingPage from './pages/landing/LandingPage'
import EmployeeDashboard from './pages/dashboard/EmployeeDashboard'
import AdminDashboard from './pages/dashboard/AdminDashboard'
import AttendancePage from './pages/attendance/AttendancePage'
import CalendarPage from './pages/calendar/CalendarPage'
import LeavePage from './pages/leave/LeavePage'
import ReportsPage from './pages/reports/ReportsPage'
import EmployeeManagementPage from './pages/admin/EmployeeManagementPage'
import HrmsSuitePage from './pages/admin/HrmsSuitePage'
import ProfilePage from './pages/profile/ProfilePage'
import NotificationsPage from './pages/notifications/NotificationsPage'
import SettingsPage from './pages/settings/SettingsPage'
import NotFoundPage from './pages/NotFoundPage'
import RolePage from './pages/hrms/RolePage'
import { allRolePages, getDefaultPathForRole } from './data/hrmsPages'
import { isAdminRole, isLeadershipRole } from './utils/roles'

const DashboardRoute = () => {
  const { user } = useAuth()
  return <Navigate to={getDefaultPathForRole(user?.role)} replace />
}

const requiredRoleForPage = (path) => {
  if (path.startsWith('/super-admin')) return 'SUPER_ADMIN'
  if (path.startsWith('/hr')) return 'ADMIN'
  if (path.startsWith('/manager')) return 'MANAGER'
  if (path.startsWith('/employee')) return 'EMPLOYEE'
  return null
}

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (requiredRole === 'ADMIN' && !isAdminRole(user?.role)) {
    return <Navigate to="/" replace />
  }

  if (requiredRole === 'LEADERSHIP' && !isLeadershipRole(user?.role)) {
    return <Navigate to="/" replace />
  }

  if (requiredRole && !['ADMIN', 'LEADERSHIP'].includes(requiredRole) && user?.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}

function App() {
  const { isAuthenticated } = useAuth()

  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/" replace />} />
          <Route path="/register" element={!isAuthenticated ? <RegisterPage /> : <Navigate to="/" replace />} />
          <Route path="/home" element={<LandingPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password/:token" element={<ResetPasswordPage />} />

          {/* Protected Routes */}
          <Route
            path="/"
            element={!isAuthenticated ? <LandingPage /> : (
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            )}
          >
            <Route index element={<DashboardRoute />} />
            <Route path="dashboard" element={<DashboardRoute />} />
            {allRolePages.map((page) => (
              <Route
                key={page.path}
                path={page.path.replace(/^\//, '')}
                element={
                  <ProtectedRoute requiredRole={requiredRoleForPage(page.path)}>
                    <RolePage pageKey={page.key} />
                  </ProtectedRoute>
                }
              />
            ))}
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="leave" element={<LeavePage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route
              path="admin/dashboard"
              element={
                <ProtectedRoute requiredRole="LEADERSHIP">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/employees"
              element={
                <ProtectedRoute requiredRole="LEADERSHIP">
                  <EmployeeManagementPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/hrms"
              element={
                <ProtectedRoute requiredRole="LEADERSHIP">
                  <HrmsSuitePage />
                </ProtectedRoute>
              }
            />
          </Route>

          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            {/* Employee Routes */}
            <Route index element={<DashboardRoute />} />
            <Route path="dashboard" element={<DashboardRoute />} />
            {allRolePages.map((page) => (
              <Route
                key={`app-${page.path}`}
                path={page.path.replace(/^\//, '')}
                element={
                  <ProtectedRoute requiredRole={requiredRoleForPage(page.path)}>
                    <RolePage pageKey={page.key} />
                  </ProtectedRoute>
                }
              />
            ))}
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="leave" element={<LeavePage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />

            {/* Admin Routes */}
            <Route
              path="admin/dashboard"
              element={
                <ProtectedRoute requiredRole="LEADERSHIP">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/employees"
              element={
                <ProtectedRoute requiredRole="LEADERSHIP">
                  <EmployeeManagementPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/hrms"
              element={
                <ProtectedRoute requiredRole="LEADERSHIP">
                  <HrmsSuitePage />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* 404 Page */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>

      {/* Toast Notifications */}
      <Toaster position="top-right" reverseOrder={false} />
    </>
  )
}

export default App
