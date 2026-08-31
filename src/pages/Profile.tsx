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
    <div className="mx-auto max-w-md px-4 pb-28 pt-6">
      <div className="mb-6 flex flex-col items-center gap-2 pt-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-3xl font-bold text-white">
          {displayName?.slice(0, 1).toUpperCase()}
        </div>
        <h1 className="text-lg font-bold text-white">{displayName}</h1>
        <p className="text-xs text-gray-500">{email}</p>
      </div>

      <div className="mb-6 flex gap-3">
        <div className="flex-1 rounded-2xl bg-surface-raised p-4 text-center shadow-card">
          <div className="text-xl font-bold text-white">{data.sessions.length}</div>
          <div className="text-[11px] uppercase text-gray-500">Buổi tập</div>
        </div>
        <div className="flex-1 rounded-2xl bg-surface-raised p-4 text-center shadow-card">
          <div className="text-xl font-bold text-accent">{totalVolume.toLocaleString('vi-VN')}</div>
          <div className="text-[11px] uppercase text-gray-500">Tổng kg</div>
        </div>
        <div className="flex-1 rounded-2xl bg-surface-raised p-4 text-center shadow-card">
          <div className="text-xl font-bold text-white">{totalPRs}</div>
          <div className="text-[11px] uppercase text-gray-500">Kỷ lục PR</div>
        </div>
      </div>

      <button
        onClick={onLogout}
        className="w-full rounded-xl bg-surface-raised py-3.5 text-sm font-bold text-red-400 shadow-card"
      >
        Đăng xuất
      </button>

      <div className="mt-4 flex justify-center gap-4 text-xs text-gray-600">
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
