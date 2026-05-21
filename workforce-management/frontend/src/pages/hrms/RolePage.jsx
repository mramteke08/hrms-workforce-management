import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import {
  AcademicCapIcon,
  BanknotesIcon,
  BuildingOffice2Icon,
  ChartBarIcon,
  CheckCircleIcon,
  ClockIcon,
  Cog6ToothIcon,
  CubeIcon,
  DocumentArrowDownIcon,
  DocumentTextIcon,
  EyeIcon,
  LifebuoyIcon,
  LockClosedIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  PlayIcon,
  PlusIcon,
  StopIcon,
  ShieldCheckIcon,
  TrashIcon,
  UserGroupIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { fallbackPage, pageContent } from '../../data/hrmsPages'
import attendanceService from '../../services/attendanceService'

const iconMap = {
  academic: AcademicCapIcon,
  banknotes: BanknotesIcon,
  building: BuildingOffice2Icon,
  calendar: ClockIcon,
  chart: ChartBarIcon,
  clock: ClockIcon,
  clipboard: DocumentTextIcon,
  cube: CubeIcon,
  dashboard: ChartBarIcon,
  document: DocumentTextIcon,
  lifebuoy: LifebuoyIcon,
  lock: LockClosedIcon,
  settings: Cog6ToothIcon,
  shield: ShieldCheckIcon,
  users: UserGroupIcon,
}

const statuses = ['Open', 'Pending', 'Review', 'Approved', 'Rejected', 'Ready', 'Active', 'Completed', 'Closed', 'High', 'Medium', 'Low']

const roleBehaviors = {
  'SUPER ADMIN': {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canChangeStatus: true,
    addLabel: 'Add Record',
    formTitle: 'Platform Record',
    rowMode: 'admin',
  },
  'HR ADMIN': {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canChangeStatus: true,
    addLabel: 'Add HR Record',
    formTitle: 'HR Record',
    rowMode: 'admin',
  },
  MANAGER: {
    canCreate: true,
    canEdit: true,
    canDelete: false,
    canChangeStatus: false,
    addLabel: 'Add Team Note',
    formTitle: 'Team Note',
    rowMode: 'approval',
  },
  EMPLOYEE: {
    canCreate: true,
    canEdit: false,
    canDelete: false,
    canChangeStatus: false,
    addLabel: 'Raise Request',
    formTitle: 'Self-Service Request',
    rowMode: 'self',
  },
}

const employeeActionByPage = {
  'my-attendance': { label: 'Regularize', status: 'Pending' },
  'my-leave': { label: 'Apply', status: 'Pending' },
  payslips: { label: 'Download', status: 'Ready' },
  documents: { label: 'Acknowledge', status: 'Completed' },
  helpdesk: { label: 'Follow Up', status: 'Open' },
  'my-assets': { label: 'Acknowledge', status: 'Active' },
  'my-training': { label: 'Complete', status: 'Completed' },
  holidays: { label: 'Plan Leave', status: 'Pending' },
}

const getBehavior = (page, pageKey) => {
  const behavior = roleBehaviors[page.eyebrow] || roleBehaviors.EMPLOYEE
  if (page.eyebrow !== 'EMPLOYEE') return behavior
  return {
    ...behavior,
    addLabel: employeeActionByPage[pageKey]?.label || behavior.addLabel,
  }
}

const createInitialRecords = (rows) =>
  rows.map(([name, detail, status], index) => ({
    id: `${Date.now()}-${index}`,
    name,
    detail,
    status,
    owner: index % 2 === 0 ? 'HR Team' : 'Manager',
    dueDate: '',
    notes: '',
    createdAt: new Date().toISOString(),
  }))

const emptyForm = {
  name: '',
  detail: '',
  status: 'Open',
  owner: '',
  dueDate: '',
  notes: '',
}

const overviewPages = ['super-overview', 'hr-overview', 'manager-overview', 'employee-overview']

const dashboardConfig = {
  'super-overview': {
    title: 'Platform Command Center',
    focus: 'Security, tenants, access, billing, and system health',
    actions: ['Create Company', 'Review Permissions', 'Export Audit', 'Check Integrations'],
    columns: [
      { title: 'Security Watch', items: ['2FA pending for 8 users', 'Payroll export reviewed', 'No policy breach today'] },
      { title: 'Tenant Health', items: ['Kavya Infoweb live', 'KIPL Services setup pending', 'Storage usage 72%'] },
      { title: 'Business Control', items: ['250 seats licensed', '64 days to renewal', '8 integrations connected'] },
    ],
  },
  'hr-overview': {
    title: 'HR Operations Cockpit',
    focus: 'Hiring, onboarding, attendance, payroll, letters, compliance, and employee support',
    actions: ['Add Employee', 'Run Payroll Check', 'Create Letter', 'Open Helpdesk'],
    columns: [
      { title: 'Today HR Queue', items: ['3 joiners this week', '8 attendance exceptions', '5 letters pending'] },
      { title: 'People Ops', items: ['9 new joiners this month', '21 documents due', '14 tax proofs pending'] },
      { title: 'Payroll Ready', items: ['91% payroll readiness', '12 claims to process', 'Bank file pending'] },
    ],
  },
  'manager-overview': {
    title: 'Manager Desk',
    focus: 'Team availability, approvals, leave planning, reviews, and delivery readiness',
    actions: ['Approve Requests', 'Add Team Note', 'View Leave Plan', 'Start Reviews'],
    columns: [
      { title: 'Approval Inbox', items: ['3 leave requests', '2 punch corrections', '2 expense claims'] },
      { title: 'Team Availability', items: ['11 present today', '2 WFH approved', '1 leave planned'] },
      { title: 'Performance', items: ['4 reviews due', '82% goals approved', '9 one-on-ones logged'] },
    ],
  },
  'employee-overview': {
    title: 'My Self-Service Desk',
    focus: 'Punch, leave, payslips, documents, helpdesk, assets, and learning',
    actions: ['Apply Leave', 'Raise Ticket', 'Download Payslip', 'Acknowledge Policy'],
    columns: [
      { title: 'My Day', items: ['Punch controls active', 'Attendance score 94%', '1 pending leave request'] },
      { title: 'My Documents', items: ['April payslip ready', 'Address proof pending', '3 policies to acknowledge'] },
      { title: 'My Growth', items: ['2 trainings assigned', '5 certificates available', '1 course due soon'] },
    ],
  },
}

function RolePage({ pageKey }) {
  const page = pageContent[pageKey] || fallbackPage
  const storageKey = `kipl-role-page-${pageKey}`
  const workKey = `kipl-role-page-work-${pageKey}`
  const [records, setRecords] = useState([])
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedRecord, setSelectedRecord] = useState(null)
  const [formOpen, setFormOpen] = useState(false)
  const [editingRecord, setEditingRecord] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [completedWork, setCompletedWork] = useState([])
  const showPunchControls = ['employee-overview', 'my-attendance'].includes(pageKey)
  const behavior = getBehavior(page, pageKey)
  const isOverviewDashboard = overviewPages.includes(pageKey)

  useEffect(() => {
    const savedRecords = localStorage.getItem(storageKey)
    const savedWork = localStorage.getItem(workKey)
    setRecords(savedRecords ? JSON.parse(savedRecords) : createInitialRecords(page.rows))
    setCompletedWork(savedWork ? JSON.parse(savedWork) : [])
  }, [pageKey])

  useEffect(() => {
    if (records.length) {
      localStorage.setItem(storageKey, JSON.stringify(records))
    }
  }, [records, storageKey])

  useEffect(() => {
    localStorage.setItem(workKey, JSON.stringify(completedWork))
  }, [completedWork, workKey])

  const visibleRecords = useMemo(() => {
    const search = query.trim().toLowerCase()
    return records.filter((record) => {
      const matchesSearch = [record.name, record.detail, record.owner, record.status]
        .join(' ')
        .toLowerCase()
        .includes(search)
      const matchesStatus = statusFilter === 'All' || record.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [records, query, statusFilter])

  const availableStatuses = useMemo(() => {
    const recordStatuses = records.map((record) => record.status)
    return ['All', ...Array.from(new Set([...recordStatuses, ...statuses]))]
  }, [records])

  const openCreate = () => {
    setEditingRecord(null)
    setForm(emptyForm)
    setFormOpen(true)
  }

  const openEdit = (record) => {
    setEditingRecord(record)
    setForm({
      name: record.name,
      detail: record.detail,
      status: record.status,
      owner: record.owner || '',
      dueDate: record.dueDate || '',
      notes: record.notes || '',
    })
    setFormOpen(true)
  }

  const saveRecord = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.detail.trim()) {
      toast.error('Name and details are required')
      return
    }

    if (editingRecord) {
      setRecords((current) =>
        current.map((record) =>
          record.id === editingRecord.id
            ? { ...record, ...form, updatedAt: new Date().toISOString() }
            : record
        )
      )
      toast.success('Record updated')
    } else {
      setRecords((current) => [
        {
          id: `${Date.now()}`,
          ...form,
          createdAt: new Date().toISOString(),
        },
        ...current,
      ])
      toast.success('Record added')
    }

    setFormOpen(false)
    setEditingRecord(null)
    setForm(emptyForm)
  }

  const deleteRecord = (recordId) => {
    setRecords((current) => current.filter((record) => record.id !== recordId))
    if (selectedRecord?.id === recordId) {
      setSelectedRecord(null)
    }
    toast.success('Record deleted')
  }

  const updateStatus = (recordId, status) => {
    setRecords((current) =>
      current.map((record) =>
        record.id === recordId ? { ...record, status, updatedAt: new Date().toISOString() } : record
      )
    )
    toast.success('Status updated')
  }

  const toggleWork = (item) => {
    setCompletedWork((current) =>
      current.includes(item) ? current.filter((value) => value !== item) : [...current, item]
    )
  }

  const exportCsv = () => {
    const header = ['Name', 'Details', 'Status', 'Owner', 'Due Date', 'Notes']
    const body = visibleRecords.map((record) => [
      record.name,
      record.detail,
      record.status,
      record.owner || '',
      record.dueDate || '',
      record.notes || '',
    ])
    const csv = [header, ...body]
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(','))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${page.title.toLowerCase().replaceAll(' ', '-')}.csv`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    toast.success('CSV exported')
  }

  const resetRecords = () => {
    setRecords(createInitialRecords(page.rows))
    setCompletedWork([])
    setSelectedRecord(null)
    toast.success('Page reset')
  }

  return (
    <div className="min-h-full bg-slate-100 p-4 text-slate-950 sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-7xl space-y-6"
      >
        {isOverviewDashboard ? (
          <RoleDashboard
            page={page}
            pageKey={pageKey}
            records={records}
            completedWork={completedWork}
            onCreate={openCreate}
            onExport={exportCsv}
            onDetails={(record) => setSelectedRecord(record)}
            onWorkToggle={toggleWork}
            onStatus={updateStatus}
          />
        ) : (
          <>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{page.eyebrow}</p>
              <h1 className="mt-3 text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">{page.title}</h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{page.subtitle}</p>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:w-[390px]">
              <button onClick={() => setSelectedRecord(visibleRecords[0] || null)} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:border-slate-300 hover:bg-white">
                <EyeIcon className="mx-auto h-5 w-5" />
              </button>
              <button onClick={exportCsv} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:border-slate-300 hover:bg-white">
                <DocumentArrowDownIcon className="mx-auto h-5 w-5" />
              </button>
              {behavior.canCreate && (
                <button onClick={openCreate} className="rounded-lg bg-slate-950 px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-800" title={behavior.addLabel}>
                  <PlusIcon className="mx-auto h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {page.stats.map(([label, value, hint]) => (
            <div key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-slate-500">{label}</p>
              <p className="mt-3 text-3xl font-bold text-slate-950">{value}</p>
              <p className="mt-2 text-xs font-medium text-slate-500">{hint}</p>
            </div>
          ))}
        </section>

        {showPunchControls && <PunchPanel />}

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-white">
                <CheckCircleIcon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-950">Work Queue</h2>
                <p className="text-sm text-slate-500">{completedWork.length}/{page.work.length} completed</p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {page.work.map((item, index) => {
                const done = completedWork.includes(item)
                return (
                  <button key={item} onClick={() => toggleWork(item)} className="flex w-full gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-left hover:bg-white">
                    <span className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md text-xs font-bold shadow-sm ${done ? 'bg-slate-950 text-white' : 'bg-white text-slate-600'}`}>
                      {done ? '✓' : index + 1}
                    </span>
                    <p className={`text-sm font-medium leading-6 ${done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{item}</p>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-5 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">{page.tableTitle}</h2>
                  <p className="mt-1 text-sm text-slate-500">{visibleRecords.length} records available</p>
                </div>
                <button onClick={resetRecords} className="w-fit rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                  Reset
                </button>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-[1fr_190px]">
                <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                  <MagnifyingGlassIcon className="h-4 w-4 text-slate-400" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:shadow-none"
                    placeholder="Search records"
                  />
                </label>
                <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700">
                  {availableStatuses.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="divide-y divide-slate-200">
              {visibleRecords.map((record) => (
                <div key={record.id} className="grid gap-3 p-4 xl:grid-cols-[160px_1fr_150px_160px] xl:items-center sm:px-6">
                  <p className="text-sm font-bold text-slate-950">{record.name}</p>
                  <div>
                    <p className="text-sm text-slate-600">{record.detail}</p>
                    <p className="mt-1 text-xs text-slate-400">Owner: {record.owner || 'Unassigned'}{record.dueDate ? ` · Due: ${record.dueDate}` : ''}</p>
                  </div>
                  {behavior.canChangeStatus ? (
                    <select value={record.status} onChange={(event) => updateStatus(record.id, event.target.value)} className="w-fit rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-600">
                      {statuses.map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  ) : (
                    <span className="w-fit rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-600">{record.status}</span>
                  )}
                  <RowActions
                    behavior={behavior}
                    pageKey={pageKey}
                    record={record}
                    onDetails={() => setSelectedRecord(record)}
                    onEdit={() => openEdit(record)}
                    onDelete={() => deleteRecord(record.id)}
                    onStatus={(status) => updateStatus(record.id, status)}
                  />
                </div>
              ))}
              {visibleRecords.length === 0 && (
                <p className="p-8 text-center text-sm text-slate-500">No records found</p>
              )}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-4 lg:grid-cols-6">
          {['dashboard', 'users', 'clock', 'banknotes', 'document', 'shield'].map((icon) => {
            const Icon = iconMap[icon]
            return (
              <div key={icon} className="flex h-24 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">
                <Icon className="h-7 w-7 text-slate-600" />
              </div>
            )
          })}
        </section>
          </>
        )}
      </motion.div>

      {selectedRecord && (
        <Modal title="Record Details" onClose={() => setSelectedRecord(null)}>
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Name</p>
              <p className="mt-1 text-lg font-bold text-slate-950">{selectedRecord.name}</p>
            </div>
            <Info label="Details" value={selectedRecord.detail} />
            <Info label="Status" value={selectedRecord.status} />
            <Info label="Owner" value={selectedRecord.owner || 'Unassigned'} />
            <Info label="Due Date" value={selectedRecord.dueDate || 'Not set'} />
            <Info label="Notes" value={selectedRecord.notes || 'No notes added'} />
            {behavior.canEdit && (
              <button onClick={() => openEdit(selectedRecord)} className="w-full rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">
                Edit Record
              </button>
            )}
          </div>
        </Modal>
      )}

      {formOpen && (
        <Modal title={editingRecord ? `Edit ${behavior.formTitle}` : behavior.addLabel} onClose={() => setFormOpen(false)}>
          <form onSubmit={saveRecord} className="space-y-4">
            <Input label="Name" value={form.name} onChange={(value) => setForm((current) => ({ ...current, name: value }))} />
            <Input label="Details" value={form.detail} onChange={(value) => setForm((current) => ({ ...current, detail: value }))} />
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Status</span>
                <select value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))} className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-950">
                  {statuses.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </label>
              <Input label="Owner" value={form.owner} onChange={(value) => setForm((current) => ({ ...current, owner: value }))} />
            </div>
            <Input type="date" label="Due Date" value={form.dueDate} onChange={(value) => setForm((current) => ({ ...current, dueDate: value }))} />
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Notes</span>
              <textarea value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} rows="3" className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-950" />
            </label>
            <button className="w-full rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">
              {editingRecord ? 'Save Changes' : 'Create Record'}
            </button>
          </form>
        </Modal>
      )}
    </div>
  )
}

function PunchPanel() {
  const [loading, setLoading] = useState(false)
  const [attendance, setAttendance] = useState(null)
  const [seconds, setSeconds] = useState(0)

  const punchedIn = Boolean(attendance?.punchInTime && !attendance?.punchOutTime)

  useEffect(() => {
    loadToday()
  }, [])

  useEffect(() => {
    if (!punchedIn) return undefined

    const punchIn = new Date(attendance.punchInTime).getTime()
    const tick = () => {
      const diff = Math.max(0, Math.floor((Date.now() - punchIn) / 1000))
      setSeconds(diff)
    }

    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [punchedIn, attendance?.punchInTime])

  const loadToday = async () => {
    try {
      const data = await attendanceService.getTodayAttendance()
      setAttendance(data)
    } catch (error) {
      setAttendance(null)
    }
  }

  const punchIn = async () => {
    try {
      setLoading(true)
      const data = await attendanceService.punchIn({
        latitude: 0,
        longitude: 0,
        location: 'Office',
      })
      setAttendance(data)
      toast.success('Punch in successful')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Punch in failed')
    } finally {
      setLoading(false)
    }
  }

  const punchOut = async () => {
    try {
      setLoading(true)
      const data = await attendanceService.punchOut({
        latitude: 0,
        longitude: 0,
        location: 'Office',
      })
      setAttendance(data)
      toast.success('Punch out successful')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Punch out failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">LIVE ATTENDANCE</p>
          <h2 className="mt-3 text-2xl font-bold text-slate-950">{punchedIn ? 'Currently Working' : 'Ready to Punch In'}</h2>
          <p className="mt-2 text-sm text-slate-600">
            {punchedIn ? `Punch in: ${formatDateTime(attendance?.punchInTime)}` : 'Start your work day with one click.'}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-[180px_1fr] sm:items-center">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">Today Timer</p>
            <p className="mt-2 text-2xl font-bold text-slate-950">{formatSeconds(seconds)}</p>
          </div>
          {!punchedIn ? (
            <button
              onClick={punchIn}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <PlayIcon className="h-5 w-5" />
              {loading ? 'Punching In...' : 'Punch In'}
            </button>
          ) : (
            <button
              onClick={punchOut}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-4 text-sm font-bold text-white shadow-sm hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <StopIcon className="h-5 w-5" />
              {loading ? 'Punching Out...' : 'Punch Out'}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

const formatSeconds = (totalSeconds) => {
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

const formatDateTime = (value) => {
  if (!value) return 'Not available'
  return new Date(value).toLocaleString()
}

function RoleDashboard({ page, pageKey, records, completedWork, onCreate, onExport, onDetails, onWorkToggle, onStatus }) {
  const config = dashboardConfig[pageKey]
  const primaryRecord = records[0]
  const isEmployee = pageKey === 'employee-overview'
  const isManager = pageKey === 'manager-overview'
  const isAdmin = pageKey === 'super-overview' || pageKey === 'hr-overview'

  return (
    <>
      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{page.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-bold text-slate-950">{config.title}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{config.focus}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {config.actions.map((action, index) => (
              <button
                key={action}
                onClick={index === 0 ? onCreate : index === 2 ? onExport : undefined}
                className={`${index === 0 ? 'bg-slate-950 text-white hover:bg-slate-800' : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'} rounded-lg px-3 py-3 text-sm font-bold shadow-sm`}
              >
                {action}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Active Focus</p>
          <p className="mt-4 text-3xl font-bold">{records.length}</p>
          <p className="mt-2 text-sm text-slate-300">live records in this workspace</p>
          <div className="mt-6 rounded-xl bg-white/10 p-4">
            <p className="text-sm font-semibold">{primaryRecord?.name || 'No active record'}</p>
            <p className="mt-2 text-sm text-slate-300">{primaryRecord?.detail || 'Create a record to start work.'}</p>
            {primaryRecord && (
              <button onClick={() => onDetails(primaryRecord)} className="mt-4 rounded-lg bg-white px-4 py-2 text-xs font-bold text-slate-950">
                Open
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {page.stats.map(([label, value, hint]) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">{label}</p>
            <p className="mt-3 text-3xl font-bold text-slate-950">{value}</p>
            <p className="mt-2 text-xs font-medium text-slate-500">{hint}</p>
          </div>
        ))}
      </section>

      {isEmployee && <PunchPanel />}

      <section className="grid gap-6 xl:grid-cols-3">
        {config.columns.map((column) => (
          <div key={column.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">{column.title}</h2>
            <div className="mt-4 space-y-3">
              {column.items.map((item) => (
                <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm font-medium text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-950">
            {isManager ? 'Approval Tasks' : isEmployee ? 'My Tasks' : 'Control Tasks'}
          </h2>
          <div className="mt-4 space-y-3">
            {page.work.map((item, index) => {
              const done = completedWork.includes(item)
              return (
                <button key={item} onClick={() => onWorkToggle(item)} className="flex w-full gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-left hover:bg-white">
                  <span className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md text-xs font-bold shadow-sm ${done ? 'bg-slate-950 text-white' : 'bg-white text-slate-600'}`}>
                    {done ? '✓' : index + 1}
                  </span>
                  <p className={`text-sm font-medium leading-6 ${done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{item}</p>
                </button>
              )
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-950">
              {isManager ? 'Approval Inbox' : isEmployee ? 'My Requests' : 'Admin Queue'}
            </h2>
            {isAdmin && (
              <button onClick={onCreate} className="rounded-lg bg-slate-950 px-3 py-2 text-xs font-bold text-white">
                Add
              </button>
            )}
          </div>
          <div className="mt-4 divide-y divide-slate-200">
            {records.slice(0, 5).map((record) => (
              <div key={record.id} className="grid gap-3 py-4 sm:grid-cols-[1fr_120px_150px] sm:items-center">
                <div>
                  <p className="text-sm font-bold text-slate-950">{record.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{record.detail}</p>
                </div>
                <span className="w-fit rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-600">{record.status}</span>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => onDetails(record)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600">
                    Details
                  </button>
                  {isManager && (
                    <>
                      <button onClick={() => onStatus(record.id, 'Approved')} className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white">
                        Approve
                      </button>
                      <button onClick={() => onStatus(record.id, 'Rejected')} className="rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white">
                        Reject
                      </button>
                    </>
                  )}
                  {isEmployee && (
                    <button onClick={() => onStatus(record.id, 'Pending')} className="rounded-lg bg-slate-950 px-3 py-2 text-xs font-bold text-white">
                      Submit
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-[90] bg-slate-950/30 p-4 backdrop-blur-sm" onMouseDown={onClose}>
      <div className="mx-auto mt-16 max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-950">{title}</h3>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">{label}</p>
      <p className="mt-1 text-sm leading-6 text-slate-700">{value}</p>
    </div>
  )
}

function RowActions({ behavior, pageKey, record, onDetails, onEdit, onDelete, onStatus }) {
  if (behavior.rowMode === 'approval') {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={onDetails} className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50" title="Details">
          <EyeIcon className="h-4 w-4" />
        </button>
        {behavior.canEdit && (
          <button onClick={onEdit} className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50" title="Add note">
            <PencilSquareIcon className="h-4 w-4" />
          </button>
        )}
        <button onClick={() => onStatus('Approved')} className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700">
          Approve
        </button>
        <button onClick={() => onStatus('Rejected')} className="rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white hover:bg-red-700">
          Reject
        </button>
      </div>
    )
  }

  if (behavior.rowMode === 'self') {
    const action = employeeActionByPage[pageKey] || { label: 'Submit', status: 'Pending' }
    return (
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={onDetails} className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50" title="Details">
          <EyeIcon className="h-4 w-4" />
        </button>
        <button onClick={() => onStatus(action.status)} className="rounded-lg bg-slate-950 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800">
          {record.status === action.status ? 'Done' : action.label}
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <button onClick={onDetails} className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50" title="Details">
        <EyeIcon className="h-4 w-4" />
      </button>
      {behavior.canEdit && (
        <button onClick={onEdit} className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50" title="Edit">
          <PencilSquareIcon className="h-4 w-4" />
        </button>
      )}
      {behavior.canDelete && (
        <button onClick={onDelete} className="rounded-lg border border-red-100 p-2 text-red-500 hover:bg-red-50" title="Delete">
          <TrashIcon className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

function Input({ label, value, onChange, type = 'text' }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input value={value} type={type} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-950" />
    </label>
  )
}

export default RolePage
