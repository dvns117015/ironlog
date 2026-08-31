import { TrendDownIcon, TrendUpIcon } from './icons'

interface Props {
  label: string
  value: string
  sub?: string
  trend?: 'up' | 'down' | 'flat'
}

export function StatCard({ label, value, sub, trend }: Props) {
  return (
    <div className="glass flex flex-1 flex-col gap-1 rounded-[22px] p-4">
      <span className="text-[11px] text-ink-secondary">{label}</span>
      <span className="text-2xl font-bold tracking-tight text-white">{value}</span>
      {sub && (
        <span
          className={[
            'flex items-center gap-1 text-[11px] font-semibold',
            trend === 'up' ? 'text-good' : trend === 'down' ? 'text-bad' : 'text-ink-tertiary',
          ].join(' ')}
        >
          {trend === 'up' && <TrendUpIcon size={10} strokeWidth={3.4} />}
          {trend === 'down' && <TrendDownIcon size={10} strokeWidth={3.4} />}
          {sub}
        </span>
      )}
    </div>
  )
}
