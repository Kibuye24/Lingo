/**
 * Home for someone who hasn't finished a lesson yet: same white, single-column Home, but it
 * points at the very first lesson and a first phrase to say out loud. Once a lesson has been
 * opened, Up next joins in. Study the essentials is always there.
 */
import { useState } from 'react'
import { COURSES, allLessons } from '@/data/course'
import { LANGUAGES, LANGUAGE_ORDER, type LanguageCode } from '@/data/languages'
import { useLearner } from '@/state/learner'
import { useSpeech } from '@/lib/speech'
import { Flag } from '@/components/ui/Flag'
import { ContinueCard } from '@/components/learning/ContinueCard'
import { SpeakAloudCard } from '@/components/learning/SpeakAloudCard'
import { greeting, Heading, HomeHeader } from './parts'
import { dailyPhraseId, PracticeOutLoud, StudyEssentials, UpNext } from './sections'

export function NewUserHome() {
  const { state } = useLearner()
  const lang = state.activeLanguage

  return (
    <div className="mx-auto max-w-[720px] px-6 sm:px-8">
      <HomeHeader lang={lang ?? 'fr'} />
      {lang ? <Welcome lang={lang} /> : <PickLanguage />}
    </div>
  )
}

/** Skipped onboarding without choosing — the one thing to do is pick a language. */
function PickLanguage() {
  const { state, enroll, setActiveLanguage } = useLearner()
  const choose = (code: LanguageCode) => {
    enroll([code])
    setActiveLanguage(code)
  }
  return (
    <>
      <div className="mt-12">
        <p className="text-[15px] text-muted">Welcome{state.name ? `, ${state.name}` : ''}</p>
        <h1 className="mt-2 text-[38px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[48px]">
          Pick a language
          <br />
          <span className="text-[#c4c1cf]">to get started.</span>
        </h1>
      </div>

      <section aria-label="Languages" className="mt-8">
        <div className="grid grid-cols-2 gap-3">
          {LANGUAGE_ORDER.map((code) => {
            const l = LANGUAGES[code]
            return (
              <button
                key={code}
                type="button"
                onClick={() => choose(code)}
                className="press flex flex-col items-start gap-6 rounded-[24px] bg-[#FBF7F4] p-5 text-left transition-colors hover:bg-[#F6F0EA]"
              >
                <Flag code={code} className="size-10" />
                <span>
                  <span className="block text-[16px] font-bold">{l.name}</span>
                  <span lang={l.locale} className="block text-[13px] text-muted">
                    {l.greeting}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </section>
    </>
  )
}

function Welcome({ lang }: { lang: LanguageCode }) {
  const { state, markTriedFirstPhrase } = useLearner()
  const language = LANGUAGES[lang]
  const speech = useSpeech(language.locale)
  // Read once per visit, so the card they're speaking into doesn't vanish mid-try;
  // next time they're on Home it has become Practice out loud.
  const [triedFirst] = useState(() => !!state.triedFirstPhrase?.includes(lang))

  const lessons = allLessons(lang)
  const first = lessons[0]
  const module = COURSES[lang][0]
  const firstPhrase = first?.phrases[0]

  return (
    <>
      {/* Greeting */}
      <div className="mt-12">
        <p lang={language.locale} className="text-[15px] text-muted">
          {greeting(lang)}
          {state.name ? `, ${state.name}` : ''}
        </p>
        <h1 className="mt-2 text-[38px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[48px]">
          Let’s get you
          <br />
          <span className="text-[#c4c1cf]">speaking {language.name}.</span>
        </h1>
      </div>

      {/* First lesson — the same focal card as the returning Home */}
      {module && first && (
        <div className="mt-6">
          <ContinueCard
            breakout
            language={language}
            eyebrow="Your first lesson"
            unitNumber={module.number}
            unitTitle={module.title}
            unitProgress={0}
            href={`/learn/${lang}/module/${module.number}`}
            playHref={`/lesson/${first.id}`}
          />
        </div>
      )}

      {/* First phrase, out loud — becomes Practice out loud once they've tried it */}
      {triedFirst ? (
        <PracticeOutLoud lang={lang} />
      ) : (
        firstPhrase && (
          <section aria-labelledby="new-first" className="mt-16">
            <Heading id="new-first">Practice out loud</Heading>
            <SpeakAloudCard
              surface="quiet"
              phrase={firstPhrase}
              language={language}
              speech={speech}
              label="Your first phrase"
              onSaid={() => markTriedFirstPhrase(lang)}
            />
          </section>
        )
      )}

      {/* Always there — another way in for people who'd rather explore than start lesson 1 */}
      <StudyEssentials lang={lang} avoidPhraseId={triedFirst ? dailyPhraseId(lang) : firstPhrase?.id} />

      {/* Once they've opened a lesson, Up next joins in (lesson 1 is already the card above) */}
      {state.startedLanguages?.includes(lang) && <UpNext lang={lang} skip={1} />}
    </>
  )
}
