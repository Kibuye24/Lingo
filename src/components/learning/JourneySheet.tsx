import { useNavigate } from 'react-router-dom'
import { Check, ChevronDown, ChevronRight } from 'lucide-react'
import { LANGUAGES, LANGUAGE_ORDER, type LanguageCode } from '@/data/languages'
import { LEVELS, type LevelId } from '@/data/levels'
import { levelProgress } from '@/lib/progress'
import { useLearner } from '@/state/learner'
import { cn } from '@/lib/cn'
import { BottomSheet } from '@/components/ui/BottomSheet'
import { Flag } from '@/components/ui/Flag'
import { LevelBadge } from './LevelBadge'

/** The pill that opens the journey sheet: flag · language · level. */
export function JourneyButton({ lang, level, onClick, className }: { lang: LanguageCode; level: LevelId; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      className={cn('press flex h-14 items-center gap-3 rounded-[18px] bg-white px-4 text-left shadow-soft ring-1 ring-black/[0.03] transition-shadow hover:shadow-lift', className ?? 'w-full sm:w-auto sm:min-w-[300px]')}
    >
      <Flag code={lang} className="size-7" />
      <span className="flex-1 text-[16px] font-semibold">
        {LANGUAGES[lang].name} <span className="font-normal text-muted">·</span> {level}
      </span>
      <ChevronDown className="size-5 text-muted" />
    </button>
  )
}

interface Props {
  open: boolean
  onClose: () => void
  lang: LanguageCode
  onLanguage: (code: LanguageCode) => void
}

/** Choose a language and level; levels with lessons open that course on Learn. */
export function JourneySheet({ open, onClose, lang, onLanguage }: Props) {
  const navigate = useNavigate()
  const { state, isEnrolled } = useLearner()
  const completed = state.languages[lang]?.completedLessons ?? []

  const openLevel = () => {
    onClose()
    navigate(`/learn?lang=${lang}`)
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Language & level" description="Choose what you’re learning. Levels unlock in order.">
      <div className="no-scrollbar -mx-6 max-h-[70dvh] overflow-y-auto px-6 pb-1">
        {/* Languages — soft pills */}
        <div role="radiogroup" aria-label="Language" className="flex flex-wrap gap-2">
          {LANGUAGE_ORDER.map((code) => {
            const selected = code === lang
            return (
              <button
                key={code}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onLanguage(code)}
                className={cn(
                  'press inline-flex h-11 items-center gap-2 rounded-full pr-4 pl-1.5 text-[15px] font-semibold transition-colors',
                  selected ? 'bg-brand-50 text-brand-600 ring-1 ring-brand-200' : 'bg-[#F5F4F1] text-ink hover:bg-[#EEECE8]',
                )}
              >
                <Flag code={code} className="size-8" />
                {LANGUAGES[code].name}
                {selected ? <Check className="size-4" strokeWidth={3} /> : !isEnrolled(code) && <span className="text-[11px] font-medium text-muted">New</span>}
              </button>
            )
          })}
        </div>

        {/* Levels — calm cream rows */}
        <p className="mt-8 mb-3 text-[15px] font-bold">Levels</p>
        <ol className="space-y-2">
          {LEVELS.map((level) => {
            const p = levelProgress(lang, level.id, completed)
            const active = p.status === 'active'
            const preparing = p.status === 'preparing'
            return (
              <li key={level.id}>
                <button
                  type="button"
                  onClick={openLevel}
                  disabled={preparing}
                  className={cn(
                    'group w-full rounded-[20px] px-4 py-3.5 text-left transition-colors',
                    preparing ? 'cursor-default bg-[#FBF7F4] opacity-70' : 'press',
                    active ? 'bg-brand-50 ring-1 ring-brand-100' : !preparing && 'bg-[#FBF7F4] hover:bg-[#F5F2EE]',
                  )}
                >
                  <span className="flex items-center gap-3">
                    <LevelBadge level={level.id} muted={preparing} size="sm" className="bg-white" />
                    <span className="min-w-0 flex-1">
                      <span className={cn('block text-[16px] font-bold', preparing && 'text-ink-soft')}>{level.name}</span>
                      <span className="block truncate text-[13px] text-muted">{level.blurb}</span>
                    </span>
                    {p.status === 'done' ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-2.5 py-1 text-[11px] font-bold text-brand-600">
                        <Check className="size-3" strokeWidth={3} /> Done
                      </span>
                    ) : active ? (
                      <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-brand-600">Current</span>
                    ) : preparing ? (
                      <span className="text-[12px] text-muted">Soon</span>
                    ) : null}
                    {!preparing && <ChevronRight className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />}
                  </span>
                  {active && (
                    <span className="mt-3 block pl-12">
                      <span className="block h-1.5 overflow-hidden rounded-full bg-white">
                        <span className="block h-full rounded-full bg-brand-500" style={{ width: `${Math.max(p.ratio * 100, p.done ? 3 : 0)}%` }} />
                      </span>
                      <span className="mt-1.5 block text-[12px] text-brand-600">{Math.round(p.ratio * 100)}% complete</span>
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </BottomSheet>
  )
}
