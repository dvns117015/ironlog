import { NavLink, useNavigate } from 'react-router-dom'

const items = [
  { to: '/', label: 'Tổng quan', icon: '🏠' },
  { to: '/history', label: 'Lịch sử', icon: '📜' },
  { to: '/exercises', label: 'Bài tập', icon: '📚' },
  { to: '/profile', label: 'Cá nhân', icon: '👤' },
]

export function BottomNav() {
  const navigate = useNavigate()
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-surface-border bg-surface/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-md items-center justify-between px-2">
        {items.slice(0, 2).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              [
                'flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium',
                isActive ? 'text-accent' : 'text-gray-500',
              ].join(' ')
            }
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}

        <div className="flex flex-1 items-center justify-center">
          <button
            onClick={() => navigate('/workout/new')}
            className="-mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-3xl font-bold text-white shadow-lg shadow-accent/40 active:scale-95"
            aria-label="Tạo buổi tập mới"
          >
            +
          </button>
        </div>

        {items.slice(2).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium',
                isActive ? 'text-accent' : 'text-gray-500',
              ].join(' ')
            }
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
