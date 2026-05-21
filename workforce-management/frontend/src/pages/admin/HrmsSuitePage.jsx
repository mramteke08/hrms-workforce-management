import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  BanknotesIcon,
  BriefcaseIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  ClockIcon,
  CubeIcon,
  DocumentTextIcon,
  LifebuoyIcon,
  PlusIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import hrmsService from '../../services/hrmsService'

const moduleCopy = {
  CORE_HR: {
    label: 'People',
    purpose: 'Employee master, documents, departments, reporting managers, joining and lifecycle records.',
    quickActions: ['Add employee', 'Verify documents', 'Update reporting', 'Export directory'],
  },
  SHIFT: {
    label: 'Shift',
    purpose: 'Roster planning, weekly offs, shift changes, handover coverage, and approvals.',
    quickActions: ['Create roster', 'Assign shift', 'Check gaps', 'Approve swap'],
  },
  ATTENDANCE_REGULARIZATION: {
    label: 'Attendance',
    purpose: 'Punch corrections, late marks, overtime, missing punches, and payroll-ready attendance locks.',
    quickActions: ['Review exceptions', 'Approve punch', 'Lock attendance', 'Export payroll input'],
  },
  LEAVE_POLICY: {
    label: 'Leave',
    purpose: 'Leave policies, balances, comp off, holidays, encashment, and approval queues.',
    quickActions: ['Configure policy', 'Approve leave', 'Update balance', 'Open planner'],
  },
  PAYROLL: {
    label: 'Payroll',
    purpose: 'Salary structure, monthly payroll, deductions, reimbursements, payslips, and bank files.',
    quickActions: ['Run validation', 'Process claims', 'Release payslips', 'Download bank file'],
  },
  RECRUITMENT: {
    label: 'Hiring',
    purpose: 'Job requisitions, candidates, interviews, offers, and joining conversion.',
    quickActions: ['Create job', 'Move candidate', 'Schedule interview', 'Release offer'],
  },
  ONBOARDING: {
    label: 'Onboarding',
    purpose: 'Joining checklist, documents, assets, induction, portal access, and probation setup.',
    quickActions: ['Start checklist', 'Send invite', 'Assign asset', 'Schedule induction'],
  },
  PERFORMANCE: {
    label: 'Performance',
    purpose: 'Goals, reviews, ratings, appraisals, increments, and manager calibration.',
    quickActions: ['Launch cycle', 'Review goals', 'Open calibration', 'Issue letters'],
  },
  EXPENSE: {
    label: 'Expense',
    purpose: 'Claims, reimbursements, travel, policy checks, approval flow, and payroll settlement.',
    quickActions: ['Review claim', 'Approve expense', 'Ask proof', 'Send to payroll'],
  },
  HELPDESK: {
    label: 'Helpdesk',
    purpose: 'Employee tickets, payroll questions, grievances, policy requests, SLAs, and escalations.',
    quickActions: ['Triage tickets', 'Assign owner', 'Reply employee', 'Escalate'],
  },
  ASSET: {
    label: 'Assets',
    purpose: 'Laptop, ID card, accessories, software licenses, handover, recovery, and audit trail.',
    quickActions: ['Issue asset', 'Acknowledge', 'Recover asset', 'Run audit'],
  },
  ENGAGEMENT: {
    label: 'Engagement',
    purpose: 'Announcements, surveys, pulse checks, recognition, and employee communication.',
    quickActions: ['Post update', 'Create survey', 'Review pulse', 'Recognize team'],
  },
  LETTER: {
    label: 'Letters',
    purpose: 'Offer, appointment, confirmation, increment, warning, experience, and relieving letters.',
    quickActions: ['Generate letter', 'Send approval', 'E-sign', 'Archive'],
  },
  COMPLIANCE: {
    label: 'Compliance',
    purpose: 'Policy acknowledgement, statutory due dates, audit evidence, and employee records.',
    quickActions: ['Track due date', 'Collect ack', 'Upload evidence', 'Export audit pack'],
  },
  TRAINING: {
    label: 'Training',
    purpose: 'Courses, nominations, induction sessions, attendance, certificates, and skill records.',
    quickActions: ['Create course', 'Nominate team', 'Mark attendance', 'Issue certificate'],
  },
  EXIT: {
    label: 'Exit',
    purpose: 'Resignation, notice period, clearance, asset return, final settlement, and relieving.',
    quickActions: ['Start exit', 'Collect clearance', 'Recover asset', 'Process FNF'],
  },
}

