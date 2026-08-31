import type { ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function base(props: IconProps, children: ReactNode) {
  const { size = 20, ...rest } = props
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const HomeIcon = (p: IconProps) => base(p, <><path d="M4 11.5 12 4l8 7.5" /><path d="M6 10v9h12v-9" /></>)

export const HistoryIcon = (p: IconProps) =>
  base(p, <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l3 2" /><path d="M9 2h6" /></>)

export const BookIcon = (p: IconProps) =>
  base(p, <><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5" /><path d="M4 4.5v17" /></>)

export const UserIcon = (p: IconProps) =>
  base(p, <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c1-3.5 4-5.5 7-5.5s6 2 7 5.5" /></>)

export const PlusIcon = (p: IconProps) => base(p, <path d="M12 5v14M5 12h14" />)

export const MinusIcon = (p: IconProps) => base(p, <path d="M5 12h14" />)

export const CheckIcon = (p: IconProps) => base(p, <path d="M5 13l4 4L19 7" />)

export const XIcon = (p: IconProps) => base(p, <path d="M6 6l12 12M18 6 6 18" />)

export const ChevronLeftIcon = (p: IconProps) => base(p, <path d="M15 18l-6-6 6-6" />)

export const ChevronRightIcon = (p: IconProps) => base(p, <path d="M9 6l6 6-6 6" />)

export const SearchIcon = (p: IconProps) => base(p, <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>)

export const PauseIcon = ({ size = 20, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
)

export const PlayIcon = ({ size = 20, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M7 4.5v15l13-7.5-13-7.5Z" />
  </svg>
)

export const FlameIcon = ({ size = 20, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}>
    <path d="M12 2c2.2 3.8-2.6 5.1-2.6 8.6a2.6 2.6 0 0 0 5.2 0c0-1.2-.7-2-.7-2 1.7.9 2.6 2.6 2.6 4.3a5 5 0 0 1-10 0c0-4 3.2-6 5.5-10.9Z" />
  </svg>
)

export const MoonIcon = ({ size = 20, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}>
    <path d="M21 12.5A9 9 0 1 1 11.5 3a7 7 0 0 0 9.5 9.5Z" />
  </svg>
)

export const DumbbellIcon = (p: IconProps) =>
  base(
    p,
    <>
      <rect x="2.5" y="9.5" width="3" height="5" rx="1" />
      <rect x="18.5" y="9.5" width="3" height="5" rx="1" />
      <rect x="6" y="8" width="3" height="8" rx="1" />
      <rect x="15" y="8" width="3" height="8" rx="1" />
      <path d="M9 12h6" />
    </>,
  )

export const TrendUpIcon = (p: IconProps) => base(p, <path d="M4 15l5-5 4 4 7-8" />)
export const TrendDownIcon = (p: IconProps) => base(p, <path d="M4 8l5 5 4-4 7 8" />)
