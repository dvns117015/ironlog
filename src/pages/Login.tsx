import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { isSupabaseConfigured } from '../lib/supabaseClient'

export function Login() {
  const { userId, login, register } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (userId) navigate('/', { replace: true })
  }, [userId, navigate])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setInfo('')
    setLoading(true)
    const res = mode === 'login' ? await login(email, password) : await register(email, displayName, password)
    setLoading(false)
    if (!res.ok) {
      setError(res.error)
      return
    }
    if (mode === 'register') {
      setInfo('Đã tạo tài khoản! Kiểm tra email để xác nhận, sau đó đăng nhập.')
      setMode('login')
    }
    // nếu đã có phiên đăng nhập ngay (email xác nhận tắt), useEffect ở trên sẽ tự chuyển trang
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="mb-8 flex flex-col items-center gap-2">
        <div
          className="flex h-16 w-16 items-center justify-center rounded-[26px] text-3xl"
          style={{ background: 'linear-gradient(160deg,#ff8a52,#ff5c1a)', boxShadow: '0 6px 16px rgba(255,92,26,0.4)' }}
        >
          🏋️
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white">IronLog</h1>
        <p className="text-sm text-ink-secondary">Nhật ký tập gym của bạn</p>
      </div>

      {!isSupabaseConfigured && (
        <div className="mb-4 w-full max-w-sm rounded-2xl bg-bad/10 px-4 py-3 text-xs text-bad">
          Chưa cấu hình Supabase (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY). Xem file .env.example.
        </div>
      )}

      <form onSubmit={submit} className="w-full max-w-sm space-y-3">
        <div className="glass flex rounded-2xl p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 rounded-xl py-2 text-sm font-semibold transition-colors ${
              mode === 'login' ? 'bg-accent text-white' : 'text-ink-secondary'
            }`}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`flex-1 rounded-xl py-2 text-sm font-semibold transition-colors ${
              mode === 'register' ? 'bg-accent text-white' : 'text-ink-secondary'
            }`}
          >
            Đăng ký
          </button>
        </div>

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          type="email"
          autoCapitalize="none"
          className="glass w-full rounded-2xl px-4 py-3 text-white placeholder-ink-secondary outline-none"
        />

        {mode === 'register' && (
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Tên hiển thị"
            className="glass w-full rounded-2xl px-4 py-3 text-white placeholder-ink-secondary outline-none"
          />
        )}

        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Mật khẩu"
          type="password"
          className="glass w-full rounded-2xl px-4 py-3 text-white placeholder-ink-secondary outline-none"
        />

        {error && <p className="text-sm font-medium text-bad">{error}</p>}
        {info && <p className="text-sm font-medium text-good">{info}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-accent py-3 text-sm font-semibold text-white active:scale-[0.98] disabled:opacity-60"
        >
          {loading ? 'Đang xử lý…' : mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
        </button>

        <p className="pt-2 text-center text-xs text-ink-tertiary">
          Bằng việc tiếp tục, bạn đồng ý với{' '}
          <Link to="/terms" className="text-accent">
            Điều khoản sử dụng
          </Link>{' '}
          và{' '}
          <Link to="/privacy" className="text-accent">
            Chính sách bảo mật
          </Link>
          .
        </p>
      </form>
    </div>
  )
}
