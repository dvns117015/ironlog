import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserData } from '../context/DataContext'
import { sessionVolume } from '../lib/analytics'
import { formatDateVi, formatDuration } from '../lib/dates'
import { ChevronRightIcon } from '../components/icons'

export function History() {
  const { data, deleteSession } = useUserData()
  const navigate = useNavigate()
  const [confirmId, setConfirmId] = useState<string | null>(null)

  const sessions = useMemo(() => [...data.sessions].sort((a, b) => b.startedAt - a.startedAt), [data.sessions])

  return (
    <div className="mx-auto max-w-md px-4 pb-28 pt-7">
      <h1 className="mb-5 text-[28px] font-bold tracking-tight text-white">Lịch sử</h1>

      {sessions.length === 0 ? (
        <div className="glass rounded-[22px] p-8 text-center text-sm text-ink-secondary">
          Chưa có buổi tập nào được ghi lại.
        </div>
      ) : (
        <div className="glass overflow-hidden rounded-[22px]">
          {sessions.map((s, i) => (
            <div key={s.id} className={i !== sessions.length - 1 ? 'border-b border-white/[0.09]' : ''}>
              <button onClick={() => navigate(`/history/${s.id}`)} className="flex w-full items-center gap-3 p-4 text-left active:bg-white/[0.04]">
                <div className="min-w-0 flex-1">
                  <div className="text-[15px] font-semibold text-white">{s.programName || 'Buổi tập tự do'}</div>
                  <div className="mt-0.5 text-xs text-ink-secondary">
                    {formatDateVi(s.date)} · {s.exercises.length} bài · {formatDuration(s.durationSec)}
                  </div>
                </div>
                <div className="shrink-0 text-[15px] font-bold text-accent">{sessionVolume(s).toLocaleString('vi-VN')} kg</div>
                <ChevronRightIcon size={14} className="shrink-0 text-ink-tertiary" />
              </button>
              <div className="flex justify-end px-4 pb-2.5">
                {confirmId === s.id ? (
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-ink-secondary">Xoá buổi này?</span>
                    <button onClick={() => setConfirmId(null)} className="font-semibold text-ink-secondary">
                      Huỷ
                    </button>
                    <button
                      onClick={() => {
                        deleteSession(s.id)
                        setConfirmId(null)
                      }}
                      className="font-semibold text-bad"
                    >
                      Xoá
                    </button>
                  </div>
                ) : (
                  <button onClick={() => setConfirmId(s.id)} className="text-xs font-semibold text-ink-tertiary">
                    Xoá
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
