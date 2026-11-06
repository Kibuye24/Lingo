import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Briefcase, HeartHandshake, Plane, Sparkles, Turtle, UtensilsCrossed, Volume2, type LucideIcon } from 'lucide-react'
import { LANGUAGES, LANGUAGE_ORDER, type LanguageCode } from '@/data/languages'
import { sayFor } from '@/data/pronunciation'
import { useLearner } from '@/state/learner'
import { useSettings, type Settings } from '@/lib/settings'
import { useSpeech } from '@/lib/speech'
import { isSignedIn, saveOnboarding } from '@/lib/account'
import { PLACEMENT } from '@/lib/studyLevel'
import { cn } from '@/lib/cn'
import { Flag } from '@/components/ui/Flag'
import { MicButton, useMockListening } from '@/components/brand/MicButton'
import { Choice, FlowShell, FlowTitle, PrimaryButton } from './FlowShell'

const REASONS: { id: string; label: string; icon: LucideIcon }[] = [
  { id: 'travel', label: 'Travel', icon: Plane },
  { id: 'people', label: 'Family & friends', icon: HeartHandshake },
  { id: 'culture', label: 'Food & culture', icon: UtensilsCrossed },
  { id: 'work', label: 'Work or study', icon: Briefcase },
  { id: 'fun', label: 'Just for fun', icon: Sparkles },
]

const STARTS = [
  { id: 'new', label: 'I’m brand new', hint: 'Start from the very first words' },
  { id: 'some', label: 'I know a few words', hint: 'Greetings, numbers, the odd phrase' },
  { id: 'basic', label: 'I can get by', hint: 'Simple conversations, with some help' },
  { id: 'intermediate', label: 'I’m conversational', hint: 'Everyday topics, a few gaps here and there' },
  { id: 'advanced', label: 'I’m advanced', hint: 'Comfortable on most topics, polishing the details' },
  { id: 'proficient', label: 'I’m fluent or near-fluent', hint: 'Keeping it sharp and sounding natural' },
]

const GOALS: { value: Settings['dailyGoal']; label: string; hint: string }[] = [
  { value: 5, label: '5 min a day', hint: 'Easy-going' },
  { value: 10, label: '10 min a day', hint: 'Steady' },
  { value: 15, label: '15 min a day', hint: 'Committed' },
  { value: 20, label: '20 min a day', hint: 'Intense' },
]

const TOTAL = 5

