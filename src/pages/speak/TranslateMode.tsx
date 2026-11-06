import { useState } from 'react'
import { ArrowLeftRight, ChevronDown, Copy, Maximize2, Phone, Volume2 } from 'lucide-react'
import { LANGUAGES, type LanguageCode } from '@/data/languages'
import { DEMO_TRANSLATION, EMERGENCY_NUMBER, TRAVEL_CATEGORIES, TRAVEL_PHRASES, type TravelCategory } from '@/data/speak'
import { useSpeech } from '@/lib/speech'
import { cn } from '@/lib/cn'
import { Flag } from '@/components/ui/Flag'
import { MicButton, useMockListening } from '@/components/brand/MicButton'
import { ShowOverlay } from './ShowOverlay'

type Line = [string, string]

const CATEGORY_BLURB: Record<TravelCategory, string> = {
  around: 'Metro, tickets, directions and taxis',
  eating: 'Tables, menus, allergies and the bill',
  hotel: 'Check-in, breakfast and Wi-Fi',
  emergency: 'Help, doctors, police — and 112',
}

function EnglishBadge() {
  return <span className="grid size-8 place-items-center rounded-full bg-paper text-[11px] font-extrabold ring-1 ring-line">EN</span>
}

/**
 * Travel companion. UI only: the mic shows a listening state, then an example result so
 * the layout can be reviewed. Live speech-to-text + translation plug in at `onHeard`.
 */
