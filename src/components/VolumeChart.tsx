import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from 'recharts'

export function VolumeChart({ data }: { data: { week: string; volume: number }[] }) {
  const hasData = data.some((d) => d.volume > 0)
  return (
    <div className="rounded-2xl bg-surface-raised p-4 shadow-card">
      <div className="mb-2 text-[11px] font-medium uppercase tracking-wide text-gray-500">
        Volume theo tuần (kg)
      </div>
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
                contentStyle={{ background: '#1b1b1f', border: '1px solid #2c2c33', borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: '#9ca3af' }}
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
