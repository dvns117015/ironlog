import { formatClock } from '../lib/dates'

interface Props {
  remaining: number
  total: number
  onAdjust: (delta: number) => void
  onRestart: () => void
  onCancel: () => void
}

export function RestTimerBar({ remaining, total, onAdjust, onRestart, onCancel }: Props) {
  const pct = total > 0 ? Math.max(0, Math.min(100, (remaining / total) * 100)) : 0
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-surface-border bg-surface-higher/95 px-4 py-3 backdrop-blur pb-[calc(env(safe-area-inset-bottom)+12px)]">
      <div className="mx-auto max-w-md">
        <div className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-border">
          <div className="h-full bg-accent transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-gray-400">Nghỉ</span>
            <span className="text-2xl font-bold tabular-nums text-white">{formatClock(remaining)}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onAdjust(-15)}
              className="h-9 w-9 rounded-full bg-surface-border text-sm font-semibold text-white active:scale-95"
            >
              -15
            </button>
            <button
              onClick={() => onAdjust(15)}
              className="h-9 w-9 rounded-full bg-surface-border text-sm font-semibold text-white active:scale-95"
            >
              +15
            </button>
            <button
              onClick={onRestart}
              className="rounded-full bg-surface-border px-3 py-2 text-xs font-semibold text-white active:scale-95"
            >
              Đặt lại
            </button>
            <button
              onClick={onCancel}
              className="rounded-full bg-accent px-3 py-2 text-xs font-semibold text-white active:scale-95"
            >
              Bỏ qua
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
