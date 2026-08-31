import { useMemo, useState } from 'react'
import type { ExerciseGroup } from '../types'
import { EXERCISE_LIBRARY } from '../lib/exerciseLibrary'
import { useUserData } from '../context/DataContext'
import { calcPRs } from '../lib/analytics'
import { formatDateVi } from '../lib/dates'

const GROUPS: ExerciseGroup[] = ['Tạ đòn', 'Tạ đơn', 'Máy', 'Bodyweight', 'Cardio']

export function ExerciseLibrary() {
  const { data } = useUserData()
  const [activeGroup, setActiveGroup] = useState<ExerciseGroup>('Tạ đòn')
  const [search, setSearch] = useState('')

  const prs = useMemo(() => calcPRs(data.sessions), [data.sessions])
  const allExercises = useMemo(() => [...EXERCISE_LIBRARY, ...data.customExercises], [data.customExercises])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return allExercises.filter((e) => (q ? e.name.toLowerCase().includes(q) : e.group === activeGroup))
  }, [allExercises, activeGroup, search])

  return (
    <div className="mx-auto max-w-md px-4 pb-28 pt-6">
      <h1 className="mb-4 text-xl font-bold text-white">Thư viện bài tập</h1>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Tìm bài tập…"
        className="mb-3 w-full rounded-xl bg-surface-raised px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none ring-1 ring-surface-border focus:ring-accent"
      />

      {!search && (
        <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
          {GROUPS.map((g) => (
            <button
              key={g}
              onClick={() => setActiveGroup(g)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeGroup === g ? 'bg-accent text-white' : 'bg-surface-raised text-gray-400'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      )}

      <div className="space-y-2">
        {filtered.map((ex) => {
          const pr = prs.get(ex.id)
          return (
            <div key={ex.id} className="flex items-center gap-3 rounded-xl bg-surface-raised p-3 shadow-card">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-higher text-xl">
                {ex.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-white">{ex.name}</div>
                <div className="text-xs text-gray-500">{ex.muscle}</div>
              </div>
              {pr && (
                <div className="shrink-0 text-right">
                  <div className="text-xs font-bold text-accent">
                    🏆 {pr.bestKg}kg×{pr.bestReps}
                  </div>
                  <div className="text-[10px] text-gray-600">{formatDateVi(pr.date)}</div>
                </div>
              )}
            </div>
          )
        })}
        {filtered.length === 0 && <div className="py-6 text-center text-sm text-gray-600">Không tìm thấy bài tập</div>}
      </div>
    </div>
  )
}
