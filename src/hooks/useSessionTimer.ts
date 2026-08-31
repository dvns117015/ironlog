import { useEffect, useRef, useState } from 'react'

export function useSessionTimer(initialElapsed = 0) {
  const [elapsed, setElapsed] = useState(initialElapsed)
  const [running, setRunning] = useState(true)
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    if (!running) return
    intervalRef.current = window.setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
    }
  }, [running])

  const pause = () => setRunning(false)
  const resume = () => setRunning(true)
  const toggle = () => setRunning((r) => !r)

  return { elapsed, running, pause, resume, toggle, setElapsed }
}
