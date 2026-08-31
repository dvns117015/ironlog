import { WEEKDAY_LABELS_VI, todayISO, weekDates } from '../lib/dates'
import { CheckIcon, MoonIcon } from './icons'

interface Props {
  trainedDates: Set<string>
  restDates: Set<string>
  onToggleRest?: (iso: string) => void
}

export function WeekCalendar({ trainedDates, restDates, onToggleRest }: Props) {
  const dates = weekDates(todayISO())
  const today = todayISO()

  return (
    <div className="glass grid grid-cols-7 gap-1.5 rounded-[24px] p-4">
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
              'flex flex-col items-center gap-[7px] rounded-2xl py-2.5 transition-colors',
              trained ? 'bg-accent/[0.16]' : rest ? 'bg-info/[0.14]' : '',
              isToday && !trained ? 'ring-[1.5px] ring-accent/55' : '',
              isFuture ? 'opacity-40' : '',
            ].join(' ')}
          >
            <span
              className={[
                'text-[10px] font-semibold',
                trained ? 'text-accent' : rest ? 'text-info' : 'text-ink-tertiary',
              ].join(' ')}
            >
              {WEEKDAY_LABELS_VI[i]}
            </span>
            {trained ? (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent">
                <CheckIcon size={10} strokeWidth={3} className="text-white" />
              </span>
            ) : rest ? (
              <MoonIcon size={15} className="text-info" />
            ) : (
              <span className="h-[5px] w-[5px] rounded-full bg-ink-tertiary" />
            )}
          </button>
        )
      })}
    </div>
  )
}
