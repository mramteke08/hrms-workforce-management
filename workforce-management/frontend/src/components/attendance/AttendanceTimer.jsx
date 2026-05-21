import { motion } from 'framer-motion'
import { PlayIcon, StopIcon, PauseIcon } from '@heroicons/react/24/solid'

function AttendanceTimer({ punchedIn, formattedTime, onPunchIn, onPunchOut, loading }) {
  return (
    <motion.div
      whileHover={{ scale: punchedIn ? 1.02 : 1.05 }}
      className={`relative overflow-hidden rounded-2xl p-8 shadow-2xl ${
        punchedIn
          ? 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border-2 border-emerald-500/50'
          : 'bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50'
      }`}
    >
      {/* Animated background */}
      {punchedIn && (
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-500 opacity-5 animate-pulse"></div>
      )}

      {/* Content */}
      <div className="relative z-10">
        <div className="text-center">
          <p className="text-slate-400 text-sm font-medium mb-4">
            {punchedIn ? 'Working Time' : 'Not Working'}
          </p>

          {/* Timer Display */}
          <motion.div
            animate={{ scale: punchedIn ? 1.05 : 1 }}
            transition={{ type: 'spring' }}
            className="mb-6"
          >
            <p className={`text-6xl font-bold tracking-wider ${punchedIn ? 'text-emerald-400' : 'text-slate-300'}`}>
              {formattedTime}
            </p>
          </motion.div>

          {/* Status */}
          <div className="flex items-center justify-center mb-6">
            <div className={`w-4 h-4 rounded-full mr-2 ${punchedIn ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></div>
            <span className="text-sm font-medium text-slate-300">
              {punchedIn ? 'Currently Working' : 'Not Clocked In'}
            </span>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            {!punchedIn ? (
              <button
                onClick={onPunchIn}
                disabled={loading}
                className="flex-1 flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-emerald-500/50"
              >
                <PlayIcon className="w-5 h-5" />
                <span>{loading ? 'Punching In...' : 'Punch In'}</span>
              </button>
            ) : (
              <>
                <button
                  className="flex-1 flex items-center justify-center space-x-2 px-6 py-4 bg-slate-700/50 hover:bg-slate-700 text-white font-semibold rounded-xl transition-all duration-300 border border-slate-600"
                >
                  <PauseIcon className="w-5 h-5" />
                  <span>Break</span>
                </button>
                <button
                  onClick={onPunchOut}
                  disabled={loading}
                  className="flex-1 flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-red-500/50"
                >
                  <StopIcon className="w-5 h-5" />
                  <span>{loading ? 'Punching Out...' : 'Punch Out'}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Glow effect */}
      {punchedIn && (
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-emerald-500/20 to-transparent"></div>
      )}
    </motion.div>
  )
}

export default AttendanceTimer
