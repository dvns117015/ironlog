import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { ExerciseDef, UserData, WorkoutSession } from '../types'
import { supabase } from '../lib/supabaseClient'
import {
  rowToCustomExercise,
  rowToSession,
  customExerciseToRow,
  sessionToRow,
  type SessionRow,
  type CustomExerciseRow,
} from '../lib/supabaseMappers'
import { useAuth } from './AuthContext'

function activeKey(userId: string): string {
  return `ironlog_active_${userId}`
}

function loadActive(userId: string): WorkoutSession | null {
  try {
    const raw = localStorage.getItem(activeKey(userId))
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const EMPTY: UserData = { sessions: [], customExercises: [], restDays: [] }

interface DataState {
  data: UserData
  loading: boolean
  addSession: (session: WorkoutSession) => void
  updateSession: (session: WorkoutSession) => void
  deleteSession: (sessionId: string) => void
  addCustomExercise: (ex: ExerciseDef) => void
  toggleRestDay: (iso: string) => void
  activeSession: WorkoutSession | null
  setActiveSession: (session: WorkoutSession | null) => void
}

const DataContext = createContext<DataState | null>(null)

export function DataProvider({ children }: { children: ReactNode }) {
  const { userId } = useAuth()
  const [data, setData] = useState<UserData>(EMPTY)
  const [loading, setLoading] = useState(true)
  const [activeSession, setActiveSessionState] = useState<WorkoutSession | null>(null)

  useEffect(() => {
    let cancelled = false
    if (!userId) {
      setData(EMPTY)
      setActiveSessionState(null)
      setLoading(false)
      return
    }
    setLoading(true)
    setActiveSessionState(loadActive(userId))

    Promise.all([
      supabase.from('workout_sessions').select('*').order('started_at', { ascending: true }),
      supabase.from('custom_exercises').select('*'),
      supabase.from('rest_days').select('date'),
    ]).then(([sessionsRes, exercisesRes, restRes]) => {
      if (cancelled) return
      if (sessionsRes.error) console.error('load sessions failed', sessionsRes.error)
      if (exercisesRes.error) console.error('load custom exercises failed', exercisesRes.error)
      if (restRes.error) console.error('load rest days failed', restRes.error)
      setData({
        sessions: ((sessionsRes.data as SessionRow[] | null) ?? []).map(rowToSession),
        customExercises: ((exercisesRes.data as CustomExerciseRow[] | null) ?? []).map(rowToCustomExercise),
        restDays: ((restRes.data as { date: string }[] | null) ?? []).map((r) => r.date),
      })
      setLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [userId])

  const setActiveSession = (session: WorkoutSession | null) => {
    setActiveSessionState(session)
    if (!userId) return
    if (session) localStorage.setItem(activeKey(userId), JSON.stringify(session))
    else localStorage.removeItem(activeKey(userId))
  }

  const addSession = (session: WorkoutSession) => {
    if (!userId) return
    setData((d) => ({ ...d, sessions: [...d.sessions, session] }))
    supabase
      .from('workout_sessions')
      .insert(sessionToRow(userId, session))
      .then(({ error }) => error && console.error('insert session failed', error))
  }

  const updateSession = (session: WorkoutSession) => {
    if (!userId) return
    setData((d) => ({ ...d, sessions: d.sessions.map((s) => (s.id === session.id ? session : s)) }))
    const row = sessionToRow(userId, session)
    supabase
      .from('workout_sessions')
      .update(row)
      .eq('id', session.id)
      .then(({ error }) => error && console.error('update session failed', error))
  }

  const deleteSession = (sessionId: string) => {
    setData((d) => ({ ...d, sessions: d.sessions.filter((s) => s.id !== sessionId) }))
    supabase
      .from('workout_sessions')
      .delete()
      .eq('id', sessionId)
      .then(({ error }) => error && console.error('delete session failed', error))
  }

  const addCustomExercise = (ex: ExerciseDef) => {
    if (!userId) return
    setData((d) => ({ ...d, customExercises: [...d.customExercises, ex] }))
    supabase
      .from('custom_exercises')
      .insert(customExerciseToRow(userId, ex))
      .then(({ error }) => error && console.error('insert custom exercise failed', error))
  }

  const toggleRestDay = (iso: string) => {
    if (!userId) return
    const has = data.restDays.includes(iso)
    setData((d) => ({
      ...d,
      restDays: has ? d.restDays.filter((x) => x !== iso) : [...d.restDays, iso],
    }))
    if (has) {
      supabase
        .from('rest_days')
        .delete()
        .eq('user_id', userId)
        .eq('date', iso)
        .then(({ error }) => error && console.error('delete rest day failed', error))
    } else {
      supabase
        .from('rest_days')
        .insert({ user_id: userId, date: iso })
        .then(({ error }) => error && console.error('insert rest day failed', error))
    }
  }

  const value = useMemo(
    () => ({
      data,
      loading,
      addSession,
      updateSession,
      deleteSession,
      addCustomExercise,
      toggleRestDay,
      activeSession,
      setActiveSession,
    }),
    [data, loading, activeSession],
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useUserData(): DataState {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useUserData must be used within DataProvider')
  return ctx
}
