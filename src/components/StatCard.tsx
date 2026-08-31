interface Props {
  label: string
  value: string
  sub?: string
  trend?: 'up' | 'down' | 'flat'
}

export function StatCard({ label, value, sub, trend }: Props) {
  return (
    <div className="flex flex-1 flex-col gap-1 rounded-2xl bg-surface-raised p-4 shadow-card">
      <span className="text-[11px] font-medium uppercase tracking-wide text-gray-500">{label}</span>
      <span className="text-xl font-bold text-white">{value}</span>
      {sub && (
        <span
          className={[
            'text-xs font-medium',
            trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-red-400' : 'text-gray-500',
          ].join(' ')}
        >
          {trend === 'up' ? '▲ ' : trend === 'down' ? '▼ ' : ''}
          {sub}
        </span>
      )}
    </div>
  )
}
