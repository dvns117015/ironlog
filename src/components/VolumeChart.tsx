import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from 'recharts'

export function VolumeChart({ data }: { data: { week: string; volume: number }[] }) {
  const hasData = data.some((d) => d.volume > 0)
  return (
    <div className="glass rounded-[24px] p-4">
      <div className="mb-1.5 text-[13px] font-semibold text-ink-secondary">Volume theo tuần</div>
      {hasData ? (
        <div className="h-36">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 4 }}>
              <defs>
                <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff5c1a" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="#ff5c1a" stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="week"
                tick={{ fill: '#6b6b73', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{ background: 'rgba(28,28,30,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontSize: 12 }}
                labelStyle={{ color: 'rgba(235,235,245,0.6)' }}
                formatter={(v) => [`${Number(v).toLocaleString('vi-VN')} kg`, 'Volume']}
              />
              <Area type="monotone" dataKey="volume" stroke="#ff5c1a" strokeWidth={2} fill="url(#volGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex h-36 items-center justify-center text-sm text-gray-600">
          Chưa có dữ liệu buổi tập
        </div>
      )}
    </div>
  )
}
