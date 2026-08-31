import type { WorkoutSession } from '../types'
import { addDays, todayISO, weekKey } from './dates'

export function sessionVolume(session: WorkoutSession): number {
  let total = 0
  for (const ex of session.exercises) {
    for (const s of ex.sets) {
      if (s.done) total += s.kg * s.reps
    }
  }
  return total
}

export function trainedDates(sessions: WorkoutSession[]): Set<string> {
  return new Set(sessions.map((s) => s.date))
}

export function calcStreak(sessions: WorkoutSession[], restDays: string[]): number {
  const trained = trainedDates(sessions)
  const rest = new Set(restDays)
  let streak = 0
  let cursor = todayISO()
  let firstDay = true
  while (true) {
    if (trained.has(cursor)) {
      streak += 1
    } else if (rest.has(cursor)) {
      // rest day: doesn't break streak, doesn't add to it
    } else if (firstDay) {
      // today not finished yet — don't break streak, just don't count it
    } else {
      break
    }
    firstDay = false
    cursor = addDays(cursor, -1)
    if (streak > 3650) break
  }
  return streak
}

export function sessionsThisWeek(sessions: WorkoutSession[]): WorkoutSession[] {
  const wk = weekKey(todayISO())
  return sessions.filter((s) => weekKey(s.date) === wk)
}

export function weeklyVolumeSeries(sessions: WorkoutSession[], weeks = 8): { week: string; volume: number }[] {
  const map = new Map<string, number>()
  for (const s of sessions) {
    const wk = weekKey(s.date)
    map.set(wk, (map.get(wk) ?? 0) + sessionVolume(s))
  }
  const keys: string[] = []
  let cursor = todayISO()
  const seen = new Set<string>()
  for (let i = 0; i < weeks * 7; i++) {
    const wk = weekKey(cursor)
    if (!seen.has(wk)) {
      seen.add(wk)
      keys.push(wk)
    }
    cursor = addDays(cursor, -1)
    if (keys.length >= weeks) break
  }
  keys.reverse()
  return keys.map((wk) => ({ week: wk.split('-W')[1] ? `T${wk.split('-W')[1]}` : wk, volume: map.get(wk) ?? 0 }))
}

export interface ExercisePR {
  exerciseId: string
  name: string
  bestKg: number
  bestReps: number
  date: string
}

export function calcPRs(sessions: WorkoutSession[]): Map<string, ExercisePR> {
  const prs = new Map<string, ExercisePR>()
  const sorted = [...sessions].sort((a, b) => a.date.localeCompare(b.date))
  for (const session of sorted) {
    for (const ex of session.exercises) {
      for (const set of ex.sets) {
        if (!set.done || set.kg <= 0) continue
        const current = prs.get(ex.exerciseId)
        if (!current || set.kg > current.bestKg) {
          prs.set(ex.exerciseId, {
            exerciseId: ex.exerciseId,
            name: ex.name,
            bestKg: set.kg,
            bestReps: set.reps,
            date: session.date,
          })
        }
      }
    }
  }
  return prs
}

export function lastSessionForExercise(sessions: WorkoutSession[], exerciseId: string): WorkoutSession | undefined {
  const sorted = [...sessions].sort((a, b) => b.startedAt - a.startedAt)
  return sorted.find((s) => s.exercises.some((e) => e.exerciseId === exerciseId))
}
