import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useForm } from '../../hooks'
import authService from '../../services/authService'
import AuthShell from '../../components/auth/AuthShell'

const inputClass = 'w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10'

function ResetPasswordPage() {
  const { token } = useParams()
  const navigate = useNavigate()

  const { values, handleChange, handleSubmit, isSubmitting } = useForm(
    { password: '', confirmPassword: '' },
    async (formData) => {
      if (formData.password !== formData.confirmPassword) {
        toast.error('Passwords do not match')
        return
      }

      try {
        await authService.resetPassword(token, formData.password)
        toast.success('Password reset successfully!')
        navigate('/login')
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to reset password')
      }
    }
  )

  return (
    <AuthShell eyebrow="New credentials" title="Set new password" subtitle="Create a secure password for your workforce account.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="password" name="password" value={values.password} onChange={handleChange} required className={inputClass} placeholder="New password" />
        <input type="password" name="confirmPassword" value={values.confirmPassword} onChange={handleChange} required className={inputClass} placeholder="Confirm password" />
        <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-900/15 disabled:opacity-50">
          {isSubmitting ? 'Resetting...' : 'Reset Password'}
        </button>
      </form>
    </AuthShell>
  )
}

export default ResetPasswordPage
