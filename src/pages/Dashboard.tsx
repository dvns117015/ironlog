import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useUserData } from '../context/DataContext'
import { StreakBadge } from '../components/StreakBadge'
import { WeekCalendar } from '../components/WeekCalendar'
import { StatCard } from '../components/StatCard'
import { VolumeChart } from '../components/VolumeChart'
import {
  calcStreak,
  sessionVolume,
  sessionsThisWeek,
  trainedDates,
  weeklyVolumeSeries,
} from '../lib/analytics'
import { addDays, formatDateVi, formatDuration, todayISO, weekKey } from '../lib/dates'
import { DumbbellIcon } from '../components/icons'

export function Dashboard() {
  const { displayName } = useAuth()
  const { data, toggleRestDay } = useUserData()
  const navigate = useNavigate()

  const streak = useMemo(() => calcStreak(data.sessions, data.restDays), [data.sessions, data.restDays])
  const trained = useMemo(() => trainedDates(data.sessions), [data.sessions])
  const restSet = useMemo(() => new Set(data.restDays), [data.restDays])

  const thisWeek = useMemo(() => sessionsThisWeek(data.sessions), [data.sessions])
  const lastWeekVolume = useMemo(() => {
    const lastWeekKey = weekKey(addDays(todayISO(), -7))
    return data.sessions
      .filter((s) => weekKey(s.date) === lastWeekKey)
      .reduce((sum, s) => sum + sessionVolume(s), 0)
  }, [data.sessions])

  const thisWeekVolume = useMemo(
    () => thisWeek.reduce((sum, s) => sum + sessionVolume(s), 0),
    [thisWeek],
  )

  const trend: 'up' | 'down' | 'flat' =
    lastWeekVolume === 0 ? 'flat' : thisWeekVolume > lastWeekVolume ? 'up' : thisWeekVolume < lastWeekVolume ? 'down' : 'flat'
  const trendPct = lastWeekVolume > 0 ? Math.round(((thisWeekVolume - lastWeekVolume) / lastWeekVolume) * 100) : 0

  const volumeSeries = useMemo(() => weeklyVolumeSeries(data.sessions, 8), [data.sessions])

  const recentSessions = useMemo(
    () => [...data.sessions].sort((a, b) => b.startedAt - a.startedAt).slice(0, 3),
    [data.sessions],
  )

  return (
    <div className="mx-auto max-w-md px-4 pb-28 pt-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm text-ink-secondary">Chào,</p>
          <h1 className="text-[22px] font-bold tracking-tight text-white">{displayName}</h1>
        </div>
        <div className="glass flex h-[42px] w-[42px] items-center justify-center rounded-full">
          <DumbbellIcon size={19} className="text-accent" />
        </div>
      </div>

      <StreakBadge streak={streak} />

      <div className="mt-4">
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="text-[15px] font-semibold tracking-tight text-white">Lịch tuần này</h2>
          <span className="text-[11px] text-ink-tertiary">Chạm để đánh dấu nghỉ</span>
        </div>
        <WeekCalendar trainedDates={trained} restDates={restSet} onToggleRest={toggleRestDay} />
      </div>

      <div className="mt-5 flex gap-3">
        <StatCard label="Buổi tuần này" value={String(thisWeek.length)} />
        <StatCard
          label="Volume tuần này"
          value={`${thisWeekVolume.toLocaleString('vi-VN')} kg`}
          sub={lastWeekVolume > 0 ? `${trendPct > 0 ? '+' : ''}${trendPct}% so với tuần trước` : undefined}
          trend={trend}
        />
      </div>

      <div className="mt-5">
        <VolumeChart data={volumeSeries} />
      </div>

      <div className="mt-5">
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="text-[15px] font-semibold tracking-tight text-white">Buổi tập gần đây</h2>
          <button onClick={() => navigate('/history')} className="text-[13px] font-semibold text-accent">
            Xem tất cả
          </button>
        </div>
        {recentSessions.length === 0 ? (
          <div className="glass rounded-[22px] p-6 text-center text-sm text-ink-secondary">
            Chưa có buổi tập nào. Nhấn nút + để bắt đầu!
          </div>
        ) : (
          <div className="glass overflow-hidden rounded-[22px]">
            {recentSessions.map((s, i) => (
              <button
                key={s.id}
                onClick={() => navigate(`/history/${s.id}`)}
                className={`flex w-full items-center justify-between p-4 text-left active:bg-white/[0.04] ${
                  i !== recentSessions.length - 1 ? 'border-b border-white/[0.09]' : ''
                }`}
              >
                <div>
                  <div className="text-[15px] font-semibold text-white">{s.programName || 'Buổi tập tự do'}</div>
                  <div className="text-xs text-ink-secondary">
                    {formatDateVi(s.date)} · {s.exercises.length} bài · {formatDuration(s.durationSec)}
                  </div>
                </div>
                <div className="text-[15px] font-bold text-accent">
                  {sessionVolume(s).toLocaleString('vi-VN')} kg
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
