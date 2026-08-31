import { WEEKDAY_LABELS_VI, todayISO, weekDates } from '../lib/dates'

interface Props {
  trainedDates: Set<string>
  restDates: Set<string>
  onToggleRest?: (iso: string) => void
}

export function WeekCalendar({ trainedDates, restDates, onToggleRest }: Props) {
  const dates = weekDates(todayISO())
  const today = todayISO()

  return (
    <div className="grid grid-cols-7 gap-1.5">
      {dates.map((iso, i) => {
        const trained = trainedDates.has(iso)
        const rest = restDates.has(iso)
        const isToday = iso === today
        const isFuture = iso > today
        return (
          <button
            key={iso}
            disabled={isFuture || trained}
            onClick={() => onToggleRest?.(iso)}
            className={[
              'flex flex-col items-center gap-1 rounded-xl py-2.5 transition-colors',
              trained
                ? 'bg-accent/20 text-accent'
                : rest
                  ? 'bg-surface-higher text-sky-400'
                  : 'bg-surface-raised text-gray-500',
              isToday ? 'ring-1 ring-accent/70' : '',
              isFuture ? 'opacity-40' : '',
            ].join(' ')}
          >
            <span className="text-[10px] font-medium uppercase tracking-wide">{WEEKDAY_LABELS_VI[i]}</span>
            <span className="flex h-6 w-6 items-center justify-center text-base">
              {trained ? '✅' : rest ? '💤' : '·'}
            </span>
          </button>
        )
      })}
    </div>
  )
}
