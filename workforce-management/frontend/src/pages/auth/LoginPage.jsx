import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useForm } from '../../hooks'
import authService from '../../services/authService'
import { useAuthStore } from '../../context/store'
import AuthShell from '../../components/auth/AuthShell'

const inputClass = 'w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10'

const demoAccounts = [
  ['Super Admin', 'superadmin@kavya.com', 'Super@123'],
  ['HR Admin', 'hr@kavya.com', 'Hr@12345'],
  ['Manager', 'manager@kavya.com', 'Manager@123'],
  ['Employee', 'employee@kavya.com', 'Demo@123'],
]

function LoginPage() {
  const navigate = useNavigate()
  const { setUser, setToken } = useAuthStore()
  const [rememberMe, setRememberMe] = useState(false)

  const { values, handleChange, handleSubmit, isSubmitting } = useForm(
    { email: '', password: '' },
    async (formData) => {
      try {
        const response = await authService.login(formData.email, formData.password)
        setUser(response.user)
        setToken(response.token)
        toast.success('Login successful!')
        navigate('/')
      } catch (error) {
        toast.error(error.response?.data?.message || 'Login failed')
      }
    }
  )

  const fillDemo = (email, password) => {
    handleChange({ target: { name: 'email', value: email } })
    handleChange({ target: { name: 'password', value: password } })
  }

  return (
    <AuthShell
      eyebrow="Secure login"
      title="Welcome back"
      subtitle="Access your AI-powered workforce command center."
      footer={
        <p className="text-center text-sm text-slate-600">
          Do not have an account?{' '}
          <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-700">
            Create one
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={values.password}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder="********"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600"
            />
            <span className="text-sm text-slate-600">Remember me</span>
          </label>
          <Link to="/forgot-password" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-900/15 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Demo access</p>
        <div className="grid gap-2">
          {demoAccounts.map(([role, email, password]) => (
            <button
              key={email}
              type="button"
              onClick={() => fillDemo(email, password)}
              className="rounded-lg bg-white px-3 py-2 text-left text-xs text-slate-600 shadow-sm hover:text-slate-950"
            >
              <span className="font-semibold text-slate-900">{role}</span> · {email}
            </button>
          ))}
        </div>
      </div>
    </AuthShell>
  )
}

export default LoginPage
