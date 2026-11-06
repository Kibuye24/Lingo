import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronDown, Lightbulb, Volume2, X } from 'lucide-react'
import { LANGUAGES, type LanguageCode } from '@/data/languages'
import { speak, voiceFor } from '@/lib/speech'
import { VOICES, type VoiceId } from '@/lib/voices'
import { cn } from '@/lib/cn'

/** Each character introduces themselves in the language being learnt. */
const INTRO: Record<LanguageCode, (name: string) => string> = {
  fr: (n) => `Bonjour ! Je m’appelle ${n}.`,
  es: (n) => `¡Hola! Me llamo ${n}.`,
  de: (n) => `Hallo! Ich heiße ${n}.`,
  it: (n) => `Ciao! Mi chiamo ${n}.`,
  nl: (n) => `Hallo! Ik heet ${n}.`,
  sw: (n) => `Jambo! Jina langu ni ${n}.`,
}

type Platform = 'ios' | 'android' | 'mac' | 'windows' | 'other'

function platform(): Platform {
  if (typeof navigator === 'undefined') return 'other'
  const ua = navigator.userAgent
  // iPadOS reports itself as a Mac, but has touch
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios'
  if (/Android/.test(ua)) return 'android'
  if (/Macintosh/.test(ua)) return 'mac'
  if (/Windows/.test(ua)) return 'windows'
  return 'other'
}

/** Where to download better voices on this device. */
const STEPS: Record<Platform, (lang: string) => string[]> = {
  ios: (l) => ['Settings', 'Accessibility', 'Spoken Content', 'Voices', l, 'Pick one marked Enhanced or Premium'],
  android: (l) => ['Settings', 'Accessibility', 'Text-to-speech output', 'Speech Services by Google ⚙', 'Install voice data', l],
  mac: (l) => ['System Settings', 'Accessibility', 'Spoken Content', 'System voice', 'Manage Voices…', l],
  windows: (l) => ['Settings', 'Time & language', 'Speech', 'Add voices', l],
  other: (l) => [`Your device’s speech or text-to-speech settings`, `Add a ${l} voice`],
}

/**
 * A nudge to install better voices: just a small link-like button, which opens a mini modal
 * with the steps for this device — so the Voice section stays light.
 */
export function DeviceVoiceTip({ lang, available }: { lang: LanguageCode; available: boolean }) {
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)
  const name = LANGUAGES[lang].name
  const steps = STEPS[platform()](name)

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => setShown(true), 10)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.removeEventListener('keydown', onKey)
    }
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  const close = () => {
    setShown(false)
    setTimeout(() => setOpen(false), 200)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="press inline-flex items-center gap-1.5 rounded-full py-1 text-[13px] font-semibold text-ink-soft transition-colors hover:text-ink"
      >
        <Lightbulb className="size-4 text-peach-600" />
        {available ? 'Make the voices sound more natural' : `Add a ${name} voice to hear them`}
        <ChevronDown className="size-4 text-muted" />
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 grid place-items-center p-6">
            <div onClick={close} className={cn('absolute inset-0 bg-ink/25 backdrop-blur-[2px] transition-opacity duration-200', shown ? 'opacity-100' : 'opacity-0')} />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="voice-tip-title"
              className={cn(
                'relative w-full max-w-[340px] rounded-[24px] bg-white p-5 shadow-[0_24px_60px_-20px_rgb(23_25_35/0.35)] transition-all duration-200 ease-[var(--ease-out-soft)]',
                shown ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
              )}
            >
              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-peach-100">
                  <Lightbulb className="size-[18px] text-peach-600" />
                </span>
                <div className="min-w-0 flex-1">
                  <p id="voice-tip-title" className="text-[16px] font-bold">
                    {available ? 'Better voices' : `Add a ${name} voice`}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-snug text-muted">Voices come from your device. Download one here:</p>
                </div>
                <button type="button" onClick={close} aria-label="Close" className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F5F4F1] text-ink hover:bg-[#EEECE8]">
                  <X className="size-4" />
                </button>
              </div>

              <ol className="mt-4 space-y-1.5">
                {steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-3 text-[14px]">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-[12px] font-bold text-brand-600">{i + 1}</span>
                    <span className="min-w-0">{s}</span>
                  </li>
                ))}
              </ol>

              <p className="mt-4 text-[12px] leading-snug text-muted">Then come back to Lingo — reopen it if the new voice doesn’t show up.</p>
              <button type="button" onClick={close} className="press mt-4 h-11 w-full rounded-full bg-ink text-[15px] font-semibold text-white">
                Got it
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}

