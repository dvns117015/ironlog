import { NavLink, useNavigate } from 'react-router-dom'
import { BookIcon, HistoryIcon, HomeIcon, PlusIcon, UserIcon } from './icons'

const items = [
  { to: '/', label: 'Tổng quan', Icon: HomeIcon },
  { to: '/history', label: 'Lịch sử', Icon: HistoryIcon },
  { to: '/exercises', label: 'Bài tập', Icon: BookIcon },
  { to: '/profile', label: 'Cá nhân', Icon: UserIcon },
]

export function BottomNav() {
  const navigate = useNavigate()
  return (
    <nav className="glass fixed inset-x-0 bottom-0 z-30 border-x-0 border-b-0 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-md items-center px-2">
        {items.slice(0, 2).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              [
                'flex flex-1 flex-col items-center gap-1 py-3.5 text-[10px] font-semibold',
                isActive ? 'text-accent' : 'text-ink-secondary',
              ].join(' ')
            }
          >
            <item.Icon size={23} />
            {item.label}
          </NavLink>
        ))}

        <div className="flex flex-1 items-center justify-center">
          <button
            onClick={() => navigate('/workout/new')}
            className="-mt-[18px] flex h-[50px] w-[50px] items-center justify-center rounded-full bg-accent text-white shadow-lg shadow-accent/45 active:scale-95"
            aria-label="Tạo buổi tập mới"
          >
            <PlusIcon size={22} strokeWidth={2.2} />
          </button>
        </div>

        {items.slice(2).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'flex flex-1 flex-col items-center gap-1 py-3.5 text-[10px] font-semibold',
                isActive ? 'text-accent' : 'text-ink-secondary',
              ].join(' ')
            }
          >
            <item.Icon size={23} />
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
