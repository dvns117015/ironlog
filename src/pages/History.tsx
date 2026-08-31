import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserData } from '../context/DataContext'
import { sessionVolume } from '../lib/analytics'
import { formatDateVi, formatDuration } from '../lib/dates'

export function History() {
  const { data, deleteSession } = useUserData()
  const navigate = useNavigate()
  const [confirmId, setConfirmId] = useState<string | null>(null)

  const sessions = useMemo(() => [...data.sessions].sort((a, b) => b.startedAt - a.startedAt), [data.sessions])

  return (
    <div className="mx-auto max-w-md px-4 pb-28 pt-6">
      <h1 className="mb-4 text-xl font-bold text-white">Lịch sử tập luyện</h1>

      {sessions.length === 0 ? (
        <div className="rounded-2xl bg-surface-raised p-8 text-center text-sm text-gray-500">
          Chưa có buổi tập nào được ghi lại.
        </div>
      ) : (
        <div className="space-y-2">
          {sessions.map((s) => (
            <div key={s.id} className="rounded-2xl bg-surface-raised p-4 shadow-card">
              <button onClick={() => navigate(`/history/${s.id}`)} className="w-full text-left">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-white">{s.programName || 'Buổi tập tự do'}</div>
                    <div className="mt-0.5 text-xs text-gray-500">
                      {formatDateVi(s.date)} · {s.exercises.length} bài · {formatDuration(s.durationSec)}
                    </div>
                  </div>
                  <div className="text-sm font-bold text-accent">{sessionVolume(s).toLocaleString('vi-VN')} kg</div>
                </div>
              </button>
              <div className="mt-2 flex justify-end">
                {confirmId === s.id ? (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-gray-500">Xoá buổi này?</span>
                    <button onClick={() => setConfirmId(null)} className="font-semibold text-gray-400">
                      Huỷ
                    </button>
                    <button onClick={() => { deleteSession(s.id); setConfirmId(null) }} className="font-semibold text-red-400">
                      Xoá
                    </button>
                  </div>
                ) : (
                  <button onClick={() => setConfirmId(s.id)} className="text-xs font-semibold text-gray-600">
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
