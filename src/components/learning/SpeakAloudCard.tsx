import { useEffect, useState } from 'react'
import { Check, Mic, RefreshCw, Square, Volume2 } from 'lucide-react'
import type { Phrase } from '@/data/course'
import type { Language } from '@/data/languages'
import type { useSpeech } from '@/lib/speech'
import { cn } from '@/lib/cn'

const GOAL = 3
const BARS = [30, 55, 80, 45, 95, 60, 35, 70, 50, 85, 40, 65]

/** Per-day, per-phrase counter so the "3 times today" goal survives a reload. */
function useDailyCount(phraseId: string) {
  const key = `lingo.draft.said.${new Date().toISOString().slice(0, 10)}.${phraseId}`
  const [count, setCount] = useState(() => {
    try {
      return Number(localStorage.getItem(key)) || 0
    } catch {
      return 0
    }
  })
  const bump = () =>
    setCount((c) => {
      const n = c + 1
      try {
        localStorage.setItem(key, String(n))
      } catch {
        /* storage unavailable */
      }
      return n
    })
  return [count, bump] as const
}

interface Props {
  phrase: Phrase
  language: Language
  speech: ReturnType<typeof useSpeech>
  /** Card label, e.g. "Phrase of the day" */
  label?: string
  /** Show the next phrase (from a different topic) */
  onAnother?: () => void
  /** 'peach' or 'quiet' — a near-white card for calmer layouts (Home) */
  surface?: 'peach' | 'quiet'
  /** Called each time they finish saying it */
  onSaid?: () => void
}

/**
 * Phrase of the day with Listen + Speak controls.
 * UI ONLY: the mic button shows a listening state but does not record yet — speech
 * recognition / pronunciation scoring plugs in at `startListening` / `stopListening`.
 */
export function SpeakAloudCard({ phrase, language, speech, label = 'Phrase of the day', onAnother, surface = 'peach', onSaid }: Props) {
  const [listening, setListening] = useState(false)
  const [count, bump] = useDailyCount(phrase.id)
  const done = count >= GOAL

  const stopListening = () => {
    setListening(false)
    bump()
    onSaid?.()
  }
  const startListening = () => setListening(true)

  // Auto-stop after a few seconds, like a real capture would on silence.
  useEffect(() => {
    if (!listening) return
    const t = setTimeout(stopListening, 3500)
    return () => clearTimeout(t)
  }, [listening]) // eslint-disable-line react-hooks/exhaustive-deps

  const message = listening
    ? 'Listening… say it clearly, then tap to stop.'
    : count === 0
      ? `Say it out loud ${GOAL} times today.`
      : done
        ? 'Three times — it’s sticking. Come back tomorrow for a new one.'
        : `Nice! ${GOAL - count} more ${GOAL - count === 1 ? 'time' : 'times'} to go.`

  return (
    <div className={cn('relative rounded-[28px] p-6', surface === 'peach' ? 'mt-5 bg-peach-100' : 'bg-[#FBF7F4] ring-1 ring-black/[0.04]')}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] font-bold text-peach-600">{label}</p>
        {onAnother && (
          <button
            type="button"
            onClick={onAnother}
            className="press group inline-flex h-8 items-center gap-1.5 rounded-full bg-white/80 px-3 text-[12px] font-semibold text-ink ring-1 ring-peach-200 hover:bg-white"
          >
            <RefreshCw className="size-3.5 transition-transform duration-500 group-hover:rotate-180" /> Another
          </button>
        )}
      </div>
      <p lang={language.locale} className="mt-1 font-display text-[28px] leading-[1.05] font-extrabold tracking-[-0.035em]">
        {phrase.text}
      </p>
      <p className="mt-1.5 text-[15px] text-ink-soft">{phrase.translation}</p>

      {/* Daily goal */}
      <div className="mt-5 flex items-center gap-2.5" aria-label={`Said ${Math.min(count, GOAL)} of ${GOAL} times today`}>
        <span className="flex gap-1.5">
          {Array.from({ length: GOAL }, (_, i) => (
            <span
              key={i}
              className={cn(
                'grid size-6 place-items-center rounded-full transition-all duration-300',
                i < count ? 'scale-100 bg-peach-500 text-white' : 'bg-white/70 ring-1 ring-peach-200',
              )}
            >
              {i < count && <Check className="size-3.5 animate-[pop_0.35s]" strokeWidth={3} />}
            </span>
          ))}
        </span>
        <span aria-live="polite" className="text-[13px] leading-snug text-ink-soft">
          {message}
        </span>
      </div>

      {/* Controls */}
      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          onClick={() => speech.play(phrase.text)}
          disabled={!speech.available}
          aria-label="Listen"
          title={speech.available ? 'Listen' : `No ${language.name} voice is installed on this device yet`}
          className={cn(
            'press relative grid size-14 shrink-0 place-items-center rounded-full bg-white text-ink shadow-soft transition-colors hover:text-brand-500 disabled:cursor-not-allowed disabled:opacity-50',
            speech.playing === phrase.text && 'text-brand-500',
          )}
        >
          {speech.playing === phrase.text && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-brand-300/40" />}
          <Volume2 className="relative size-6" />
        </button>

        <button
          type="button"
          onClick={listening ? stopListening : startListening}
          aria-pressed={listening}
          aria-label={listening ? 'Stop speaking' : 'Speak'}
          className={cn(
            'press relative flex h-14 flex-1 items-center justify-center gap-3 rounded-full px-5 text-[16px] font-bold text-white transition-colors duration-300',
            listening ? 'bg-brand-500' : 'bg-ink hover:bg-ink-soft',
          )}
        >
          {listening && <span aria-hidden className="absolute -inset-1 animate-ping rounded-full bg-brand-400/30" />}
          {listening ? (
            <>
              <span aria-hidden className="relative flex h-6 items-center gap-[3px]">
                {BARS.map((h, i) => (
                  <span
                    key={i}
                    className="w-[3px] animate-[eq_0.8s_ease-in-out_infinite] rounded-full bg-white"
                    style={{ height: `${h}%`, animationDelay: `${i * 0.07}s` }}
                  />
                ))}
              </span>
              <span className="relative flex items-center gap-2">
                <Square className="size-3.5 fill-current" /> Stop
              </span>
            </>
          ) : (
            <>
              <span className="grid size-9 place-items-center rounded-full bg-white/12 ring-1 ring-white/20">
                <Mic className="size-[18px] text-white" strokeWidth={2} />
              </span>
              Tap to speak
            </>
          )}
        </button>
      </div>
      {listening && <p className="mt-3 text-center text-[12px] text-ink-soft/70">Preview — pronunciation feedback is coming soon.</p>}
    </div>
  )
}
