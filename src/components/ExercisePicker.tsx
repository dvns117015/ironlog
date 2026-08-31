import { useMemo, useState } from 'react'
import type { ExerciseDef, ExerciseGroup } from '../types'
import { EXERCISE_LIBRARY } from '../lib/exerciseLibrary'
import { useUserData } from '../context/DataContext'
import { newId } from '../lib/id'
import { CheckIcon, SearchIcon } from './icons'

const GROUPS: ExerciseGroup[] = ['Tạ đòn', 'Tạ đơn', 'Máy', 'Bodyweight', 'Cardio']

interface Props {
  selectedIds: string[]
  onToggle: (ex: ExerciseDef) => void
  multi?: boolean
}

export function ExercisePicker({ selectedIds, onToggle, multi = true }: Props) {
  const { data, addCustomExercise } = useUserData()
  const [activeGroup, setActiveGroup] = useState<ExerciseGroup>('Tạ đòn')
  const [search, setSearch] = useState('')
  const [showCustomForm, setShowCustomForm] = useState(false)
  const [customName, setCustomName] = useState('')
  const [customMuscle, setCustomMuscle] = useState('')

  const allExercises = useMemo(() => [...EXERCISE_LIBRARY, ...data.customExercises], [data.customExercises])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return allExercises.filter((e) => {
      if (q) return e.name.toLowerCase().includes(q)
      return e.group === activeGroup
    })
  }, [allExercises, activeGroup, search])

  const submitCustom = () => {
    if (!customName.trim()) return
    const ex: ExerciseDef = {
      id: newId(),
      name: customName.trim(),
      group: activeGroup,
      muscle: customMuscle.trim() || 'Tự do',
      icon: '📝',
      custom: true,
    }
    addCustomExercise(ex)
    onToggle(ex)
    setCustomName('')
    setCustomMuscle('')
    setShowCustomForm(false)
  }

  return (
    <div>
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

      <div className="glass max-h-[46vh] overflow-y-auto rounded-[22px]">
        {filtered.map((ex, i) => {
          const selected = selectedIds.includes(ex.id)
          return (
            <button
              key={ex.id}
              onClick={() => onToggle(ex)}
              className={`flex w-full items-center gap-3 p-3 text-left transition-colors ${
                i !== filtered.length - 1 ? 'border-b border-white/[0.09]' : ''
              } ${selected ? 'bg-accent/[0.14]' : ''}`}
            >
              <div className="glass-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-xl">
                {ex.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-white">{ex.name}</div>
                <div className="text-xs text-ink-secondary">{ex.muscle}</div>
              </div>
              {multi && (
                <div
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                    selected ? 'bg-accent text-white' : 'glass-2 text-transparent'
                  }`}
                >
                  <CheckIcon size={11} strokeWidth={3} />
                </div>
              )}
            </button>
          )
        })}
        {filtered.length === 0 && (
          <div className="py-6 text-center text-sm text-ink-tertiary">Không tìm thấy bài tập</div>
        )}
      </div>

      {!showCustomForm ? (
        <button
          onClick={() => setShowCustomForm(true)}
          className="mt-3 w-full rounded-2xl border border-dashed border-white/[0.14] py-3 text-sm font-semibold text-ink-secondary"
        >
          + Thêm bài tập tự do
        </button>
      ) : (
        <div className="glass mt-3 space-y-2 rounded-2xl p-3">
          <input
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder="Tên bài tập"
            className="glass-2 w-full rounded-xl px-3 py-2 text-sm text-white placeholder-ink-secondary outline-none"
          />
          <input
            value={customMuscle}
            onChange={(e) => setCustomMuscle(e.target.value)}
            placeholder="Nhóm cơ (vd: Vai)"
            className="glass-2 w-full rounded-xl px-3 py-2 text-sm text-white placeholder-ink-secondary outline-none"
          />
          <div className="flex gap-2">
            <button
              onClick={() => setShowCustomForm(false)}
              className="glass-2 flex-1 rounded-xl py-2 text-sm font-semibold text-white"
            >
              Huỷ
            </button>
            <button onClick={submitCustom} className="flex-1 rounded-xl bg-accent py-2 text-sm font-semibold text-white">
              Thêm vào buổi tập ({activeGroup})
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