/** Right after sign up: four quick questions, then say your first word out loud. Skippable at any step. */
export function OnboardingPage() {
  const navigate = useNavigate()
  const { enroll, setActiveLanguage, setPlacement } = useLearner()
  const { settings, update } = useSettings()
  const [step, setStep] = useState(1)
  const [lang, setLang] = useState<LanguageCode | null>(null)
  const [reasons, setReasons] = useState<string[]>([])
  const [start, setStart] = useState<string | null>(null)
  const [goal, setGoal] = useState<Settings['dailyGoal']>(settings.dailyGoal)
  const [said, setSaid] = useState(false)

  // Onboarding comes after sign up, so step 1 has nowhere to go back to
  const back = step === 1 ? (isSignedIn() ? undefined : () => navigate('/welcome')) : () => setStep(step - 1)
  const next = () => setStep(step + 1)
  const toggleReason = (id: string) => setReasons((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]))

  /** Saves whatever has been chosen so far — also used by Skip. */
  const finish = () => {
    // A highlighted language only counts once they've pressed Continue on step 1
    if (lang && step > 1) {
      enroll([lang])
      setActiveLanguage(lang)
      // Their answer to "How much … do you know?" sets the level Study opens at
      if (start && step > 3) setPlacement(lang, PLACEMENT[start] ?? 'A1')
    }
    update({ dailyGoal: goal })
    saveOnboarding({ reasons, start: start ?? undefined })
    navigate('/', { replace: true })
  }

  const language = lang ? LANGUAGES[lang] : null

  const footer =
    step === 1 ? <PrimaryButton disabled={!lang} onClick={next}>Continue</PrimaryButton>
    : step === 2 ? <PrimaryButton disabled={!reasons.length} onClick={next}>Continue</PrimaryButton>
    : step === 3 ? <PrimaryButton disabled={!start} onClick={next}>Continue</PrimaryButton>
    : step === 4 ? <PrimaryButton onClick={next}>Continue</PrimaryButton>
    : (
      <div className="space-y-1">
        <PrimaryButton disabled={!said} onClick={finish}>Continue</PrimaryButton>
        <button
          type="button"
          onClick={finish}
          className={cn('block w-full py-2.5 text-[14px] font-semibold text-muted hover:text-ink', said && 'invisible')}
        >
          I can’t speak right now
        </button>
      </div>
    )

  return (
    <FlowShell
      onBack={back}
      progress={[step, TOTAL]}
      footer={footer}
      aside={
        <button type="button" onClick={finish} className="h-11 shrink-0 px-1 text-[14px] font-semibold text-muted transition-colors hover:text-ink">
          Skip
        </button>
      }
    >
      <div key={step} className="animate-rise">
        {step === 1 && (
          <>
            <FlowTitle title="Which language do you want to speak?" hint="You can add more later." />
            <div role="radiogroup" aria-label="Language" className="mt-8 space-y-2.5">
              {LANGUAGE_ORDER.map((code) => {
                const l = LANGUAGES[code]
                return (
                  <Choice
                    key={code}
                    selected={lang === code}
                    onClick={() => setLang(code)}
                    lead={<Flag code={code} className="size-9 shrink-0" />}
                    title={l.name}
                    hint={<span lang={l.locale}>{l.native}</span>}
                  />
                )
              })}
            </div>
          </>
        )}

        {step === 2 && language && (
          <>
            <FlowTitle title={<>Why {language.name}?</>} hint="Pick as many as you like — we’ll choose phrases that fit." />
            <div role="group" aria-label="Reasons" className="mt-8 space-y-2.5">
              {REASONS.map(({ id, label, icon: Icon }) => (
                <Choice
                  key={id}
                  multi
                  selected={reasons.includes(id)}
                  onClick={() => toggleReason(id)}
                  lead={
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink-soft">
                      <Icon className="size-[18px]" strokeWidth={1.8} />
                    </span>
                  }
                  title={label}
                />
              ))}
            </div>
          </>
        )}

        {step === 3 && language && (
          <>
            <FlowTitle title={<>How much {language.name} do you know?</>} hint="No pressure — you can skip ahead anytime." />
            <div role="radiogroup" aria-label="Starting point" className="mt-8 space-y-2.5">
              {STARTS.map((s) => (
                <Choice key={s.id} selected={start === s.id} onClick={() => setStart(s.id)} title={s.label} hint={s.hint} />
              ))}
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <FlowTitle title="Pick a daily goal" hint="Little and often works best. Change it anytime in Settings." />
            <div role="radiogroup" aria-label="Daily goal" className="mt-8 space-y-2.5">
              {GOALS.map((g) => (
                <Choice key={g.value} selected={goal === g.value} onClick={() => setGoal(g.value)} title={g.label} hint={g.hint} />
              ))}
            </div>
          </>
        )}

        {step === 5 && language && <FirstWord code={language.code} said={said} onSaid={() => setSaid(true)} />}
      </div>
    </FlowShell>
  )
}

/** The USP up front: hear your first word, then say it out loud. */
function FirstWord({ code, said, onSaid }: { code: LanguageCode; said: boolean; onSaid: () => void }) {
  const language = LANGUAGES[code]
  const speech = useSpeech(language.locale)
  const say = sayFor(code, language.greeting)
  const mic = useMockListening(onSaid, 2400)
  const playing = speech.playing === language.greeting

  return (
    <div>
      <FlowTitle title="Now say it out loud" hint="Speaking is how you’ll learn with Lingo. Listen first, then try your first word." />

      <div className="mt-8 rounded-[24px] bg-[#FBF7F4] p-6">
        <p lang={language.locale} className="text-[40px] leading-none font-extrabold tracking-[-0.035em]">{language.greeting}</p>
        <p className="mt-2 text-[16px] text-muted">Hello</p>
        {say && (
          <p className="mt-4 text-[15px] text-ink-soft">
            Say it like <strong className="font-semibold text-ink">{say[0]}</strong>
          </p>
        )}
        <div className="mt-5 flex gap-2.5">
          <button
            type="button"
            onClick={() => speech.play(language.greeting)}
            disabled={!speech.available}
            aria-label="Listen"
            className="press grid size-12 place-items-center rounded-full bg-white text-ink disabled:opacity-40"
          >
            <Volume2 className={playing ? 'size-5 text-brand-500' : 'size-5'} />
          </button>
          <button
            type="button"
            onClick={() => speech.play(language.greeting, 0.6)}
            disabled={!speech.available}
            aria-label="Listen slowly"
            className="press grid size-12 place-items-center rounded-full bg-white text-ink disabled:opacity-40"
          >
            <Turtle className="size-5" />
          </button>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center">
        <MicButton size="md" listening={mic.listening} onToggle={mic.toggle} label={said ? 'Nice — that’s your first word' : 'Tap and say it'} />
      </div>
    </div>
  )
}
