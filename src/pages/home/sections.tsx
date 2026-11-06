/** Home sections shared by the returning and new-learner versions of Home. */
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import { COURSES, allLessons } from '@/data/course'
import { LANGUAGES, type LanguageCode } from '@/data/languages'
import { phraseOfTheDay } from '@/data/phraseOfTheDay'
import { useLearner } from '@/state/learner'
import { useSpeech } from '@/lib/speech'
import { cn } from '@/lib/cn'
import { SpeakAloudCard } from '@/components/learning/SpeakAloudCard'
import { Heading } from './parts'

const GRAMMAR_HOOK: Record<LanguageCode, string> = { fr: 'tu / vous', es: 'tú / usted', de: 'du / Sie', it: 'tu / Lei', nl: 'jij / u', sw: 'mtu / watu' }
const SOUND_HOOK: Record<LanguageCode, string> = { fr: '/ʁ/', es: '/r̄/', de: '/ç/', it: '/ʎ/', nl: '/ɣ/', sw: '/ŋ/' }

/** Study — quiet tinted tiles, the character comes from type. */
export function StudyEssentials({ lang, avoidPhraseId }: { lang: LanguageCode; avoidPhraseId?: string }) {
  const { state } = useLearner()
  const language = LANGUAGES[lang]
  const completed = state.languages[lang]?.completedLessons ?? []
  const learned = allLessons(lang)
    .filter((l) => completed.includes(l.id))
    .reduce((n, l) => n + l.phrases.length, 0)

  // A travel phrase that changes daily (and isn't the one shown in Practice out loud)
  const sample = useMemo(() => {
    const day = Math.floor(Date.now() / 86_400_000)
    const travel = COURSES[lang].find((u) => u.topic === 'travel')?.lessons.flatMap((l) => l.phrases) ?? []
    let s = travel[day % Math.max(travel.length, 1)]
    if (s && s.id === avoidPhraseId) s = travel[(day + 1) % travel.length]
    return s
  }, [lang, avoidPhraseId])

  const study = [
    { to: 'vocabulary', title: 'Vocabulary', desc: 'Build your word bank', hook: String(learned), hookCls: 'text-[#706683] text-[44px]', bg: 'bg-[#706683]/[0.08]' },
    { to: 'grammar', title: 'Grammar', desc: 'Understand how it works', hook: GRAMMAR_HOOK[lang], hookCls: 'text-[#B5643F] text-[26px]', bg: 'bg-[#F8C9B1]/40' },
    { to: 'pronunciation', title: 'Pronunciation', desc: 'Sound more natural', hook: SOUND_HOOK[lang], hookCls: 'text-[#946984] text-[36px]', bg: 'bg-[#946984]/[0.09]' },
    { to: 'phrases', title: 'Useful phrases', desc: 'Words you’ll actually use', hook: `“${sample?.text ?? language.greeting}”`, hookCls: 'text-ink text-[17px] leading-snug', bg: 'bg-[#F5F4F1]' },
  ]

  return (
    <section aria-labelledby="home-study" className="mt-16">
      <Heading id="home-study">Study the essentials</Heading>
      <div className="grid grid-cols-2 gap-3">
        {study.map((s) => (
          <Link key={s.to} to={`/learn/${lang}/study/${s.to}`} className={cn('press group flex min-h-[168px] flex-col rounded-[24px] p-5 transition-colors', s.bg)}>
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
  )
}

/** Practice out loud — today's phrase, with "Another" for a new one. */
export function PracticeOutLoud({ lang }: { lang: LanguageCode }) {
  const [another, setAnother] = useState(0)
  const language = LANGUAGES[lang]
  const speech = useSpeech(language.locale)
  const daily = useMemo(() => phraseOfTheDay(lang, new Date(), another), [lang, another])
  if (!daily) return null
  return (
    <section aria-labelledby="home-practice" className="mt-16">
      <Heading id="home-practice">Practice out loud</Heading>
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
  )
}

/** Today's phrase id — so Study's sample phrase can avoid repeating it. */
export const dailyPhraseId = (lang: LanguageCode) => phraseOfTheDay(lang, new Date(), 0)?.phrase.id

/** Up next — a calm numbered list of the next unfinished lessons. */
export function UpNext({ lang, skip = 0 }: { lang: LanguageCode; /** Leave out the first N (e.g. the lesson already featured above) */ skip?: number }) {
  const { state } = useLearner()
  const completed = state.languages[lang]?.completedLessons ?? []
  const lessons = allLessons(lang)
  const upNext = lessons.filter((l) => !completed.includes(l.id)).slice(skip, skip + 4)
  if (!upNext.length) return null

  return (
    <section aria-labelledby="home-next" className="mt-16">
      <Heading id="home-next" link={{ to: `/learn?lang=${lang}`, label: 'View all' }}>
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
                <span className={cn('grid size-10 shrink-0 place-items-center rounded-full transition-transform group-hover:scale-105', i === 0 ? 'bg-ink text-white' : 'bg-[#F5F4F1] text-ink')}>
                  <Play className="ml-0.5 size-3.5 fill-current" />
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
