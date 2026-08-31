import { FlameIcon } from './icons'

export function StreakBadge({ streak }: { streak: number }) {
  return (
    <div className="glass flex items-center gap-3.5 rounded-[26px] px-[18px] py-4">
      <div
        className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[26px]"
        style={{ background: 'linear-gradient(160deg,#ff8a52,#ff5c1a)', boxShadow: '0 6px 16px rgba(255,92,26,0.4)' }}
      >
        <FlameIcon size={24} className="text-white" />
      </div>
      <div>
        <div className="text-[30px] font-bold leading-none tracking-tight text-white">{streak}</div>
        <div className="mt-[3px] text-[13px] text-ink-secondary">ngày liên tục</div>
      </div>
    </div>
  )
}
