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
    <div
      className="fixed inset-x-0 bottom-0 z-40 rounded-t-[28px] border-t border-white/[0.09] px-5 pb-[calc(env(safe-area-inset-bottom)+20px)] pt-3.5"
      style={{ background: 'rgba(20,20,22,0.78)', backdropFilter: 'blur(30px) saturate(180%)', WebkitBackdropFilter: 'blur(30px) saturate(180%)' }}
    >
      <div className="mx-auto max-w-md">
        <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-white/20" />
        <div className="mb-3 h-[5px] w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-accent transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-medium text-ink-secondary">Nghỉ</span>
            <span className="text-[26px] font-bold tracking-tight tabular-nums text-white">{formatClock(remaining)}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onAdjust(-15)}
              className="glass-2 h-[34px] w-[34px] rounded-full text-[11px] font-semibold text-white active:scale-95"
            >
              -15
            </button>
            <button
              onClick={() => onAdjust(15)}
              className="glass-2 h-[34px] w-[34px] rounded-full text-[11px] font-semibold text-white active:scale-95"
            >
              +15
            </button>
            <button
              onClick={onRestart}
              className="glass-2 rounded-full px-3.5 py-2 text-xs font-semibold text-white active:scale-95"
            >
              Đặt lại
            </button>
            <button
              onClick={onCancel}
              className="rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white active:scale-95"
            >
              Bỏ qua
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
