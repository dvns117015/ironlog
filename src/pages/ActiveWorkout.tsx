import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserData } from '../context/DataContext'
import type { ExerciseDef, SetEntry, WorkoutExercise } from '../types'
import { newId } from '../lib/id'
import { formatDuration } from '../lib/dates'
import { calcPRs } from '../lib/analytics'
import { useSessionTimer } from '../hooks/useSessionTimer'
import { useRestTimer } from '../hooks/useRestTimer'
import { SetRow } from '../components/SetRow'
import { RestTimerBar } from '../components/RestTimerBar'
import { PrToast } from '../components/PrToast'
import { ExercisePicker } from '../components/ExercisePicker'
import { PauseIcon, PlayIcon, XIcon } from '../components/icons'

export function ActiveWorkout() {
  const { activeSession, setActiveSession, addSession, data } = useUserData()
  const navigate = useNavigate()
  const timer = useSessionTimer(0)
  const rest = useRestTimer(90)
  const [prToast, setPrToast] = useState<{ name: string; kg: number; reps: number } | null>(null)
  const [showAddExercise, setShowAddExercise] = useState(false)
  const [editingName, setEditingName] = useState<string | null>(null)

  const priorPRs = useMemo(() => calcPRs(data.sessions), [data.sessions])

  useEffect(() => {
    if (!prToast) return
    const t = setTimeout(() => setPrToast(null), 3000)
    return () => clearTimeout(t)
  }, [prToast])

  if (!activeSession) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center">
        <p className="text-ink-secondary">Không có buổi tập nào đang diễn ra.</p>
        <button onClick={() => navigate('/workout/new')} className="rounded-xl bg-accent px-4 py-2 text-sm font-bold text-white">
          Tạo buổi tập mới
        </button>
      </div>
    )
  }

  const session = activeSession

  const patchExercise = (exId: string, patch: Partial<WorkoutExercise>) => {
    setActiveSession({
      ...session,
      exercises: session.exercises.map((e) => (e.id === exId ? { ...e, ...patch } : e)),
    })
  }

  const patchSet = (exId: string, setId: string, patch: Partial<SetEntry>) => {
    patchExercise(exId, {
      sets: session.exercises.find((e) => e.id === exId)!.sets.map((s) => (s.id === setId ? { ...s, ...patch } : s)),
    })
  }

  const toggleSetDone = (ex: WorkoutExercise, set: SetEntry) => {
    const willBeDone = !set.done
    patchSet(ex.id, set.id, { done: willBeDone })
    if (willBeDone) {
      rest.start(90)
      const currentBest = priorPRs.get(ex.exerciseId)?.bestKg ?? 0
      if (set.kg > currentBest && set.kg > 0) {
        setPrToast({ name: ex.name, kg: set.kg, reps: set.reps })
      }
    }
  }

  const addSet = (ex: WorkoutExercise) => {
    const last = ex.sets[ex.sets.length - 1]
    const newSet: SetEntry = { id: newId(), kg: last?.kg ?? 0, reps: last?.reps ?? 10, done: false }
    patchExercise(ex.id, { sets: [...ex.sets, newSet] })
  }

  const deleteSet = (ex: WorkoutExercise, setId: string) => {
    patchExercise(ex.id, { sets: ex.sets.filter((s) => s.id !== setId) })
  }

  const deleteExercise = (exId: string) => {
    setActiveSession({ ...session, exercises: session.exercises.filter((e) => e.id !== exId) })
  }

  const addExerciseToSession = (ex: ExerciseDef) => {
    const already = session.exercises.some((e) => e.exerciseId === ex.id)
    if (already) return
    const newEx: WorkoutExercise = {
      id: newId(),
      exerciseId: ex.id,
      name: ex.name,
      muscle: ex.muscle,
      icon: ex.icon,
      sets: [
        { id: newId(), kg: 0, reps: 10, done: false },
        { id: newId(), kg: 0, reps: 10, done: false },
        { id: newId(), kg: 0, reps: 10, done: false },
      ],
    }
    setActiveSession({ ...session, exercises: [...session.exercises, newEx] })
    setShowAddExercise(false)
  }

  const finishWorkout = () => {
    const finished = { ...session, endedAt: Date.now(), durationSec: timer.elapsed }
    addSession(finished)
    setActiveSession(null)
    navigate(`/history/${finished.id}`, { replace: true })
  }

  const cancelWorkout = () => {
    if (confirm('Huỷ buổi tập này? Toàn bộ dữ liệu chưa lưu sẽ mất.')) {
      setActiveSession(null)
      navigate('/', { replace: true })
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 pb-40 pt-4">
      {prToast && <PrToast event={prToast} onClose={() => setPrToast(null)} />}

      <div className="mb-3 flex items-center justify-between">
        <button onClick={cancelWorkout} className="text-[15px] font-medium text-ink-secondary">
          Huỷ
        </button>
        <div className="flex items-center gap-2.5">
          <span className="text-[19px] font-bold tracking-tight tabular-nums text-white">{formatDuration(timer.elapsed)}</span>
          <button onClick={timer.toggle} className="glass flex h-[30px] w-[30px] items-center justify-center rounded-full">
            {timer.running ? <PauseIcon size={12} /> : <PlayIcon size={12} />}
          </button>
        </div>
        <button onClick={finishWorkout} className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-white">
          Xong
        </button>
      </div>

      <h1 className="mb-2 text-[22px] font-bold tracking-tight text-white">{session.programName || 'Buổi tập tự do'}</h1>

      <div className="space-y-4">
        {session.exercises.map((ex) => {
          const allDone = ex.sets.length > 0 && ex.sets.every((s) => s.done)
          const isEditing = editingName === ex.id
          return (
            <div
              key={ex.id}
              className={`glass rounded-[26px] p-4 transition-colors ${allDone ? 'bg-accent/[0.08]' : ''}`}
            >
              <div className="mb-1 flex items-center gap-2.5">
                <div className="glass-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl text-lg">
                  {ex.icon}
                </div>
                <div className="min-w-0 flex-1">
                  {isEditing ? (
                    <input
                      autoFocus
                      defaultValue={ex.name}
                      onBlur={(e) => {
                        patchExercise(ex.id, { name: e.target.value || ex.name })
                        setEditingName(null)
                      }}
                      className="w-full bg-transparent text-[15px] font-semibold text-white outline-none"
                    />
                  ) : (
                    <button className="truncate text-left text-[15px] font-semibold text-white" onClick={() => setEditingName(ex.id)}>
                      {ex.name}
                    </button>
                  )}
                  <div className="text-xs text-ink-secondary">{ex.muscle}</div>
                </div>
                <button onClick={() => deleteExercise(ex.id)} className="shrink-0 text-ink-tertiary">
                  <XIcon size={15} strokeWidth={1.8} />
                </button>
              </div>

              <div>
                {ex.sets.map((set, i) => (
                  <SetRow
                    key={set.id}
                    index={i}
                    set={set}
                    isPr={set.done && set.kg > (priorPRs.get(ex.exerciseId)?.bestKg ?? 0) && set.kg > 0}
                    onChange={(patch) => patchSet(ex.id, set.id, patch)}
                    onToggleDone={() => toggleSetDone(ex, set)}
                    onDelete={() => deleteSet(ex, set.id)}
                  />
                ))}
              </div>

              <button
                onClick={() => addSet(ex)}
                className="mt-2 w-full rounded-2xl border border-dashed border-white/[0.14] py-2.5 text-[13px] font-semibold text-ink-secondary"
              >
                + Thêm hiệp
              </button>
            </div>
          )
        })}
      </div>

      <button
        onClick={() => setShowAddExercise(true)}
        className="mt-4 w-full rounded-2xl border border-dashed border-white/[0.14] py-3 text-sm font-semibold text-ink-secondary"
      >
        + Thêm bài tập
      </button>

      {rest.active && (
        <RestTimerBar
          remaining={rest.remaining}
          total={rest.total}
          onAdjust={rest.adjust}
          onRestart={rest.restart}
          onCancel={rest.cancel}
        />
      )}

      {showAddExercise && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/60" onClick={() => setShowAddExercise(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass max-h-[80vh] w-full overflow-y-auto rounded-t-[28px] border-b-0 p-4 pb-8"
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />
            <h2 className="mb-3 text-base font-bold text-white">Thêm bài tập</h2>
            <ExercisePicker
              selectedIds={session.exercises.map((e) => e.exerciseId)}
              onToggle={addExerciseToSession}
            />
          </div>
        </div>
      )}
    </div>
  )
}
