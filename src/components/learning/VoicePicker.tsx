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
  const language = LANGUAGES[lang]

  const preview = async (id: VoiceId, name: string) => {
    if (!available) return
    setPlaying(id)
    await speak(INTRO[lang](name), language.locale, undefined, id)
    setPlaying((p) => (p === id ? null : p))
  }

  return (
    <div role="radiogroup" aria-label="Voice" className="grid grid-cols-2 gap-2.5">
      {VOICES.map((v) => {
        const on = value === v.id
        return (
          <button
            key={v.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => {
              onChange(v.id)
              void preview(v.id, v.name)
            }}
            className={cn(
              'press relative flex flex-col items-start rounded-[20px] bg-white p-4 text-left transition-shadow',
              on ? 'ring-2 ring-brand-400' : 'ring-1 ring-black/[0.04] hover:ring-black/[0.08]',
            )}
          >
            <span className="flex w-full items-center justify-between">
              <span className={cn('grid size-11 place-items-center rounded-full font-display text-[18px] font-extrabold', v.tint)}>{v.name[0]}</span>
              {on ? (
                <span className="grid size-6 place-items-center rounded-full bg-brand-500 text-white">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
              ) : (
                available && <Volume2 className={cn('size-4', playing === v.id ? 'text-brand-500' : 'text-muted/60')} />
              )}
            </span>
            <span className="mt-3 block text-[16px] font-bold">{v.name}</span>
            <span className="block text-[13px] font-semibold text-ink-soft">{v.vibe}</span>
            <span className="mt-1 block text-[12px] leading-snug text-muted">{v.blurb}</span>
            {/* Which voice on this device they use — honest when it can't match */}
            {available && (() => {
              const d = voiceFor(language.locale, v.id)
              if (!d) return null
              const region = d.lang.split(/[-_]/)[1]
              const accent = region && !language.locale.endsWith(region) ? ` · ${region} accent` : ''
              return (
                <span className="mt-2 block text-[11px] leading-snug text-muted/80">
                  {d.matches ? `Voice: ${d.name}${accent}` : `No ${v.gender} ${language.name} voice on this device — using ${d.name}`}
                </span>
              )
            })()}
            {playing === v.id && <span className="sr-only">Playing a preview</span>}
          </button>
        )
      })}
    </div>
  )
}
