import { useState } from 'react'
import toast from 'react-hot-toast'
import { useForm } from '../../hooks'
import authService from '../../services/authService'
import AuthShell from '../../components/auth/AuthShell'

const inputClass = 'w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10'

function ForgotPasswordPage() {
  const [emailSent, setEmailSent] = useState(false)

  const { values, handleChange, handleSubmit, isSubmitting } = useForm(
    { email: '' },
    async (formData) => {
      try {
        await authService.forgotPassword(formData.email)
        setEmailSent(true)
        toast.success('Recovery email sent!')
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to send recovery email')
      }
    }
  )

  return (
    <AuthShell eyebrow="Account recovery" title="Reset your password" subtitle="Enter your email and we will send recovery instructions.">
      {!emailSent ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <input type="email" name="email" value={values.email} onChange={handleChange} required className={inputClass} placeholder="you@example.com" />
          <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-900/15 disabled:opacity-50">
            {isSubmitting ? 'Sending...' : 'Send Recovery Email'}
          </button>
        </form>
      ) : (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-700">
          Check your email for recovery instructions. The link will expire in 24 hours.
        </div>
      )}
    </AuthShell>
  )
}

export default ForgotPasswordPage
