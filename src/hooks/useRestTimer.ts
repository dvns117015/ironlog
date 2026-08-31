import { useEffect, useRef, useState } from 'react'

export function useRestTimer(defaultSeconds = 90) {
  const [active, setActive] = useState(false)
  const [remaining, setRemaining] = useState(defaultSeconds)
  const [total, setTotal] = useState(defaultSeconds)
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    if (!active) return
    intervalRef.current = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          window.clearInterval(intervalRef.current!)
          setActive(false)
          if (navigator.vibrate) navigator.vibrate(200)
          return 0
        }
        return r - 1
      })
    }, 1000)
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
    }
  }, [active])

  const start = (seconds = defaultSeconds) => {
    setTotal(seconds)
    setRemaining(seconds)
    setActive(true)
  }

  const cancel = () => {
    setActive(false)
    setRemaining(0)
  }

  const restart = () => {
    setRemaining(total)
    setActive(true)
  }

  const adjust = (deltaSec: number) => {
    setRemaining((r) => Math.max(0, r + deltaSec))
    setTotal((t) => Math.max(1, t + deltaSec))
  }

  return { active, remaining, total, start, cancel, restart, adjust }
}
