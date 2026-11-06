import { LEVELS, LEVEL_BY_ID, type LevelId } from '@/data/levels'
import { cn } from '@/lib/cn'

/**
 * A1 → C2 switcher for Study pages. The learner's own level carries a small lilac dot;
 * levels without material yet are quieter but still selectable (they show what's coming).
 */
export function LevelPills({
  value,
  mine,
  hasContent,
  onChange,
}: {
  value: LevelId
  mine: LevelId
  hasContent: (l: LevelId) => boolean
  onChange: (l: LevelId) => void
}) {
  return (
    <div className="mt-8">
      <div role="radiogroup" aria-label="Level" className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:px-0">
        {LEVELS.map(({ id }) => {
          const on = value === id
          const ready = hasContent(id)
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={`${id} ${LEVEL_BY_ID[id].name}${id === mine ? ' (your level)' : ''}${ready ? '' : ', coming soon'}`}
              onClick={() => onChange(id)}
              className={cn(
                'press relative h-10 shrink-0 rounded-full px-4 text-[14px] font-semibold transition-colors',
                on ? 'bg-ink text-white' : ready ? 'bg-[#F5F4F1] text-ink hover:bg-[#EEECE8]' : 'bg-[#F5F4F1]/60 text-muted hover:text-ink',
              )}
            >
              {id}
              {id === mine && <span aria-hidden className={cn('absolute top-1.5 right-1.5 size-1.5 rounded-full', on ? 'bg-brand-300' : 'bg-brand-400')} />}
            </button>
          )
        })}
      </div>
      <p className="mt-2.5 text-[13px] text-muted">
        {LEVEL_BY_ID[value].name}
        {value === mine ? ' · your level' : ''}
      </p>
    </div>
  )
}

/** Shown when a level has no material for this page yet. */
export function LevelComingSoon({ level, what, fallback, onFallback }: { level: LevelId; what: string; fallback?: LevelId; onFallback: (l: LevelId) => void }) {
  return (
    <div className="rounded-[24px] bg-[#FBF7F4] p-6">
      <p className="font-display text-[20px] font-bold tracking-[-0.02em]">
        {level} {what} is on the way
      </p>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        We’re writing {LEVEL_BY_ID[level].name.toLowerCase()} material now.
        {fallback ? ` ${fallback} is ready in the meantime.` : ''}
      </p>
      {fallback && (
        <button type="button" onClick={() => onFallback(fallback)} className="press mt-5 h-11 rounded-full bg-ink px-6 text-[15px] font-semibold text-white">
          Browse {fallback}
        </button>
      )}
    </div>
  )
}
