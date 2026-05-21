import { useEffect, useState } from 'react'

export const useTimer = (isActive = false) => {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [isActive])

  const formatTime = () => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const reset = () => setSeconds(0)

  return {
    seconds,
    formattedTime: formatTime(),
    reset,
  }
}

export default useTimer
