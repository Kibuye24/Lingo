import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Check, Volume2 } from 'lucide-react'
import type { Lesson, Phrase } from '@/data/course'
import { LANGUAGES, type LanguageCode } from '@/data/languages'
import type { useSpeech } from '@/lib/speech'
import { useLearner } from '@/state/learner'
import { cn } from '@/lib/cn'

interface Props {
  lang: LanguageCode
  title: string
  phrases: Phrase[]
  lesson?: Lesson
  review: boolean
  minutes: number
  accuracy: number
  backTo: string
  speech: ReturnType<typeof useSpeech>
  checkpoint?: boolean
}

export function LessonSummary({ lang, title, phrases, lesson, review, minutes, accuracy, backTo, speech, checkpoint }: Props) {
  const navigate = useNavigate()
  const { course } = useLearner()
  const snap = course(lang)
  const language = LANGUAGES[lang]
  const next = snap.nextLesson
  const unitFinished = lesson && snap.currentUnit.number !== lesson.unitNumber
  const showNext = next && !review

  return (
    <div className="min-h-dvh bg-white">
      <div className="mx-auto max-w-xl px-6 pt-[max(env(safe-area-inset-top),40px)] pb-16 sm:pt-20">
        <span className="grid size-16 animate-[pop_0.5s_var(--ease-out-soft)] place-items-center rounded-full bg-brand-500 text-white">
          <Check className="size-8" strokeWidth={2.6} />
        </span>
        <p className="mt-8 text-[15px] text-muted">
          {checkpoint ? 'Checkpoint complete' : review ? 'Review complete' : unitFinished ? 'Module complete' : 'Lesson complete'}
        </p>
        <h1 className="mt-1 text-[38px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[44px]">{title}</h1>
        <p className="mt-2 text-[16px] text-muted">
          {accuracy >= 90 ? 'Beautifully done.' : accuracy >= 60 ? 'Good work — it’s sticking.' : 'Every attempt counts. These will feel easier next time.'}
        </p>

        {/* Stats — big numbers, no boxes */}
        <dl className="mt-10 grid grid-cols-3 gap-6">
          {[
            { k: 'Phrases', v: phrases.length },
            { k: 'Accuracy', v: `${accuracy}%` },
            { k: 'Minutes', v: minutes },
          ].map(({ k, v }) => (
            <div key={k}>
              <dd className="font-display text-[34px] leading-none font-extrabold tracking-[-0.04em]">{v}</dd>
              <dt className="mt-1.5 text-[13px] text-muted">{k}</dt>
            </div>
          ))}
        </dl>

        <section className="mt-14">
          <h2 className="mb-5 text-[20px] font-bold tracking-[-0.02em]">{review || checkpoint ? 'Phrases you reviewed' : 'Phrases you learned'}</h2>
          <ul className="space-y-3">
            {phrases.map((p) => (
              <li key={p.id} className="flex items-center gap-4 rounded-[20px] bg-[#FBF7F4] px-5 py-4">
                <span className="min-w-0 flex-1">
                  <span lang={language.locale} className="block font-display text-[17px] font-bold tracking-[-0.02em]">{p.text}</span>
                  <span className="block text-[13px] text-muted">{p.translation}</span>
                </span>
                <button
                  type="button"
                  onClick={() => speech.play(p.text)}
                  disabled={!speech.available}
                  aria-label={`Listen to “${p.text}”`}
                  className={cn('press grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink shadow-soft disabled:opacity-40', speech.playing === p.text && 'text-brand-500')}
                >
                  <Volume2 className="size-[18px]" />
                </button>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 space-y-2.5">
          {showNext ? (
            <button
              type="button"
              onClick={() => navigate(`/lesson/${next.id}`)}
              className="press flex h-15 w-full items-center justify-between rounded-full bg-ink py-2 pr-2 pl-6 text-left text-white"
            >
              <span className="min-w-0">
                <span className="block text-[12px] text-white/60">Next lesson</span>
                <span className="block truncate text-[16px] font-bold">{next.title}</span>
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink">
                <ArrowRight className="size-5" />
              </span>
            </button>
          ) : (
            <Link to={`/learn?lang=${lang}`} className="press flex h-14 w-full items-center justify-center rounded-full bg-ink text-[16px] font-bold text-white">
              Back to {language.name}
            </Link>
          )}
          <Link
            to={showNext ? backTo : '/'}
            className="press flex h-14 w-full items-center justify-center rounded-full bg-[#F5F4F1] text-[16px] font-semibold text-ink transition-colors hover:bg-[#EEECE8]"
          >
            {showNext ? (lesson ? `Back to Module ${lesson.unitNumber}` : 'Back') : 'Home'}
          </Link>
        </div>
      </div>
    </div>
  )
}