const moduleIcons = {
  CORE_HR: UserGroupIcon,
  SHIFT: CalendarDaysIcon,
  ATTENDANCE_REGULARIZATION: ClockIcon,
  LEAVE_POLICY: CalendarDaysIcon,
  PAYROLL: BanknotesIcon,
  RECRUITMENT: BriefcaseIcon,
  ONBOARDING: CheckCircleIcon,
  PERFORMANCE: ShieldCheckIcon,
  EXPENSE: BanknotesIcon,
  HELPDESK: LifebuoyIcon,
  ASSET: CubeIcon,
  LETTER: DocumentTextIcon,
  COMPLIANCE: ShieldCheckIcon,
}

const statuses = ['OPEN', 'IN_PROGRESS', 'PENDING_APPROVAL', 'APPROVED', 'COMPLETED', 'CLOSED']

function HrmsSuitePage() {
  const [modules, setModules] = useState([])
  const [selectedModule, setSelectedModule] = useState('CORE_HR')
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'OPEN',
    priority: 'Medium',
    dueDate: '',
    amount: '',
  })

  useEffect(() => {
    loadModules()
  }, [])

  useEffect(() => {
    loadRecords(selectedModule)
  }, [selectedModule])

  const selectedModuleInfo = useMemo(
    () => modules.find((module) => module.code === selectedModule),
    [modules, selectedModule]
  )

  const copy = moduleCopy[selectedModule] || moduleCopy.CORE_HR
  const pendingCount = modules.reduce((total, module) => total + Number(module.pendingApprovals || 0), 0)
  const totalRecords = modules.reduce((total, module) => total + Number(module.totalRecords || 0), 0)
  const activeRecords = records.filter((record) => !['COMPLETED', 'CLOSED'].includes(record.status)).length

  const loadModules = async () => {
    try {
      const data = await hrmsService.getModules()
      setModules(data)
      if (data.length > 0) setSelectedModule(data[0].code)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load HRMS modules')
    }
  }

  const loadRecords = async (module) => {
    try {
      setLoading(true)
      const data = await hrmsService.getRecords(module)
      setRecords(data)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load HRMS records')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.title.trim()) {
      toast.error('Title is required')
      return
    }

    try {
      setSaving(true)
      await hrmsService.createRecord({
        ...form,
        module: selectedModule,
        amount: form.amount ? Number(form.amount) : null,
        dueDate: form.dueDate || null,
      })
      toast.success('Workflow item added')
      setForm({ title: '', description: '', status: 'OPEN', priority: 'Medium', dueDate: '', amount: '' })
      await Promise.all([loadModules(), loadRecords(selectedModule)])
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save workflow')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-full bg-slate-100 p-4 text-slate-950 sm:p-6 lg:p-8">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-7xl space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">HRMS CONTROL ROOM</p>
              <h1 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">Daily HR operations made clear</h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
                One place for employees, attendance, leave, payroll, hiring, assets, letters, compliance, and helpdesk work.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:w-[420px]">
              <Metric label="Modules" value={modules.length || 0} />
              <Metric label="Records" value={totalRecords} />
              <Metric label="Approvals" value={pendingCount} />
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ['People', 'Profiles, documents, org chart'],
            ['Time', 'Attendance, shifts, leave'],
            ['Money', 'Payroll, claims, payslips'],
            ['Support', 'Tickets, assets, exits'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-bold text-slate-950">{title}</p>
              <p className="mt-2 text-xs leading-5 text-slate-500">{text}</p>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[320px_1fr]">
          <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="mb-3 px-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Modules</p>
            <div className="space-y-1">
              {modules.map((module) => {
                const Icon = moduleIcons[module.code] || DocumentTextIcon
                const active = selectedModule === module.code
                const itemCopy = moduleCopy[module.code] || { label: module.label }
                return (
                  <button
                    key={module.code}
                    onClick={() => setSelectedModule(module.code)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition ${
                      active ? 'bg-slate-950 text-white' : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="h-5 w-5 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{itemCopy.label || module.label}</p>
                      <p className={`text-xs ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                        {module.totalRecords} records · {module.pendingApprovals || 0} approvals
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </aside>

          <main className="space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-500">{selectedModuleInfo?.label || copy.label}</p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-950">{copy.label} workspace</h2>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{copy.purpose}</p>
                </div>
                <Metric label="Active items" value={activeRecords} />
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {copy.quickActions.map((action, index) => (
                  <button
                    key={action}
                    onClick={() => index === 0 && setForm((current) => ({ ...current, title: action }))}
                    className={`${index === 0 ? 'bg-slate-950 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'} rounded-lg px-3 py-3 text-sm font-bold shadow-sm hover:bg-white hover:text-slate-950`}
                  >
                    {action}
                  </button>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-1 gap-6 xl:grid-cols-[360px_1fr]">
              <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-white">
                    <PlusIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-950">Add workflow item</h3>
                    <p className="text-xs text-slate-500">Task, approval, employee case, claim, ticket, or letter.</p>
                  </div>
                </div>
                <div className="mt-5 space-y-4">
                  <Input name="title" value={form.title} onChange={handleChange} placeholder="Example: Verify Priya's bank details" />
                  <textarea name="description" value={form.description} onChange={handleChange} rows="3" className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-950" placeholder="What needs to happen?" />
                  <div className="grid grid-cols-2 gap-3">
                    <select name="status" value={form.status} onChange={handleChange} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-950">
                      {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                    </select>
                    <select name="priority" value={form.priority} onChange={handleChange} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-950">
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                      <option>Critical</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Input name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
                    <Input name="amount" type="number" value={form.amount} onChange={handleChange} placeholder="Amount" />
                  </div>
                  <button disabled={saving} className="w-full rounded-lg bg-slate-950 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800 disabled:opacity-60">
                    {saving ? 'Saving...' : 'Save workflow'}
                  </button>
                </div>
              </form>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 p-5">
                  <h3 className="font-bold text-slate-950">Live work queue</h3>
                  <p className="mt-1 text-sm text-slate-500">Clear status, priority, dates, and money values for this module.</p>
                </div>
                {loading ? (
                  <p className="p-6 text-sm text-slate-500">Loading records...</p>
                ) : (
                  <div className="divide-y divide-slate-200">
                    {records.map((record) => (
                      <div key={record.id} className="grid gap-3 p-5 lg:grid-cols-[1fr_130px_120px] lg:items-center">
                        <div>
                          <p className="font-bold text-slate-950">{record.title}</p>
                          <p className="mt-1 text-sm leading-6 text-slate-600">{record.description || 'No description added'}</p>
                          <p className="mt-2 text-xs text-slate-400">Due: {record.dueDate || 'Not set'} · Amount: {record.amount ?? 'N/A'}</p>
                        </div>
                        <span className="w-fit rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-600">{record.status}</span>
                        <span className="w-fit rounded-lg bg-slate-950 px-3 py-1 text-xs font-bold text-white">{record.priority || 'Medium'}</span>
                      </div>
                    ))}
                    {records.length === 0 && <p className="p-8 text-center text-sm text-slate-500">No records yet for this module</p>}
                  </div>
                )}
              </div>
            </section>
          </main>
        </section>
      </motion.div>
    </div>
  )
}

function Metric({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
    </div>
  )
}

function Input({ name, value, onChange, type = 'text', placeholder = '' }) {
  return (
    <input
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-950 placeholder:text-slate-400"
      placeholder={placeholder}
    />
  )
}

export default HrmsSuitePage
