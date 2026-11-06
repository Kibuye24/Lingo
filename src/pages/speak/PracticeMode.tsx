import { useState } from 'react'
import { ChevronDown, Volume2 } from 'lucide-react'
import { LANGUAGES, type Language, type LanguageCode } from '@/data/languages'
import { LETS_TALK, SPEAK_TOPICS, type SpeakTopic } from '@/data/speak'
import { useSpeech } from '@/lib/speech'
import { cn } from '@/lib/cn'
import { MicButton, useMockListening } from '@/components/brand/MicButton'

/** Quiet tints — each topic card keeps its own colour. */
const TINTS = [
  { bg: 'bg-[#706683]/[0.08]', hook: 'text-[#706683]' },
  { bg: 'bg-[#F8C9B1]/40', hook: 'text-[#B5643F]' },
  { bg: 'bg-[#946984]/[0.09]', hook: 'text-[#946984]' },
  { bg: 'bg-[#F5F4F1]', hook: 'text-ink' },
]

export function PracticeMode({ lang }: { lang: LanguageCode }) {
  const language = LANGUAGES[lang]
  const topics = SPEAK_TOPICS[lang]
  const speech = useSpeech(language.locale)
  const [open, setOpen] = useState<SpeakTopic['id'] | null>(null)
  const [heard, setHeard] = useState(false)
  const mic = useMockListening(() => setHeard(true))

  return (
    <>
      <h1 className="mt-12 mb-8 text-[20px] font-bold tracking-[-0.02em]">What do you want to talk about?</h1>

      <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        {/* Free talk — the hero (unchanged look, roomier padding) */}
        <section aria-label="Free conversation" className="relative self-start overflow-hidden rounded-[32px] bg-brand-100 px-7 pt-10 pb-11 text-ink">
          <span aria-hidden className="pointer-events-none absolute -right-6 -bottom-10 font-display text-[150px] leading-none font-extrabold tracking-[-0.06em] text-brand-500/[0.08] select-none">
            {LETS_TALK[lang].replace('.', '')}
          </span>
          <p lang={language.locale} className="font-display text-[44px] leading-none font-extrabold tracking-[-0.045em]">
            {LETS_TALK[lang]}
          </p>
          <p className="mt-2 text-[16px] text-ink/70">Talk about anything.</p>
          <div className="relative mt-10 flex justify-center">
            <MicButton tone="ink" listening={mic.listening} onToggle={mic.toggle} label="Just start talking" />
          </div>
          <p aria-live="polite" className="relative mt-3 min-h-5 text-center text-[12px] text-ink/60">
            {mic.listening ? 'Listening…' : heard ? 'Preview — spoken replies coming soon.' : ''}
          </p>
        </section>

        {/* Topics — tinted cards that open into a short conversation */}
        <section aria-labelledby="speak-topics">
          <h2 id="speak-topics" className="mb-5 text-[20px] font-bold tracking-[-0.02em]">
            Or pick a topic
          </h2>
          <ul className="space-y-2.5">
            {topics.map((t, i) => {
              const c = TINTS[i % TINTS.length]
              const isOpen = open === t.id
              return (
                <li key={t.id} className={cn('overflow-hidden rounded-[22px]', c.bg)}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : t.id)} className="flex w-full items-center gap-4 px-5 py-5 text-left">
                    <span className="min-w-0 flex-1">
                      <span lang={language.locale} className={cn('block font-display text-[22px] leading-tight font-extrabold tracking-[-0.03em]', c.hook)}>
                        {t.hook}
                      </span>
                      <span className="mt-1 block text-[14px] text-muted">
                        <span className="font-semibold text-ink">{t.title}</span> · ~3 min · A1
                      </span>
                    </span>
                    <ChevronDown className={cn('size-5 shrink-0 text-muted transition-transform duration-300', isOpen && 'rotate-180')} />
                  </button>
                  {isOpen && <TopicBody topic={t} language={language} speech={speech} />}
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </>
  )
}

/** Opened topic: Lingo's opener, an answer mic, and help when stuck (UI only). */
function TopicBody({ topic, language, speech }: { topic: SpeakTopic; language: Language; speech: ReturnType<typeof useSpeech> }) {
  const [answered, setAnswered] = useState(false)
  const mic = useMockListening(() => setAnswered(true))
  return (
    <div className="animate-rise px-5 pb-6">
      {/* Lingo's opener */}
      <div className="flex items-start gap-3">
        <img src="/icons/lingo-bubble.png" alt="Lingo" className="mt-1 size-8 shrink-0" />
        <div className="rounded-[20px] rounded-tl-md bg-white p-4">
          <p lang={language.locale} className="font-display text-[18px] leading-snug font-bold">
            {topic.opener[0]}
          </p>
          <p className="mt-1 text-[14px] text-muted">{topic.opener[1]}</p>
          <button
            type="button"
            onClick={() => speech.play(topic.opener[0])}
            disabled={!speech.available}
            title={speech.available ? 'Listen' : `No ${language.name} voice on this device yet`}
            className="press mt-3 inline-flex h-9 items-center gap-1.5 rounded-full bg-[#F5F4F1] px-3.5 text-[13px] font-semibold text-ink disabled:opacity-50"
          >
            <Volume2 className="size-4" /> Listen
          </button>
        </div>
      </div>

      {/* Your answer */}
      <div className="mt-8 flex flex-col items-center">
        <MicButton listening={mic.listening} onToggle={mic.toggle} label="Tap to answer" size="md" />
        {answered && !mic.listening && <p className="mt-2 animate-rise text-center text-[12px] text-muted">Preview — Lingo will reply and gently correct you here soon.</p>}
      </div>

      {/* Help when stuck */}
      <p className="mt-8 mb-2.5 text-[13px] font-semibold text-muted">Stuck? You could say…</p>
      <ul className="space-y-2">
        {topic.replies.map(([text, translation]) => (
          <li key={text}>
            <button
              type="button"
              onClick={() => speech.play(text)}
              disabled={!speech.available}
              className="press flex w-full items-center gap-3 rounded-[18px] bg-white px-4 py-3 text-left"
            >
              <span className="min-w-0 flex-1">
                <span lang={language.locale} className="block text-[15px] font-semibold">{text}</span>
                <span className="block text-[13px] text-muted">{translation}</span>
              </span>
              <Volume2 className={cn('size-4 shrink-0', speech.playing === text ? 'text-brand-500' : 'text-muted')} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
