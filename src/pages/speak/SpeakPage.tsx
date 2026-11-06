import { useSearchParams } from 'react-router-dom'
import { useLearner } from '@/state/learner'
import { cn } from '@/lib/cn'
import { D2, D2TopBar } from '@/components/brand/StudyShell'
import { useWhiteSurface } from '@/lib/useWhiteSurface'
import { PracticeMode } from './PracticeMode'
import { TranslateMode } from './TranslateMode'

type Mode = 'practice' | 'translate'

/**
 * Speak — Lingo's two out-loud modes:
 *  • Practice: talk with Lingo about anything, or pick a real-life topic.
 *  • Translate: a travel companion — say it in English, hear and show it in the local language.
 * UI only for now: speech capture, AI replies and live translation are integration points.
 */
export function SpeakPage() {
  const { state } = useLearner()
  useWhiteSurface()
  const [params, setParams] = useSearchParams()
  // Speak uses the learner's active language (switched from Learn).
  const lang = state.activeLanguage ?? 'fr'
  const mode: Mode = params.get('mode') === 'translate' ? 'translate' : 'practice'
  const setMode = (m: Mode) => setParams(m === 'translate' ? { mode: m } : {}, { replace: true })

  return (
    <div className="mx-auto max-w-[1040px] px-6 sm:px-8">
      <D2TopBar lang={lang} />

      {/* Mode toggle — quiet segmented control */}
      <div role="tablist" aria-label="Speak mode" className={cn('relative mt-10 grid h-12 grid-cols-2 rounded-full p-1 sm:max-w-[360px]', D2.soft)}>
        <span
          aria-hidden
          className={cn(
            'absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-soft transition-transform duration-500 ease-[var(--ease-out-soft)]',
            mode === 'translate' && 'translate-x-full',
          )}
        />
        {(['practice', 'translate'] as const).map((id) => (
          <button
            key={id}
            role="tab"
            aria-selected={mode === id}
            onClick={() => setMode(id)}
            className={cn('relative z-10 rounded-full text-[15px] font-semibold capitalize transition-colors', mode === id ? 'text-ink' : 'text-muted hover:text-ink')}
          >
            {id}
          </button>
        ))}
      </div>

      <div key={mode} className="animate-rise">
        {mode === 'practice' ? <PracticeMode lang={lang} /> : <TranslateMode lang={lang} />}
      </div>
    </div>
  )
}
