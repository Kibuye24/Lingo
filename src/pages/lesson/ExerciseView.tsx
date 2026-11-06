import { useState, type ReactNode } from 'react'
import { AudioLines, Check, Headphones, Lightbulb, Shapes, Turtle, Volume2, X, type LucideIcon } from 'lucide-react'
import type { Language } from '@/data/languages'
import { meaningsFor, patternFor, sayFor } from '@/data/pronunciation'
import type { Exercise } from '@/lib/exercises'
import type { useSpeech } from '@/lib/speech'
import { cn } from '@/lib/cn'
import { MicButton, useMockListening } from '@/components/brand/MicButton'
import type { Status } from './LessonSession'

interface Props {
  exercise: Exercise
  language: Language
  speech: ReturnType<typeof useSpeech>
  status: Status
  choice: string | null
  onChoose: (v: string) => void
  built: number[]
  onBuild: (v: number[]) => void
}

const PROMPTS: Record<Exercise['kind'], string> = {
  intro: 'New phrase',
  meaning: 'What does this mean?',
  recall: 'How would you say this?',
  listen: 'What do you hear?',
  build: 'Build the sentence',
}

/** The lesson's tip card: cream panel, small peach icon, plain text. */
function TipCard({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-[20px] bg-[#FBF7F4] p-5 text-[15px] leading-relaxed text-ink-soft">
      <Icon className="mt-0.5 size-5 shrink-0 text-peach-600" />
      <div className="min-w-0">{children}</div>
    </div>
  )
}

/** Soft round icon button used for listen / slow. */
function SoftIcon({ onClick, label, disabled, active, children }: { onClick: () => void; label: string; disabled?: boolean; active?: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={disabled ? 'No voice for this language on this device yet' : label}
      className={cn(
        'press grid size-12 shrink-0 place-items-center rounded-full bg-[#F5F4F1] text-ink transition-colors hover:bg-[#EEECE8] disabled:opacity-40',
        active && 'text-brand-500',
      )}
    >
      {children}
    </button>
  )
}

export function ExerciseView({ exercise: ex, language, speech, status, choice, onChoose, built, onBuild }: Props) {
  const locked = status !== 'answering'
  const listening = ex.kind === 'listen' && speech.available
  const prompt = ex.kind === 'listen' && !speech.available ? PROMPTS.recall : PROMPTS[ex.kind]
  const play = (slow = false) => speech.play(ex.phrase.text, slow ? 0.6 : undefined)
  const isPlaying = speech.playing === ex.phrase.text

  // Speak-it-out-loud on new phrases (UI only for now — recognition plugs into useMockListening).
  const [said, setSaid] = useState(0)
  const mic = useMockListening(() => setSaid((n) => n + 1), 2400)
  // Extra guidance for new phrases (only shown where content exists)
  const say = ex.kind === 'intro' ? sayFor(language.code, ex.phrase.text) : undefined
  const pattern = ex.kind === 'intro' ? patternFor(language.code, ex.phrase.text) : undefined
  const meanings = ex.kind === 'intro' ? meaningsFor(language.code, ex.phrase.text) : undefined

  return (
    <div className="animate-rise">
      <p className="text-[14px] text-muted">{prompt}</p>

      {ex.kind === 'intro' && (
        <div className="mt-6">
          <h1 lang={language.locale} className="text-[38px] leading-[1.1] font-extrabold tracking-[-0.035em] sm:text-[44px]">
            {ex.phrase.text}
          </h1>
          <p className="mt-3 text-[18px] text-muted">{ex.phrase.translation}</p>

          <div className="mt-6 flex gap-2.5">
            <SoftIcon onClick={() => play()} label="Listen" disabled={!speech.available} active={isPlaying}>
              <Volume2 className="size-5" />
            </SoftIcon>
            <SoftIcon onClick={() => play(true)} label="Listen slowly" disabled={!speech.available}>
              <Turtle className="size-5" />
            </SoftIcon>
          </div>

          {/* Guidance — all in the lesson's original tip-card style */}
          {(say || ex.phrase.note || pattern || meanings) && (
            <div className="mt-8 space-y-3">
              {say && (
                <TipCard icon={AudioLines}>
                  Say it like <strong className="font-semibold text-ink">{say[0]}</strong>.{say[1] && <> {say[1]}</>}
                </TipCard>
              )}

              {ex.phrase.note && <TipCard icon={Lightbulb}>{ex.phrase.note}</TipCard>}

              {pattern && (
                <TipCard icon={Shapes}>
                  <span lang={language.locale} className="font-semibold text-ink">{pattern.stem}</span> means “{pattern.meaning}”:
                  <ul className="mt-2 space-y-1">
                    {pattern.members.map(([text, translation]) => (
                      <li key={text}>
                        <button
                          type="button"
                          onClick={() => speech.play(text)}
                          disabled={!speech.available}
                          className="group inline-flex items-center gap-2 text-left disabled:cursor-default"
                        >
                          <span lang={language.locale} className={cn(text === ex.phrase.text ? 'font-semibold text-ink' : 'text-ink-soft')}>
                            {text}
                          </span>
                          <span className="text-muted">— {translation}</span>
                          {speech.available && <Volume2 className={cn('size-3.5 shrink-0', speech.playing === text ? 'text-brand-500' : 'text-muted/70 group-hover:text-ink')} />}
                        </button>
                      </li>
                    ))}
                  </ul>
                </TipCard>
              )}

              {meanings && (
                <TipCard icon={Shapes}>
                  <span lang={language.locale} className="font-semibold text-ink">{ex.phrase.text}</span> can mean:
                  <ul className="mt-2 space-y-1">
                    {meanings.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </TipCard>
              )}
            </div>
          )}

          <div className="mt-12 flex flex-col items-center">
            <MicButton
              size="md"
              listening={mic.listening}
              onToggle={mic.toggle}
              label={said === 0 ? 'Say it out loud' : said === 1 ? 'Nice — once more?' : 'Great, keep going'}
            />
            {said > 0 && !mic.listening && <p className="mt-2 text-[12px] text-muted">Preview — pronunciation feedback is coming soon.</p>}
          </div>
        </div>
      )}

      {(ex.kind === 'meaning' || ex.kind === 'recall' || ex.kind === 'listen') && (
        <>
          <div className="mt-6 mb-10 flex items-center gap-4">
            {listening ? (
              <>
                <button
                  type="button"
                  onClick={() => play()}
                  aria-label="Play again"
                  className={cn('press grid size-20 place-items-center rounded-full bg-ink text-white transition-transform', isPlaying && 'scale-105')}
                >
                  <Volume2 className="size-8" />
                </button>
                <SoftIcon onClick={() => play(true)} label="Listen slowly">
                  <Turtle className="size-5" />
                </SoftIcon>
                <span className="inline-flex items-center gap-1.5 text-[14px] text-muted">
                  <Headphones className="size-4" /> Listen, then choose
                </span>
              </>
            ) : ex.kind === 'meaning' ? (
              <>
                <h1 lang={language.locale} className="flex-1 text-[32px] leading-tight font-extrabold tracking-[-0.035em] sm:text-[38px]">
                  {ex.phrase.text}
                </h1>
                <SoftIcon onClick={() => play()} label="Listen" disabled={!speech.available} active={isPlaying}>
                  <Volume2 className="size-5" />
                </SoftIcon>
              </>
            ) : (
              <h1 className="text-[30px] leading-tight font-extrabold tracking-[-0.035em] sm:text-[36px]">“{ex.phrase.translation}”</h1>
            )}
          </div>

          <div role="radiogroup" aria-label="Answers" className="grid gap-2.5">
            {ex.options.map((opt, i) => {
              const picked = choice === opt
              const isAnswer = opt === ex.answer
              const showRight = locked && isAnswer
              const showWrong = locked && picked && !isAnswer
              return (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={picked}
                  disabled={locked}
                  onClick={() => onChoose(opt)}
                  lang={ex.kind === 'meaning' ? undefined : language.locale}
                  className={cn(
                    'press flex min-h-[60px] items-center gap-4 rounded-[18px] px-4 py-3 text-left text-[16px] font-medium transition-all',
                    !locked && (picked ? 'bg-brand-50 ring-2 ring-brand-400' : 'bg-[#F5F4F1] hover:bg-[#EEECE8]'),
                    showRight && 'bg-brand-50 ring-2 ring-brand-500',
                    showWrong && 'animate-[shake_0.4s] bg-[#FFF3F0] ring-2 ring-[#F3A29E]',
                    locked && !showRight && !showWrong && 'bg-[#F5F4F1] opacity-45',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-8 shrink-0 place-items-center rounded-full text-[13px] font-semibold',
                      showRight ? 'bg-brand-500 text-white' : showWrong ? 'bg-[#E5484D] text-white' : picked ? 'bg-brand-500 text-white' : 'bg-white text-muted',
                    )}
                  >
                    {showRight ? <Check className="size-4" strokeWidth={3} /> : showWrong ? <X className="size-4" strokeWidth={3} /> : i + 1}
                  </span>
                  {opt}
                </button>
              )
            })}
          </div>
        </>
      )}

      {ex.kind === 'build' && (
        <>
          <h1 className="mt-6 mb-8 text-[30px] leading-tight font-extrabold tracking-[-0.035em] sm:text-[36px]">“{ex.phrase.translation}”</h1>

          {/* Answer line */}
          <div
            aria-label="Your answer"
            className={cn(
              'flex min-h-[128px] flex-wrap content-start gap-2 rounded-[22px] p-3.5 transition-colors',
              status === 'correct' ? 'bg-brand-50 ring-2 ring-brand-300' : status === 'wrong' ? 'bg-[#FFF3F0] ring-2 ring-[#F3A29E]' : 'bg-[#F5F4F1]',
            )}
          >
            {built.length === 0 && <span className="m-auto text-[14px] text-muted">Tap the words below, in order</span>}
            {built.map((tileIdx, i) => (
              <button
                key={`${tileIdx}-${i}`}
                type="button"
                disabled={locked}
                onClick={() => onBuild(built.filter((_, j) => j !== i))}
                lang={language.locale}
                className="press animate-[pop_0.25s] rounded-[14px] bg-white px-4 py-2.5 text-[16px] font-semibold shadow-soft"
              >
                {ex.tiles[tileIdx]}
              </button>
            ))}
          </div>

          {/* Word bank */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {ex.tiles.map((word, i) => {
              const used = built.includes(i)
              return (
                <button
                  key={i}
                  type="button"
                  disabled={used || locked}
                  onClick={() => onBuild([...built, i])}
                  lang={language.locale}
                  className={cn(
                    'press rounded-[14px] px-4 py-2.5 text-[16px] font-semibold transition-all',
                    used ? 'bg-[#F5F4F1] text-transparent' : 'bg-white text-ink ring-1 ring-[#E7E5E0] hover:ring-brand-300',
                  )}
                >
                  {word}
                </button>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