export function TranslateMode({ lang }: { lang: LanguageCode }) {
  const language = LANGUAGES[lang]
  const speech = useSpeech(language.locale)
  const [swapped, setSwapped] = useState(false)
  const [result, setResult] = useState(false)
  const [open, setOpen] = useState<TravelCategory | null>(null)
  const [show, setShow] = useState<Line | null>(null)
  const [copied, setCopied] = useState(false)
  const mic = useMockListening(() => setResult(true))

  const target = DEMO_TRANSLATION.target[lang]
  const resultLine: Line = swapped ? [DEMO_TRANSLATION.source, target] : [target, DEMO_TRANSLATION.source]
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(resultLine[0])
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable */
    }
  }

  const from = swapped ? language.name : 'English'
  const to = swapped ? 'English' : language.name

  return (
    <>
      <h1 className="mt-12 mb-8 text-[20px] font-bold tracking-[-0.02em]">
        Say it in {from}, hear it in {to}
      </h1>

      <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-12">
        {/* Translator */}
        <section aria-label="Translator">
          {/* Direction */}
          <div className="flex items-center gap-2 rounded-full bg-[#F5F4F1] p-1.5">
            <span className="flex flex-1 items-center justify-center gap-2 text-[15px] font-semibold">
              {swapped ? <Flag code={lang} className="size-8" /> : <EnglishBadge />}
              {from}
            </span>
            <button
              type="button"
              onClick={() => {
                setSwapped((s) => !s)
                setResult(false)
              }}
              aria-label="Swap languages"
              className={cn('press grid size-11 place-items-center rounded-full bg-white text-ink shadow-soft transition-transform duration-500', swapped && 'rotate-180')}
            >
              <ArrowLeftRight className="size-[18px]" />
            </button>
            <span className="flex flex-1 items-center justify-center gap-2 text-[15px] font-semibold">
              {swapped ? <EnglishBadge /> : <Flag code={lang} className="size-8" />}
              {to}
            </span>
          </div>

          <div className="mt-14 mb-4 flex flex-col items-center">
            <MicButton listening={mic.listening} onToggle={mic.toggle} label={swapped ? `Let them speak ${language.name}` : 'Tap and say it in English'} />
          </div>

          {/* Result */}
          {result && !mic.listening ? (
            <div className="mt-10 animate-rise rounded-[28px] bg-[#FBF7F4] p-6 text-ink">
              <div className="flex items-center justify-between">
                <p className="text-[13px] text-muted">“{resultLine[1]}”</p>
                <span className="rounded-full bg-peach-100 px-2.5 py-0.5 text-[11px] font-bold text-peach-600">Example</span>
              </div>
              <p lang={swapped ? undefined : language.locale} className="mt-3 font-display text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em]">
                {resultLine[0]}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {!swapped && (
                  <button
                    type="button"
                    onClick={() => speech.play(resultLine[0])}
                    disabled={!speech.available}
                    title={speech.available ? 'Listen' : `No ${language.name} voice on this device yet`}
                    className="press inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-[14px] font-semibold text-ink shadow-soft disabled:opacity-50"
                  >
                    <Volume2 className="size-4" /> Listen
                  </button>
                )}
                {!swapped && (
                  <button type="button" onClick={() => setShow(resultLine)} className="press inline-flex h-11 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-bold text-white">
                    <Maximize2 className="size-4" /> Show
                  </button>
                )}
                <button type="button" onClick={copy} className="press inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-[14px] font-semibold text-ink shadow-soft">
                  <Copy className="size-4" /> {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="mt-5 text-[12px] text-muted">Preview — live translation is coming soon. This shows how a result will look.</p>
            </div>
          ) : null}
        </section>

        {/* Travel phrases — numbered cards that open, like Grammar */}
        <section aria-labelledby="travel-h">
          <h2 id="travel-h" className="mb-5 text-[20px] font-bold tracking-[-0.02em]">
            Travel phrases
          </h2>
          <ul className="space-y-2.5">
            {TRAVEL_CATEGORIES.map((c) => {
              const isOpen = open === c.id
              const lines = TRAVEL_PHRASES[lang][c.id]
              return (
                <li key={c.id} className="overflow-hidden rounded-[22px] bg-[#FBF7F4]">
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : c.id)} className="flex w-full items-center gap-4 px-5 py-5 text-left">
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17px] font-bold">{c.label}</span>
                      <span className="mt-0.5 block text-[14px] text-muted">{CATEGORY_BLURB[c.id]}</span>
                    </span>
                    <ChevronDown className={cn('size-5 shrink-0 text-muted transition-transform duration-300', isOpen && 'rotate-180')} />
                  </button>
                  {isOpen && (
                    <div className="animate-rise px-5 pb-5">
                      {c.id === 'emergency' && (
                        <a href={`tel:${EMERGENCY_NUMBER}`} className="press mb-3 flex items-center gap-3 rounded-[18px] bg-[#FFF3F1] p-4">
                          <span className="grid size-11 place-items-center rounded-full bg-[#e5484d] text-white">
                            <Phone className="size-5" />
                          </span>
                          <span className="flex-1">
                            <span className="block font-display text-[22px] leading-none font-extrabold text-[#c4282d]">{EMERGENCY_NUMBER}</span>
                            <span className="text-[13px] text-ink-soft">Emergency number — tap to call</span>
                          </span>
                        </a>
                      )}
                      <ul className="space-y-2">
                        {lines.map((line) => (
                          <li key={line[0]} className="flex items-center gap-3 rounded-[18px] bg-white py-3.5 pr-3.5 pl-4">
                            <span className="min-w-0 flex-1">
                              <span lang={language.locale} className="block font-display text-[16px] font-bold tracking-[-0.02em]">{line[0]}</span>
                              <span className="block text-[13px] text-muted">{line[1]}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => speech.play(line[0])}
                              disabled={!speech.available}
                              aria-label={`Listen to “${line[0]}”`}
                              title={speech.available ? 'Listen' : `No ${language.name} voice on this device yet`}
                              className={cn('press grid size-10 shrink-0 place-items-center rounded-full bg-[#F5F4F1] text-ink disabled:opacity-40', speech.playing === line[0] && 'text-brand-500')}
                            >
                              <Volume2 className="size-[18px]" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setShow(line)}
                              aria-label={`Show “${line[0]}” full screen`}
                              className="press grid size-10 shrink-0 place-items-center rounded-full bg-ink text-white"
                            >
                              <Maximize2 className="size-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <ShowOverlay line={show} language={language} speech={speech} onClose={() => setShow(null)} />
    </>
  )
}
