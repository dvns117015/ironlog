import { useNavigate, useParams } from 'react-router-dom'
import { useUserData } from '../context/DataContext'
import { sessionVolume } from '../lib/analytics'
import { formatDateVi, formatDuration } from '../lib/dates'
import { CheckIcon } from '../components/icons'

export function HistoryDetail() {
  const { id } = useParams()
  const { data, deleteSession } = useUserData()
  const navigate = useNavigate()
  const session = data.sessions.find((s) => s.id === id)

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center text-ink-secondary">Không tìm thấy buổi tập.</div>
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
        <button onClick={() => navigate(-1)} className="text-xl text-ink-secondary">
          ←
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold tracking-tight text-white">{session.programName || 'Buổi tập tự do'}</h1>
          <p className="text-xs text-ink-secondary">{formatDateVi(session.date)}</p>
        </div>
        <button onClick={onDelete} className="text-sm font-semibold text-bad">
          Xoá
        </button>
      </div>

      <div className="mb-4 flex gap-3">
        <div className="glass flex-1 rounded-[20px] p-3 text-center">
          <div className="text-[11px] text-ink-secondary">Thời gian</div>
          <div className="text-lg font-bold text-white">{formatDuration(session.durationSec)}</div>
        </div>
        <div className="glass flex-1 rounded-[20px] p-3 text-center">
          <div className="text-[11px] text-ink-secondary">Volume</div>
          <div className="text-lg font-bold text-accent">{sessionVolume(session).toLocaleString('vi-VN')} kg</div>
        </div>
        <div className="glass flex-1 rounded-[20px] p-3 text-center">
          <div className="text-[11px] text-ink-secondary">Số bài</div>
          <div className="text-lg font-bold text-white">{session.exercises.length}</div>
        </div>
      </div>

      <div className="space-y-3">
        {session.exercises.map((ex) => (
          <div key={ex.id} className="glass rounded-[24px] p-4">
            <div className="mb-2.5 flex items-center gap-2.5">
              <div className="glass-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl text-lg">
                {ex.icon}
              </div>
              <div>
                <div className="text-[15px] font-semibold text-white">{ex.name}</div>
                <div className="text-xs text-ink-secondary">{ex.muscle}</div>
              </div>
            </div>
            <div className="space-y-1">
              {ex.sets.map((set, i) => (
                <div
                  key={set.id}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm ${
                    set.done ? 'text-white' : 'text-ink-tertiary'
                  }`}
                >
                  <span className="font-semibold">Hiệp {i + 1}</span>
                  <span className="flex items-center gap-1.5">
                    {set.kg}kg × {set.reps} reps
                    {set.done && <CheckIcon size={13} strokeWidth={2.6} className="text-accent" />}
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
