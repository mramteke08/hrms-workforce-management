import { motion } from 'framer-motion'
import { useAuth } from '../../hooks'

const documents = ['Aadhaar Card.pdf', 'Offer Letter.pdf', 'Experience Letter.pdf']
const skills = ['React', 'Spring Boot', 'MySQL', 'REST APIs', 'Product Thinking']

function ProfilePage() {
  const { user } = useAuth()

  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-4xl font-bold text-white mb-2">Employee Profile</h1>
        <p className="text-slate-400">Manage personal details, skills, profile image, and document uploads.</p>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-[360px_1fr] gap-6">
        <motion.aside initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-slate-700/60 bg-white/[0.06] p-6 text-center shadow-soft-lg backdrop-blur">
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-4xl font-bold text-white shadow-glow">{user?.name?.charAt(0) || 'K'}</div>
          <h2 className="mt-5 text-2xl font-semibold text-white">{user?.name || 'Kavya Employee'}</h2>
          <p className="text-slate-400">{user?.designationDescription || 'Software Engineer'}</p>
          <p className="mt-2 text-sm text-cyan-200">KIPL-EMP-2026</p>
          <button className="mt-6 w-full rounded-lg border border-cyan-400/30 px-4 py-3 text-sm font-medium text-cyan-200 hover:bg-cyan-400/10">Upload Profile Image</button>
        </motion.aside>

        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-slate-700/60 bg-slate-900/70 p-6 shadow-soft-lg backdrop-blur">
          <h2 className="text-xl font-semibold text-white">Professional Information</h2>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              ['Email', user?.email || 'employee@kavya.com'],
              ['Phone', user?.phone || '+91 86003 46599'],
              ['Department', user?.department || 'Engineering'],
              ['Joining Date', '01 Jan 2026'],
              ['Location', 'Nagpur / Pune'],
              ['Reporting Manager', 'Admin Team'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg bg-slate-800/70 p-4">
                <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
                <p className="mt-2 text-slate-100">{value}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-7 text-lg font-semibold text-white">Skills</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill) => <span key={skill} className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-cyan-200">{skill}</span>)}
          </div>
          <h3 className="mt-7 text-lg font-semibold text-white">Documents</h3>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
            {documents.map((document) => <div key={document} className="rounded-lg border border-slate-700 bg-slate-800/70 p-3 text-sm text-slate-300">{document}</div>)}
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default ProfilePage
