import { useMemo, useState } from 'react'
import type { ExerciseDef, ExerciseGroup } from '../types'
import { EXERCISE_LIBRARY } from '../lib/exerciseLibrary'
import { useUserData } from '../context/DataContext'
import { newId } from '../lib/id'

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

      <div className="max-h-[46vh] space-y-2 overflow-y-auto pr-1">
        {filtered.map((ex) => {
          const selected = selectedIds.includes(ex.id)
          return (
            <button
              key={ex.id}
              onClick={() => onToggle(ex)}
              className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors ${
                selected ? 'bg-accent/20 ring-1 ring-accent' : 'bg-surface-raised'
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-higher text-xl">
                {ex.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-white">{ex.name}</div>
                <div className="text-xs text-gray-500">{ex.muscle}</div>
              </div>
              {multi && (
                <div
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs ${
                    selected ? 'bg-accent text-white' : 'bg-surface-higher text-transparent'
                  }`}
                >
                  ✓
                </div>
              )}
            </button>
          )
        })}
        {filtered.length === 0 && (
          <div className="py-6 text-center text-sm text-gray-600">Không tìm thấy bài tập</div>
        )}
      </div>

      {!showCustomForm ? (
        <button
          onClick={() => setShowCustomForm(true)}
          className="mt-3 w-full rounded-xl border border-dashed border-surface-border py-3 text-sm font-semibold text-gray-400"
        >
          + Thêm bài tập tự do
        </button>
      ) : (
        <div className="mt-3 space-y-2 rounded-xl bg-surface-raised p-3">
          <input
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder="Tên bài tập"
            className="w-full rounded-lg bg-surface-higher px-3 py-2 text-sm text-white placeholder-gray-500 outline-none"
          />
          <input
            value={customMuscle}
            onChange={(e) => setCustomMuscle(e.target.value)}
            placeholder="Nhóm cơ (vd: Vai)"
            className="w-full rounded-lg bg-surface-higher px-3 py-2 text-sm text-white placeholder-gray-500 outline-none"
          />
          <div className="flex gap-2">
            <button
              onClick={() => setShowCustomForm(false)}
              className="flex-1 rounded-lg bg-surface-higher py-2 text-sm font-semibold text-gray-300"
            >
              Huỷ
            </button>
            <button onClick={submitCustom} className="flex-1 rounded-lg bg-accent py-2 text-sm font-semibold text-white">
              Thêm vào buổi tập ({activeGroup})
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
