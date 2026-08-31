import type { SetEntry } from '../types'
import { CheckIcon, MinusIcon, PlusIcon, XIcon } from './icons'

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
  unit,
}: {
  value: number
  step: number
  onChange: (v: number) => void
  decimals?: boolean
  unit: string
}) {
  return (
    <div className="flex items-center gap-[5px]">
      <button
        onClick={() => onChange(Math.max(0, value - step))}
        className="glass-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-xl text-ink-secondary active:scale-90"
        aria-label={`Giảm ${unit}`}
      >
        <MinusIcon size={10} strokeWidth={3} />
      </button>
      <input
        type="number"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        aria-label={unit}
        className="w-10 shrink-0 bg-transparent text-center text-[15px] font-bold text-white outline-none"
        step={decimals ? 0.5 : 1}
      />
      <button
        onClick={() => onChange(value + step)}
        className="glass-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-xl text-ink-secondary active:scale-90"
        aria-label={`Tăng ${unit}`}
      >
        <PlusIcon size={10} strokeWidth={3} />
      </button>
    </div>
  )
}

export function SetRow({ index, set, isPr, onChange, onToggleDone, onDelete }: Props) {
  return (
    <div
      className={`flex items-center gap-2 rounded-2xl px-1 py-2 transition-colors ${
        set.done ? 'border-b border-white/[0.09]' : ''
      }`}
    >
      <div className="w-4 shrink-0 text-center text-[11px] font-semibold text-ink-tertiary">{index + 1}</div>

      <div className="flex flex-1 items-center justify-between gap-2">
        <div className="flex items-center gap-[5px]">
          <NumberStepper value={set.kg} step={2.5} decimals unit="kg" onChange={(v) => onChange({ kg: v })} />
          <span className="text-[9px] text-ink-tertiary">kg</span>
        </div>
        <div className="flex items-center gap-[5px]">
          <NumberStepper value={set.reps} step={1} unit="reps" onChange={(v) => onChange({ reps: v })} />
          <span className="text-[9px] text-ink-tertiary">reps</span>
        </div>
      </div>

      {isPr && <span className="shrink-0 text-base">🏆</span>}

      <button
        onClick={onToggleDone}
        className={`flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full transition-colors ${
          set.done ? 'bg-accent text-white' : 'border-[1.5px] border-white/[0.09] text-transparent'
        }`}
        aria-label="Đánh dấu hoàn thành"
      >
        <CheckIcon size={13} strokeWidth={3} />
      </button>

      <button onClick={onDelete} className="shrink-0 text-ink-tertiary" aria-label="Xoá hiệp">
        <XIcon size={15} strokeWidth={1.8} />
      </button>
    </div>
  )
}
