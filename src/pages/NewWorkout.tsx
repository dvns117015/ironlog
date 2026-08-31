import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { ExerciseDef, ProgramTemplate, WorkoutExercise, WorkoutSession } from '../types'
import { PROGRAM_TEMPLATES, EXERCISE_LIBRARY, findExercise } from '../lib/exerciseLibrary'
import { useUserData } from '../context/DataContext'
import { newId } from '../lib/id'
import { todayISO } from '../lib/dates'
import { lastSessionForExercise } from '../lib/analytics'
import { suggestSets } from '../lib/suggest'
import { ExercisePicker } from '../components/ExercisePicker'

export function NewWorkout() {
  const { data, setActiveSession } = useUserData()
  const navigate = useNavigate()
  const [step, setStep] = useState<'template' | 'pick'>('template')
  const [programName, setProgramName] = useState<string | undefined>(undefined)
  const [selected, setSelected] = useState<ExerciseDef[]>([])

  const allExercises = useMemo(() => [...EXERCISE_LIBRARY, ...data.customExercises], [data.customExercises])

  const pickTemplate = (tpl: ProgramTemplate | null) => {
    if (tpl) {
      const exs = tpl.exerciseIds
        .map((id) => findExercise(allExercises, id))
        .filter((e): e is ExerciseDef => !!e)
      setSelected(exs)
      setProgramName(tpl.name)
    } else {
      setSelected([])
      setProgramName(undefined)
    }
    setStep('pick')
  }

  const toggleExercise = (ex: ExerciseDef) => {
    setSelected((prev) => {
      const exists = prev.some((e) => e.id === ex.id)
      if (exists) return prev.filter((e) => e.id !== ex.id)
      return [...prev, ex]
    })
  }

  const startWorkout = () => {
    if (selected.length === 0) return
    const exercises: WorkoutExercise[] = selected.map((ex) => {
      const last = lastSessionForExercise(data.sessions, ex.id)
      return {
        id: newId(),
        exerciseId: ex.id,
        name: ex.name,
        muscle: ex.muscle,
        icon: ex.icon,
        sets: suggestSets(ex, last),
      }
    })
    const session: WorkoutSession = {
      id: newId(),
      programName,
      date: todayISO(),
      startedAt: Date.now(),
      durationSec: 0,
      exercises,
    }
    setActiveSession(session)
    navigate(`/workout/active`, { replace: true })
  }

  if (step === 'template') {
    return (
      <div className="mx-auto max-w-md px-4 pb-28 pt-6">
        <div className="mb-4 flex items-center gap-3">
          <button onClick={() => navigate('/')} className="text-xl text-ink-secondary">
            ←
          </button>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">Tạo buổi tập mới</h1>
            <p className="text-sm text-ink-secondary">Chọn chương trình mẫu hoặc tự chọn bài tập</p>
          </div>
        </div>

        <button
          onClick={() => pickTemplate(null)}
          className="glass mb-4 flex w-full items-center gap-3 rounded-[22px] p-4 text-left active:scale-[0.99]"
        >
          <span className="text-2xl">✍️</span>
          <div>
            <div className="text-[15px] font-semibold text-white">Buổi tập tự do</div>
            <div className="text-xs text-ink-secondary">Tự chọn bài tập từ thư viện</div>
          </div>
        </button>

        <h2 className="mb-2 text-[13px] font-semibold text-ink-secondary">Chương trình mẫu</h2>
        <div className="glass overflow-hidden rounded-[22px]">
          {PROGRAM_TEMPLATES.map((tpl, i) => (
            <button
              key={tpl.id}
              onClick={() => pickTemplate(tpl)}
              className={`flex w-full items-center justify-between p-4 text-left active:bg-white/[0.04] ${
                i !== PROGRAM_TEMPLATES.length - 1 ? 'border-b border-white/[0.09]' : ''
              }`}
            >
              <div>
                <div className="text-[15px] font-semibold text-white">{tpl.name}</div>
                <div className="text-xs text-ink-secondary">{tpl.description}</div>
              </div>
              <span className="text-xs font-semibold text-accent">{tpl.exerciseIds.length} bài</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md px-4 pb-32 pt-6">
      <div className="mb-4 flex items-center gap-3">
        <button onClick={() => setStep('template')} className="text-xl text-ink-secondary">
          ←
        </button>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white">{programName || 'Chọn bài tập'}</h1>
          <p className="text-xs text-ink-secondary">{selected.length} bài đã chọn</p>
        </div>
      </div>

      <ExercisePicker selectedIds={selected.map((e) => e.id)} onToggle={toggleExercise} />

      <div
        className="fixed inset-x-0 bottom-0 z-30 border-t border-white/[0.09] p-4 pb-[calc(env(safe-area-inset-bottom)+16px)]"
        style={{ background: 'rgba(20,20,22,0.85)', backdropFilter: 'blur(30px) saturate(180%)', WebkitBackdropFilter: 'blur(30px) saturate(180%)' }}
      >
        <div className="mx-auto max-w-md">
          <button
            onClick={startWorkout}
            disabled={selected.length === 0}
            className="w-full rounded-2xl bg-accent py-3.5 text-sm font-bold text-white disabled:opacity-40"
          >
            Bắt đầu tập ({selected.length} bài)
          </button>
        </div>
      </div>
    </div>
  )
}
