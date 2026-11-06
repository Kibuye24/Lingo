/**
 * Home — the learning dashboard. White background, one column, generous spacing, quiet tints,
 * and a single focal image (the Continue card with the landmark breaking out of it).
 */
import { LANGUAGES, type LanguageCode } from '@/data/languages'
import { currentLevel, levelProgress } from '@/lib/progress'
import { useWhiteSurface } from '@/lib/useWhiteSurface'
import { useLearner } from '@/state/learner'
import { ContinueCard } from '@/components/learning/ContinueCard'
import { greeting, HomeHeader } from './parts'
import { dailyPhraseId, PracticeOutLoud, StudyEssentials, UpNext } from './sections'
import { NewUserHome } from './NewUserHome'

export function HomePage() {
  const { state } = useLearner()
  useWhiteSurface()
  // Nothing learnt yet (or no language picked) → the welcome version of Home
  const active = state.activeLanguage
  if (!active || (state.languages[active]?.completedLessons.length ?? 0) === 0) return <NewUserHome />
  return <ReturningHome lang={active} />
}

function ReturningHome({ lang }: { lang: LanguageCode }) {
  const { state } = useLearner()
  const language = LANGUAGES[lang]

  const completed = state.languages[lang]?.completedLessons ?? []
  const level = currentLevel(lang, completed)
  const p = levelProgress(lang, level, completed)
  const module = p.modules[p.moduleIndex - 1] ?? p.modules[0]
  const moduleDone = module ? module.lessons.filter((l) => completed.includes(l.id)).length : 0

  return (
    <div className="mx-auto max-w-[720px] px-6 sm:px-8">
      <HomeHeader lang={lang} />

      {/* Greeting */}
      <div className="mt-12">
        <p className="text-[15px] text-muted">
          {greeting(lang)}
          {state.name ? `, ${state.name}` : ''}
        </p>
        <h1 className="mt-2 text-[38px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[48px]">
          Pick up where
          <br />
          <span className="text-[#c4c1cf]">you left off.</span>
        </h1>
      </div>

      {/* Continue — the one focal image on the page */}
      {module && (
        <div className="mt-6">
          <ContinueCard
            breakout
            language={language}
            eyebrow={p.done ? 'Continue learning' : 'Start learning'}
            unitNumber={module.number}
            unitTitle={module.title}
            unitProgress={moduleDone / module.lessons.length}
            href={`/learn/${lang}/module/${module.number}`}
            playHref={p.next ? `/lesson/${p.next.id}` : `/learn?lang=${lang}`}
          />
        </div>
      )}

      {/* Practice sits above Study, same as on the new-learner Home once they've tried a phrase */}
      <PracticeOutLoud lang={lang} />

      <StudyEssentials lang={lang} avoidPhraseId={dailyPhraseId(lang)} />

      <UpNext lang={lang} />
    </div>
  )
}
