import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useUserData } from '../context/DataContext'
import { calcPRs, sessionVolume } from '../lib/analytics'
import { useMemo } from 'react'

export function Profile() {
  const { displayName, email, logout } = useAuth()
  const { data } = useUserData()
  const navigate = useNavigate()

  const totalVolume = useMemo(() => data.sessions.reduce((s, x) => s + sessionVolume(x), 0), [data.sessions])
  const totalPRs = useMemo(() => calcPRs(data.sessions).size, [data.sessions])

  const onLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="mx-auto max-w-md px-4 pb-28 pt-7">
      <div className="mb-6 flex flex-col items-center gap-2 pt-4">
        <div
          className="flex h-20 w-20 items-center justify-center rounded-full text-3xl font-bold text-white"
          style={{ background: 'linear-gradient(160deg,#ff8a52,#ff5c1a)', boxShadow: '0 6px 16px rgba(255,92,26,0.4)' }}
        >
          {displayName?.slice(0, 1).toUpperCase()}
        </div>
        <h1 className="text-lg font-bold tracking-tight text-white">{displayName}</h1>
        <p className="text-xs text-ink-secondary">{email}</p>
      </div>

      <div className="glass mb-6 flex overflow-hidden rounded-[22px]">
        <div className="flex-1 border-r border-white/[0.09] p-4 text-center">
          <div className="text-xl font-bold text-white">{data.sessions.length}</div>
          <div className="mt-0.5 text-[11px] text-ink-secondary">Buổi tập</div>
        </div>
        <div className="flex-1 border-r border-white/[0.09] p-4 text-center">
          <div className="text-xl font-bold text-accent">{totalVolume.toLocaleString('vi-VN')}</div>
          <div className="mt-0.5 text-[11px] text-ink-secondary">Tổng kg</div>
        </div>
        <div className="flex-1 p-4 text-center">
          <div className="text-xl font-bold text-white">{totalPRs}</div>
          <div className="mt-0.5 text-[11px] text-ink-secondary">Kỷ lục PR</div>
        </div>
      </div>

      <button onClick={onLogout} className="glass w-full rounded-2xl py-3.5 text-sm font-semibold text-bad">
        Đăng xuất
      </button>

      <div className="mt-4 flex justify-center gap-4 text-xs text-ink-tertiary">
        <Link to="/privacy" className="underline">
          Chính sách bảo mật
        </Link>
        <Link to="/terms" className="underline">
          Điều khoản sử dụng
        </Link>
      </div>
    </div>
  )
}
