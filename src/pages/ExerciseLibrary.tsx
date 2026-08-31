import { useMemo, useState } from 'react'
import type { ExerciseGroup } from '../types'
import { EXERCISE_LIBRARY } from '../lib/exerciseLibrary'
import { useUserData } from '../context/DataContext'
import { calcPRs } from '../lib/analytics'
import { formatDateVi } from '../lib/dates'
import { SearchIcon } from '../components/icons'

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
    <div className="mx-auto max-w-md px-4 pb-28 pt-7">
      <h1 className="mb-5 text-[28px] font-bold tracking-tight text-white">Bài tập</h1>

      <div className="glass mb-3 flex items-center gap-2.5 rounded-2xl px-4 py-2.5">
        <SearchIcon size={16} className="text-ink-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm bài tập…"
          className="w-full bg-transparent text-sm text-white placeholder-ink-secondary outline-none"
        />
      </div>

      {!search && (
        <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
          {GROUPS.map((g) => (
            <button
              key={g}
              onClick={() => setActiveGroup(g)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                activeGroup === g ? 'bg-accent text-white' : 'glass text-ink-secondary'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      )}

      <div className="glass overflow-hidden rounded-[22px]">
        {filtered.map((ex, i) => {
          const pr = prs.get(ex.id)
          return (
            <div
              key={ex.id}
              className={`flex items-center gap-3 p-3.5 ${i !== filtered.length - 1 ? 'border-b border-white/[0.09]' : ''}`}
            >
              <div className="glass-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl">
                {ex.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[15px] font-semibold text-white">{ex.name}</div>
                <div className="text-xs text-ink-secondary">{ex.muscle}</div>
              </div>
              {pr && (
                <div className="shrink-0 text-right">
                  <div className="text-xs font-bold text-accent">
                    🏆 {pr.bestKg}kg×{pr.bestReps}
                  </div>
                  <div className="text-[10px] text-ink-tertiary">{formatDateVi(pr.date)}</div>
                </div>
              )}
            </div>
          )
        })}
        {filtered.length === 0 && <div className="py-6 text-center text-sm text-ink-tertiary">Không tìm thấy bài tập</div>}
      </div>
    </div>
  )
}
