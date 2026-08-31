export function StreakBadge({ streak }: { streak: number }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-br from-accent to-accent-dark px-5 py-4 shadow-card">
      <div className="text-4xl leading-none">🔥</div>
      <div>
        <div className="text-3xl font-extrabold leading-none text-white">{streak}</div>
        <div className="mt-1 text-xs font-medium uppercase tracking-wide text-white/85">
          ngày liên tục
        </div>
      </div>
    </div>
  )
}
