import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import { COURSES } from '@/data/course'
import { LANGUAGES, isLanguageCode, type LanguageCode } from '@/data/languages'
import { LEVEL_BY_ID, formatDuration } from '@/data/levels'
import { currentLevel, levelProgress } from '@/lib/progress'
import { useWhiteSurface } from '@/lib/useWhiteSurface'
import { useLearner } from '@/state/learner'
import { cn } from '@/lib/cn'
import { Flag } from '@/components/ui/Flag'
import { Photo } from '@/components/ui/Photo'
import { JourneySheet } from '@/components/learning/JourneySheet'
import { LevelBadge } from '@/components/learning/LevelBadge'
import { D2, D2TopBar } from '@/components/brand/StudyShell'

/**
 * Learn — the whole course at a glance: pick a language/level, continue where you are,
 * and see every module with its progress.
 */
export function LearnPage() {
  useWhiteSurface()
  const { state, isEnrolled, setActiveLanguage } = useLearner()
  const [params, setParams] = useSearchParams()
  const fromUrl = params.get('lang')
  const [lang, setLang] = useState<LanguageCode>(isLanguageCode(fromUrl) ? fromUrl : (state.activeLanguage ?? 'fr'))
  const [journeyOpen, setJourneyOpen] = useState(false)

  useEffect(() => {
    if (isLanguageCode(fromUrl) && fromUrl !== lang) setLang(fromUrl)
  }, [fromUrl]) // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (code: LanguageCode) => {
    setLang(code)
    if (isEnrolled(code)) setActiveLanguage(code)
    setParams({ lang: code }, { replace: true })
  }

  const language = LANGUAGES[lang]
  const completed = state.languages[lang]?.completedLessons ?? []
  const levelId = currentLevel(lang, completed)
  const level = LEVEL_BY_ID[levelId]
  const p = levelProgress(lang, levelId, completed)
  const modules = COURSES[lang]
  const started = p.done > 0
  const isDone = (id: string) => completed.includes(id)

  return (
    <div className="mx-auto max-w-[720px] px-6 sm:px-8">
      <D2TopBar lang={lang} />

      {/* Language + level */}
      <button
        type="button"
        onClick={() => setJourneyOpen(true)}
        aria-haspopup="dialog"
        className={cn('press mt-10 inline-flex h-11 items-center gap-2.5 rounded-full pr-4 pl-1.5 text-[15px] font-semibold', D2.soft, D2.softHover)}
      >
        <Flag code={lang} className="size-8" />
        {language.name} <span className="font-normal text-muted">· {levelId}</span>
        <ChevronDown className="size-4 text-muted" />
      </button>

      {/* Course card — level, stats, progress and the one primary action */}
      <section aria-label={`${language.name} ${levelId} course`} className={cn('mt-6 rounded-[28px] p-6 sm:p-7', D2.cream)}>
        <div className="flex items-center gap-4">
          <LevelBadge level={levelId} size="lg" className="bg-white" />
          <div>
            <h1 className="text-[26px] leading-tight font-extrabold tracking-[-0.03em]">{level.name}</h1>
            <p className="text-[13px] text-muted">CEFR level track</p>
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{level.blurb}</p>

        <dl className="mt-5 grid grid-cols-3 divide-x divide-[#EAE6E0] rounded-[20px] bg-white py-4">
          {[
            { k: 'Lessons', v: p.total },
            { k: 'Time', v: formatDuration(p.minutes) },
            { k: 'Modules', v: modules.length },
          ].map(({ k, v }) => (
            <div key={k} className="text-center">
              <dd className="font-display text-[22px] leading-none font-extrabold tracking-[-0.03em]">{v}</dd>
              <dt className="mt-1.5 text-[12px] text-muted">{k}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <div className="h-1.5 overflow-hidden rounded-full bg-[#EAE6E0]" role="progressbar" aria-label={`${levelId} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p.ratio * 100)}>
            <div className="h-full rounded-full bg-brand-500 transition-[width] duration-700" style={{ width: `${Math.max(p.ratio * 100, p.done ? 3 : 0)}%` }} />
          </div>
          <p className="mt-2.5 flex justify-between text-[13px]">
            <span className="font-semibold text-brand-500">{Math.round(p.ratio * 100)}% complete</span>
            {p.next && (
              <span className="text-muted">
                Module {p.moduleIndex} of {p.modules.length}
              </span>
            )}
          </p>
        </div>

        {p.next && (
          <Link
            to={`/lesson/${p.next.id}`}
            className="press mt-6 flex h-14 items-center justify-center gap-2 rounded-full bg-ink text-[16px] font-bold text-white"
          >
            {started ? 'Continue learning' : 'Start learning'} <ArrowRight className="size-5" />
          </Link>
        )}
      </section>

      {/* All modules at a glance */}
      <section aria-labelledby="modules-h" className="mt-16">
        <h2 id="modules-h" className="mb-5 text-[20px] font-bold tracking-[-0.02em]">
          Modules
        </h2>
        <ol className="space-y-2.5">
          {modules.map((m) => {
            const total = m.lessons.length
            const done = m.lessons.filter((l) => isDone(l.id)).length
            const soon = total === 0
            const complete = !soon && done === total
            const current = !soon && p.next?.unitNumber === m.number
            const status = soon ? 'Coming soon' : complete ? 'Completed' : current ? (done ? `${done} of ${total} lessons` : 'Up next') : `${total} lessons`
            const row = (
              <>
                <Photo id={m.photo} alt="" width={200} className={cn('size-16 shrink-0 rounded-[16px]', soon && 'grayscale')} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] text-muted">Module {m.number}</span>
                  <span className={cn('block truncate text-[17px] font-bold', soon && 'text-ink-soft')}>{m.title}</span>
                  {!soon && (
                    <span className="mt-2 flex gap-1">
                      {m.lessons.map((l) => (
                        <span key={l.id} className={cn('h-1 flex-1 rounded-full', isDone(l.id) ? 'bg-brand-500' : 'bg-[#E7E4DF]')} />
                      ))}
                    </span>
                  )}
                  <span className={cn('mt-1.5 block text-[12px]', current ? 'font-semibold text-brand-500' : 'text-muted')}>{status}</span>
                </span>
                {complete ? (
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-600">
                    <Check className="size-4" strokeWidth={3} />
                  </span>
                ) : (
                  !soon && <ArrowRight className="size-4 shrink-0 text-muted/70 transition-transform group-hover:translate-x-0.5" />
                )}
              </>
            )
            return (
              <li key={m.id}>
                {soon ? (
                  <div className="flex items-center gap-4 rounded-[22px] p-3 pr-4 opacity-60">{row}</div>
                ) : (
                  <Link
                    to={`/learn/${lang}/module/${m.number}`}
                    className={cn('press group flex items-center gap-4 rounded-[22px] p-3 pr-4 transition-colors', current ? 'bg-brand-50 ring-1 ring-brand-100' : `${D2.cream} hover:bg-[#F5F2EE]`)}
                  >
                    {row}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      <JourneySheet open={journeyOpen} onClose={() => setJourneyOpen(false)} lang={lang} onLanguage={choose} />
    </div>
  )
}
