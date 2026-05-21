import { motion } from 'framer-motion'

function StatCard({ title, value, subtitle, icon, color = 'from-blue-500 to-cyan-600' }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className={`relative cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${color} p-6 text-white shadow-xl shadow-slate-950/20 group`}
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-300"></div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <p className="text-sm font-medium opacity-90">{title}</p>
            <p className="text-3xl font-bold mt-1">{value}</p>
            <p className="text-xs opacity-75 mt-1">{subtitle}</p>
          </div>
          <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur">
            {icon}
          </div>
        </div>
      </div>

      {/* Animated border */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
        border: '2px solid rgba(255, 255, 255, 0.2)',
      }}></div>
    </motion.div>
  )
}

export default StatCard
