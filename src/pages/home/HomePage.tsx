/**
 * Home — the learning dashboard. White background, one column, generous spacing, quiet tints,
 * and a single focal image (the Continue card with the landmark breaking out of it).
 */
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import { COURSES, allLessons } from '@/data/course'
import { LANGUAGES, type LanguageCode } from '@/data/languages'
import { phraseOfTheDay } from '@/data/phraseOfTheDay'
import { currentLevel, levelProgress } from '@/lib/progress'
import { useSpeech } from '@/lib/speech'
import { useWhiteSurface } from '@/lib/useWhiteSurface'
import { useLearner } from '@/state/learner'
import { cn } from '@/lib/cn'
import { ContinueCard } from '@/components/learning/ContinueCard'
import { SpeakAloudCard } from '@/components/learning/SpeakAloudCard'
import { greeting, Heading, HomeHeader } from './parts'
import { NewUserHome } from './NewUserHome'

const GRAMMAR_HOOK: Record<LanguageCode, string> = { fr: 'tu / vous', es: 'tú / usted', de: 'du / Sie', it: 'tu / Lei', nl: 'jij / u', sw: 'mtu / watu' }
const SOUND_HOOK: Record<LanguageCode, string> = { fr: '/ʁ/', es: '/r̄/', de: '/ç/', it: '/ʎ/', nl: '/ɣ/', sw: '/ŋ/' }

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
  const [another, setAnother] = useState(0)
  const language = LANGUAGES[lang]
  const speech = useSpeech(language.locale)

  const completed = state.languages[lang]?.completedLessons ?? []
  const level = currentLevel(lang, completed)
  const p = levelProgress(lang, level, completed)
  const module = p.modules[p.moduleIndex - 1] ?? p.modules[0]
  const moduleDone = module ? module.lessons.filter((l) => completed.includes(l.id)).length : 0
  const lessons = allLessons(lang)
  const learned = lessons.filter((l) => completed.includes(l.id)).reduce((n, l) => n + l.phrases.length, 0)
  const upNext = lessons.filter((l) => !completed.includes(l.id)).slice(0, 4)

  const [daily, sample] = useMemo(() => {
    const day = Math.floor(Date.now() / 86_400_000)
    const d = phraseOfTheDay(lang, new Date(), another)
    const travel = COURSES[lang].find((u) => u.topic === 'travel')?.lessons.flatMap((l) => l.phrases) ?? []
    let s = travel[day % Math.max(travel.length, 1)]
    if (s && d && s.id === d.phrase.id) s = travel[(day + 1) % travel.length]
    return [d, s]
  }, [lang, another])

  const study = [
    { to: 'vocabulary', title: 'Vocabulary', desc: 'Build your word bank', hook: String(learned), hookCls: 'text-[#706683] text-[44px]', bg: 'bg-[#706683]/[0.08]' },
    { to: 'grammar', title: 'Grammar', desc: 'Understand how it works', hook: GRAMMAR_HOOK[lang], hookCls: 'text-[#B5643F] text-[26px]', bg: 'bg-[#F8C9B1]/40' },
    { to: 'pronunciation', title: 'Pronunciation', desc: 'Sound more natural', hook: SOUND_HOOK[lang], hookCls: 'text-[#946984] text-[36px]', bg: 'bg-[#946984]/[0.09]' },
    { to: 'phrases', title: 'Useful phrases', desc: 'Words you’ll actually use', hook: `“${sample?.text ?? language.greeting}”`, hookCls: 'text-ink text-[17px] leading-snug', bg: 'bg-[#F5F4F1]' },
  ]

  return (
    <>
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

        {/* Study — quiet tinted tiles, the character comes from type */}
        <section aria-labelledby="d2-study" className="mt-16">
          <Heading id="d2-study">Study the essentials</Heading>
          <div className="grid grid-cols-2 gap-3">
            {study.map((s) => (
              <Link
                key={s.to}
                to={`/learn/${lang}/study/${s.to}`}
                className={cn('press group flex min-h-[168px] flex-col rounded-[24px] p-5 transition-colors', s.bg)}
              >
                <span lang={s.to === 'phrases' ? language.locale : undefined} className={cn('font-display leading-[1.05] font-extrabold tracking-[-0.035em]', s.hookCls)}>
                  {s.hook}
                </span>
                <span className="mt-auto pt-4">
                  <span className="block text-[15px] font-bold">{s.title}</span>
                  <span className="block text-[13px] text-muted">{s.desc}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Practice out loud */}
        {daily && (
          <section aria-labelledby="d2-practice" className="mt-16">
            <Heading id="d2-practice">Practice out loud</Heading>
            <SpeakAloudCard
              key={daily.phrase.id}
              surface="quiet"
              phrase={daily.phrase}
              language={language}
              speech={speech}
              label={another ? 'Another phrase' : 'Phrase of the day'}
              onAnother={() => setAnother((n) => n + 1)}
            />
          </section>
        )}

        {/* Up next — a calm numbered list (the Continue card stays the only photo) */}
        {upNext.length > 0 && (
          <section aria-labelledby="d2-next" className="mt-16">
            <Heading id="d2-next" link={{ to: `/learn?lang=${lang}`, label: 'View all' }}>
              Up next
            </Heading>
            <ol>
              {upNext.map((l, i) => {
                const unit = COURSES[lang][l.unitNumber - 1]
                const n = lessons.indexOf(l) + 1
                return (
                  <li key={l.id}>
                    <Link to={`/lesson/${l.id}`} className="group flex items-center gap-5 py-4">
                      <span className={cn('w-10 font-display text-[28px] leading-none font-extrabold tracking-[-0.04em] tabular-nums', i === 0 ? 'text-brand-400' : 'text-brand-300')}>
                        {String(n).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[16px] font-bold">{l.title}</span>
                        <span className="block text-[13px] text-muted">
                          {unit.title} · {l.minutes} min
                        </span>
                      </span>
                      <span
                        className={cn(
                          'grid size-10 shrink-0 place-items-center rounded-full transition-transform group-hover:scale-105',
                          i === 0 ? 'bg-ink text-white' : 'bg-[#F5F4F1] text-ink',
                        )}
                      >
                        <Play className="ml-0.5 size-3.5 fill-current" />
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>
          </section>
        )}

      </div>
    </>
  )
}
