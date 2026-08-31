interface PrEvent {
  name: string
  kg: number
  reps: number
}

export function PrToast({ event, onClose }: { event: PrEvent; onClose: () => void }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-[calc(env(safe-area-inset-top)+12px)]">
      <div
        onClick={onClose}
        className="glass animate-toast pointer-events-auto flex max-w-md items-center gap-3 rounded-[22px] px-4 py-3"
        style={{ borderColor: 'rgba(255,92,26,0.4)' }}
      >
        <span className="animate-pop text-3xl">🏆</span>
        <div>
          <div className="text-sm font-bold text-accent">Kỷ lục mới (PR)!</div>
          <div className="text-xs text-gray-300">
            {event.name}: {event.kg}kg × {event.reps} reps
          </div>
        </div>
      </div>
    </div>
  )
}
