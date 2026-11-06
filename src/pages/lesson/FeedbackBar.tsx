import { useMemo } from 'react'
import { CircleCheck, Sparkles } from 'lucide-react'
import type { Language } from '@/data/languages'
import type { Exercise } from '@/lib/exercises'
import { cn } from '@/lib/cn'
import type { Status } from './LessonSession'

const PRAISE = ['Nice work!', 'Exactly right', 'Great — that’s it', 'Spot on']
const NUDGE = ['Almost there', 'Not quite', 'Good try']

interface Props {
  exercise?: Exercise
  status: Status
  canCheck: boolean
  onPrimary: () => void
  language: Language
}

/** Sticky footer: Check / Continue, with gentle feedback after an answer. */
export function FeedbackBar({ exercise, status, canCheck, onPrimary, language }: Props) {
  const praise = useMemo(() => PRAISE[Math.floor(Math.random() * PRAISE.length)], [exercise])
  const nudge = useMemo(() => NUDGE[Math.floor(Math.random() * NUDGE.length)], [exercise])
  if (!exercise) return null
  const isIntro = exercise.kind === 'intro'
  const label = isIntro ? 'Continue' : status === 'answering' ? 'Check' : 'Continue'

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 pb-[max(env(safe-area-inset-bottom),20px)] transition-colors duration-300',
        status === 'correct' ? 'bg-brand-50' : status === 'wrong' ? 'bg-[#FFF5F1]' : 'bg-white/90 backdrop-blur',
      )}
    >
      <div className="mx-auto flex max-w-xl flex-col gap-4 px-6 pt-5">
        {status !== 'answering' && (
          <div aria-live="polite" className="flex animate-rise gap-3">
            {status === 'correct' ? <CircleCheck className="mt-0.5 size-6 shrink-0 text-brand-500" /> : <Sparkles className="mt-0.5 size-6 shrink-0 text-peach-600" />}
            <div>
              <p className={cn('text-[17px] font-bold', status === 'correct' ? 'text-brand-600' : 'text-peach-600')}>{status === 'correct' ? praise : nudge}</p>
              <p className="mt-0.5 text-[14px] text-ink-soft">
                {status === 'wrong' && 'The answer is '}
                <span lang={language.locale} className="font-semibold">{exercise.phrase.text}</span> — “{exercise.phrase.translation}”
                {status === 'wrong' && <span className="text-muted"> We’ll come back to it.</span>}
              </p>
            </div>
          </div>
        )}
        <button
          type="button"
          disabled={!canCheck}
          onClick={onPrimary}
          className="press h-14 w-full rounded-full bg-ink text-[16px] font-bold text-white transition-colors disabled:bg-[#EEECE8] disabled:text-muted"
        >
          {label}
        </button>
      </div>
    </div>
  )
}
