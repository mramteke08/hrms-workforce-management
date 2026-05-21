import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/24/outline'
import employeeService from '../../services/employeeService'

function EmployeeManagementPage() {
  const [employees, setEmployees] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadEmployees()
  }, [])

  const loadEmployees = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await employeeService.getAllEmployees()
      setEmployees(data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load employees')
    } finally {
      setLoading(false)
    }
  }

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return employees

    return employees.filter((employee) =>
      [employee.name, employee.email, employee.department, employee.role, employee.designationDescription]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query))
    )
  }, [employees, search])

  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-4xl font-bold text-white mb-2">Employee Management</h1>
        <p className="text-slate-400">Manage employee profiles, departments, live presence, and workforce records.</p>
      </motion.div>

      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-slate-700/60 bg-slate-900/70 p-6 shadow-soft-lg backdrop-blur">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative max-w-lg flex-1">
            <MagnifyingGlassIcon className="absolute left-3 top-3.5 h-5 w-5 text-slate-500" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800/80 py-3 pl-10 pr-4 text-slate-100"
              placeholder="Search employee, department, role"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-glow">
            <PlusIcon className="h-5 w-5" />
            Add Employee
          </button>
        </div>

        {loading && <p className="mt-6 text-sm text-slate-400">Loading employees...</p>}
        {error && <p className="mt-6 text-sm text-red-300">{error}</p>}

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-slate-400">
              <tr className="border-b border-slate-700/70">
                <th className="py-3 font-medium">Employee</th>
                <th className="py-3 font-medium">Department</th>
                <th className="py-3 font-medium">Role</th>
                <th className="py-3 font-medium">Live Status</th>
                <th className="py-3 font-medium">Attendance</th>
                <th className="py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="border-b border-slate-800 text-slate-200">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 font-semibold text-white">{employee.name.charAt(0)}</div>
                      <div>
                        <p className="font-medium text-white">{employee.name}</p>
                        <p className="text-xs text-slate-500">{employee.email || `KIPL-${employee.id}`}</p>
                      </div>
                    </div>
                  </td>
                  <td>{employee.department || 'Unassigned'}</td>
                  <td>{employee.designationDescription || employee.role}</td>
                  <td><span className={`rounded-full px-3 py-1 text-xs ${employee.active ? 'bg-cyan-500/10 text-cyan-200' : 'bg-slate-700 text-slate-300'}`}>{employee.active ? 'Active' : 'Inactive'}</span></td>
                  <td>{employee.joiningDate ? new Date(employee.joiningDate).toLocaleDateString() : 'N/A'}</td>
                  <td><button className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800">View</button></td>
                </tr>
              ))}
              {!loading && filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400">
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.section>
    </div>
  )
}

export default EmployeeManagementPage
