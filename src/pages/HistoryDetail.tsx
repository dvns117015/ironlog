import { useNavigate, useParams } from 'react-router-dom'
import { useUserData } from '../context/DataContext'
import { sessionVolume } from '../lib/analytics'
import { formatDateVi, formatDuration } from '../lib/dates'

export function HistoryDetail() {
  const { id } = useParams()
  const { data, deleteSession } = useUserData()
  const navigate = useNavigate()
  const session = data.sessions.find((s) => s.id === id)

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center text-gray-500">Không tìm thấy buổi tập.</div>
    )
  }

  const onDelete = () => {
    if (confirm('Xoá buổi tập này khỏi lịch sử?')) {
      deleteSession(session.id)
      navigate('/history', { replace: true })
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 pb-28 pt-6">
      <div className="mb-4 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-xl text-gray-400">
          ←
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-white">{session.programName || 'Buổi tập tự do'}</h1>
          <p className="text-xs text-gray-500">{formatDateVi(session.date)}</p>
        </div>
        <button onClick={onDelete} className="text-sm font-semibold text-red-400">
          Xoá
        </button>
      </div>

      <div className="mb-4 flex gap-3">
        <div className="flex-1 rounded-2xl bg-surface-raised p-3 text-center shadow-card">
          <div className="text-[11px] uppercase text-gray-500">Thời gian</div>
          <div className="text-lg font-bold text-white">{formatDuration(session.durationSec)}</div>
        </div>
        <div className="flex-1 rounded-2xl bg-surface-raised p-3 text-center shadow-card">
          <div className="text-[11px] uppercase text-gray-500">Volume</div>
          <div className="text-lg font-bold text-accent">{sessionVolume(session).toLocaleString('vi-VN')} kg</div>
        </div>
        <div className="flex-1 rounded-2xl bg-surface-raised p-3 text-center shadow-card">
          <div className="text-[11px] uppercase text-gray-500">Số bài</div>
          <div className="text-lg font-bold text-white">{session.exercises.length}</div>
        </div>
      </div>

      <div className="space-y-3">
        {session.exercises.map((ex) => (
          <div key={ex.id} className="rounded-2xl bg-surface-raised p-3 shadow-card">
            <div className="mb-2 flex items-center gap-2">
              <span className="text-xl">{ex.icon}</span>
              <div>
                <div className="text-sm font-bold text-white">{ex.name}</div>
                <div className="text-xs text-gray-500">{ex.muscle}</div>
              </div>
            </div>
            <div className="space-y-1">
              {ex.sets.map((set, i) => (
                <div
                  key={set.id}
                  className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-sm ${
                    set.done ? 'bg-accent/10 text-white' : 'bg-surface-higher/50 text-gray-500'
                  }`}
                >
                  <span className="font-semibold">Hiệp {i + 1}</span>
                  <span>
                    {set.kg}kg × {set.reps} reps {set.done ? '✓' : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
