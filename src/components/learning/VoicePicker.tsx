import { useState } from 'react'
import { Check, Lightbulb, Volume2 } from 'lucide-react'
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
  ios: (l) => ['Settings', 'Accessibility', 'Spoken Content', 'Voices', l, 'pick one marked Enhanced or Premium'],
  android: (l) => ['Settings', 'Accessibility', 'Text-to-speech output', 'Speech Services by Google ⚙', 'Install voice data', l],
  mac: (l) => ['System Settings', 'Accessibility', 'Spoken Content', 'System voice', 'Manage Voices…', l],
  windows: (l) => ['Settings', 'Time & language', 'Speech', 'Add voices', l],
  other: (l) => [`Your device’s speech or text-to-speech settings`, `add a ${l} voice`],
}

/** A nudge to install better voices — they make every character sound more natural. */
export function DeviceVoiceTip({ lang, available }: { lang: LanguageCode; available: boolean }) {
  const name = LANGUAGES[lang].name
  const steps = STEPS[platform()](name)
  return (
    <div className="flex gap-3 rounded-[18px] bg-white p-4 ring-1 ring-black/[0.04]">
      <Lightbulb className="mt-0.5 size-5 shrink-0 text-peach-600" />
      <div className="min-w-0 text-[13px] leading-relaxed text-ink-soft">
        <p className="font-semibold text-ink">{available ? 'Want them to sound more natural?' : `Add a ${name} voice to hear them`}</p>
        <p className="mt-1">
          Voices come from your device. {available ? 'Downloading a better one makes every character sound more lifelike:' : 'Download one here:'}
        </p>
        <p className="mt-2 font-medium text-ink">{steps.join(' → ')}</p>
        <p className="mt-2 text-muted">Then come back to Lingo — reopen it if the new voice doesn’t show up.</p>
      </div>
    </div>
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
