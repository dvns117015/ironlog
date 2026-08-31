import type { SetEntry } from '../types'

interface Props {
  index: number
  set: SetEntry
  isPr: boolean
  onChange: (patch: Partial<SetEntry>) => void
  onToggleDone: () => void
  onDelete: () => void
}

function NumberStepper({
  value,
  step,
  onChange,
  decimals = false,
}: {
  value: number
  step: number
  onChange: (v: number) => void
  decimals?: boolean
}) {
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => onChange(Math.max(0, value - step))}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-higher text-sm font-bold text-gray-300 active:scale-90"
      >
        −
      </button>
      <input
        type="number"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="w-12 shrink-0 bg-transparent text-center text-sm font-bold text-white outline-none"
        step={decimals ? 0.5 : 1}
      />
      <button
        onClick={() => onChange(value + step)}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-higher text-sm font-bold text-gray-300 active:scale-90"
      >
        +
      </button>
    </div>
  )
}

export function SetRow({ index, set, isPr, onChange, onToggleDone, onDelete }: Props) {
  return (
    <div
      className={`flex items-center gap-2 rounded-xl p-2 transition-colors ${
        set.done ? 'bg-accent/10' : 'bg-surface-higher/60'
      }`}
    >
      <div className="w-5 shrink-0 text-center text-xs font-bold text-gray-500">{index + 1}</div>

      <div className="flex flex-1 items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <NumberStepper value={set.kg} step={2.5} decimals onChange={(v) => onChange({ kg: v })} />
          <span className="text-[10px] text-gray-500">kg</span>
        </div>
        <div className="flex items-center gap-1">
          <NumberStepper value={set.reps} step={1} onChange={(v) => onChange({ reps: v })} />
          <span className="text-[10px] text-gray-500">reps</span>
        </div>
      </div>

      {isPr && <span className="shrink-0 text-base">🏆</span>}

      <button
        onClick={onToggleDone}
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors ${
          set.done ? 'bg-accent text-white' : 'bg-surface-higher text-gray-500'
        }`}
        aria-label="Đánh dấu hoàn thành"
      >
        ✓
      </button>

      <button onClick={onDelete} className="shrink-0 text-gray-600" aria-label="Xoá hiệp">
        ✕
      </button>
    </div>
  )
}
