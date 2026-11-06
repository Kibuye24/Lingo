import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { LANGUAGES, isLanguageCode, type LanguageCode } from '@/data/languages'
import type { LevelId } from '@/data/levels'
import { vocabThemesFor } from '@/data/vocabulary'
import { useVocabProgress } from '@/lib/useVocabProgress'
import { nearestWithContent, useStudyLevel } from '@/lib/studyLevel'
import { LevelComingSoon, LevelPills } from '@/components/learning/LevelPills'
import { cn } from '@/lib/cn'
import { D2, StudyHeading, StudyShell, StudyTitle } from '@/components/brand/StudyShell'
import { NotFound } from '@/pages/NotFound'

/** "Vocabulary" in each language — shown in the context line. */
const TITLE = { fr: 'Vocabulaire', es: 'Vocabulario', de: 'Wortschatz', it: 'Vocabolario', nl: 'Woordenschat', sw: 'Msamiati' } as const

/** Quiet tints from the Home palette, cycled across themes. */
export const THEME_TINTS = [
  'bg-[#706683]/[0.1] text-[#706683]',
  'bg-[#F8C9B1]/50 text-[#B5643F]',
  'bg-[#946984]/[0.11] text-[#946984]',
]

export function VocabularyPage() {
  const { lang } = useParams()
  if (!isLanguageCode(lang)) return <NotFound />
  return <Vocabulary lang={lang} />
}

function Vocabulary({ lang }: { lang: LanguageCode }) {
  const { done } = useVocabProgress(lang)
  const { level, setLevel, mine } = useStudyLevel(lang)
  const language = LANGUAGES[lang]
  const has = (l: LevelId) => vocabThemesFor(lang, l).length > 0
  const themes = vocabThemesFor(lang, level)
  const ready = themes.filter((t) => t.words.length)
  const finished = ready.filter((t) => done.includes(t.id))
  const wordsPractised = finished.reduce((n, t) => n + t.words.length, 0)

  return (
    <StudyShell label="Study">
      <StudyTitle context={`${language.name} · ${TITLE[lang]} · ${level}`} title="Vocabulary" blurb="Essential words, organised by theme." />
      <LevelPills value={level} mine={mine} hasContent={has} onChange={setLevel} />

      {themes.length === 0 ? (
        <div className="mt-10 animate-rise">
          <LevelComingSoon level={level} what="vocabulary" fallback={nearestWithContent(level, has)} onFallback={setLevel} />
        </div>
      ) : (
      <div key={level} className="animate-rise">
      {/* Progress — one segment per theme */}
      {ready.length > 0 && <div className="mt-10">
        <div className="flex gap-1" role="progressbar" aria-label="Themes completed" aria-valuemin={0} aria-valuemax={ready.length} aria-valuenow={finished.length}>
          {ready.map((t) => (
            <span key={t.id} className={cn('h-1.5 flex-1 rounded-full', done.includes(t.id) ? 'bg-brand-500' : 'bg-[#EEECE8]')} />
          ))}
        </div>
        <p className="mt-2.5 text-[13px] text-muted">
          {finished.length} of {ready.length} themes · {wordsPractised} words practised
        </p>
      </div>}

      <section aria-labelledby="themes-h" className="mt-14">
        <StudyHeading id="themes-h" aside={<span className="text-[13px] text-muted">{themes.length} themes</span>}>
          Themes
        </StudyHeading>
        <ul className="space-y-2.5">
          {themes.map((t, i) => {
            const Icon = t.icon
            const soon = t.words.length === 0
            const isDone = done.includes(t.id)
            const inner = (
              <>
                <span className={cn('grid size-11 shrink-0 place-items-center rounded-full', soon ? 'bg-[#F5F4F1] text-muted' : THEME_TINTS[i % THEME_TINTS.length])}>
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <span className="min-w-0 flex-1">
                  <span lang={language.locale} className={cn('block truncate font-display text-[17px] font-bold tracking-[-0.02em]', soon && 'text-ink-soft')}>
                    {t.name}
                  </span>
                  <span className="block text-[13px] text-muted">
                    {t.title} · {soon ? 'coming soon' : `${t.words.length} words`}
                  </span>
                </span>
                {isDone && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-2.5 py-1 text-[11px] font-bold text-brand-600">
                    <Check className="size-3" strokeWidth={3} /> Done
                  </span>
                )}
                {!soon && <ArrowRight className="size-4 shrink-0 text-muted/70 transition-transform group-hover:translate-x-0.5" />}
              </>
            )
            return (
              <li key={t.id}>
                {soon ? (
                  <div className="flex items-center gap-4 rounded-[20px] px-4 py-3.5 opacity-60">{inner}</div>
                ) : (
                  <Link to={`/learn/${lang}/vocabulary/${t.id}`} className={cn('press group flex items-center gap-4 rounded-[20px] px-4 py-3.5 transition-colors hover:bg-[#F5F2EE]', D2.cream)}>
                    {inner}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </section>
      </div>
      )}
    </StudyShell>
  )
}
