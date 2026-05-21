import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useForm } from '../../hooks'
import authService from '../../services/authService'
import AuthShell from '../../components/auth/AuthShell'

const inputClass = 'w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10'

function RegisterPage() {
  const navigate = useNavigate()

  const { values, handleChange, handleSubmit, isSubmitting } = useForm(
    { name: '', email: '', password: '', confirmPassword: '', phone: '', department: '' },
    async (formData) => {
      if (formData.password !== formData.confirmPassword) {
        toast.error('Passwords do not match')
        return
      }

      try {
        await authService.register({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          department: formData.department,
        })
        toast.success('Registration successful! Please log in.')
        navigate('/login')
      } catch (error) {
        toast.error(error.response?.data?.message || 'Registration failed')
      }
    }
  )

  return (
    <AuthShell
      eyebrow="Create workspace"
      title="Start your HRMS journey"
      subtitle="Create an employee account and join the workforce platform."
      footer={
        <p className="text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" value={values.name} onChange={handleChange} required className={inputClass} placeholder="Full name" />
        <input type="email" name="email" value={values.email} onChange={handleChange} required className={inputClass} placeholder="Work email" />
        <input type="tel" name="phone" value={values.phone} onChange={handleChange} className={inputClass} placeholder="Phone number" />
        <select name="department" value={values.department} onChange={handleChange} className={inputClass}>
          <option value="">Select department</option>
          <option value="Engineering">Engineering</option>
          <option value="Sales">Sales</option>
          <option value="Marketing">Marketing</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
        </select>
        <div className="grid gap-4 sm:grid-cols-2">
          <input type="password" name="password" value={values.password} onChange={handleChange} required className={inputClass} placeholder="Password" />
          <input type="password" name="confirmPassword" value={values.confirmPassword} onChange={handleChange} required className={inputClass} placeholder="Confirm password" />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-900/15 transition hover:-translate-y-0.5 disabled:opacity-50"
        >
          {isSubmitting ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>
    </AuthShell>
  )
}

export default RegisterPage