/** Pick who reads phrases aloud. Tapping a character selects it and plays a short hello. */
export function VoicePicker({ value, onChange, lang, available }: { value: VoiceId; onChange: (v: VoiceId) => void; lang: LanguageCode; available: boolean }) {
  const [playing, setPlaying] = useState<VoiceId | null>(null)
  const [expanded, setExpanded] = useState<VoiceId | null>(null)
  const language = LANGUAGES[lang]

  const preview = async (id: VoiceId, name: string) => {
    if (!available) return
    setPlaying(id)
    await speak(INTRO[lang](name), language.locale, undefined, id)
    setPlaying((p) => (p === id ? null : p))
  }

  /** Which voice on this device they use — honest when it can't match. */
  const deviceLine = (v: (typeof VOICES)[number]) => {
    if (!available) return null
    const d = voiceFor(language.locale, v.id)
    if (!d) return null
    const region = d.lang.split(/[-_]/)[1]
    const accent = region && !language.locale.endsWith(region) ? ` · ${region} accent` : ''
    return d.matches ? `Voice: ${d.name}${accent}` : `No ${v.gender} ${language.name} voice on this device — using ${d.name}`
  }

  // Compact list: name + vibe per row; the chevron reveals who it suits and the device voice
  return (
    <ul role="radiogroup" aria-label="Voice" className="divide-y divide-[#F0EDE8] overflow-hidden rounded-[18px] bg-white ring-1 ring-black/[0.04]">
      {VOICES.map((v) => {
        const on = value === v.id
        const isOpen = expanded === v.id
        const device = deviceLine(v)
        return (
          <li key={v.id}>
            <div className="flex items-center">
              <button
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => {
                  onChange(v.id)
                  void preview(v.id, v.name)
                }}
                className="flex min-w-0 flex-1 items-center gap-3 py-3 pl-3.5 text-left"
              >
                <span className={cn('grid size-9 shrink-0 place-items-center rounded-full font-display text-[15px] font-extrabold', v.tint)}>{v.name[0]}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 text-[15px] font-bold">
                    {v.name}
                    {playing === v.id && <Volume2 aria-label="Playing a preview" className="size-3.5 text-brand-500" />}
                  </span>
                  <span className="block truncate text-[13px] text-muted">{v.vibe}</span>
                </span>
                <span
                  aria-hidden
                  className={cn('grid size-5 shrink-0 place-items-center rounded-full transition-colors', on ? 'bg-brand-500 text-white' : 'ring-1 ring-[#DDD9D3]')}
                >
                  {on && <Check className="size-3" strokeWidth={3} />}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? null : v.id)}
                aria-expanded={isOpen}
                aria-label={`${isOpen ? 'Hide' : 'Show'} details for ${v.name}`}
                className="grid size-11 shrink-0 place-items-center text-muted transition-colors hover:text-ink"
              >
                <ChevronDown className={cn('size-4 transition-transform duration-300', isOpen && 'rotate-180')} />
              </button>
            </div>
            {isOpen && (
              <div className="animate-rise pr-4 pb-3.5 pl-[60px] text-[13px] leading-snug">
                <p className="text-ink-soft">{v.blurb}</p>
                {device && <p className="mt-1 text-[12px] text-muted">{device}</p>}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
