import { useCallback, useEffect, useState } from 'react'
import { getSettings } from './settings'
import { getVoice, type VoiceCharacter, type VoiceId } from './voices'

/**
 * Pronunciation audio via the browser's built-in speech synthesis (Web Speech API).
 * It works offline on most devices but quality depends on installed voices, so we only
 * offer audio when a voice for the target language actually exists.
 * Swap `speak` for recorded / cloud TTS audio later without touching callers.
 */
const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

/**
 * Voices that sound robotic or are novelty effects. iOS/macOS ship the old "Eloquence" set
 * (Eddy, Flo, Grandma…) in most languages, plus English novelty voices — never use them.
 */
const ROBOTIC =
  /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|fred|kathy)\b/i

/** Higher is better: premium / enhanced / neural voices sound far more natural. */
const quality = (v: SpeechSynthesisVoice) => {
  const id = `${v.name} ${v.voiceURI}`
  if (/premium|neural|natural/i.test(id)) return 3
  if (/enhanced|google/i.test(id)) return 2
  return 1
}

/**
 * Browsers don't say whether a voice is female or male, so we recognise the common ones by name
 * (Apple, Microsoft and a few Google voices across our six languages). Unknown names are neutral.
 */
const FEMALE = new Set(
  'amélie amelie audrey aurélie aurelie marie chantal julie denise eloise hortense sylvie ariane céline celine virginie brigitte yvette coralie jacqueline monica mónica marisol paulina angelica angélica francisca isabela soledad elvira helena laura lucia lucía dalia elena anna petra katja amala hedda louisa vicki seraphina alice federica paola elsa isabella carla fiamma claire ellen colette fenna zuri rehema sara'.split(' '),
)
const MALE = new Set(
  'thomas nicolas jacques henri paul claude sébastien sebastien remy rémy jorge juan diego carlos álvaro alvaro pablo raul raúl markus yannick conrad stefan killian florian luca cosimo giorgio benigno xander maarten frank arnaud rafiki daudi'.split(' '),
)
const GOOGLE_FEMALE = /google (français|deutsch|italiano|nederlands)/i

function genderOf(v: SpeechSynthesisVoice): 'female' | 'male' | undefined {
  if (GOOGLE_FEMALE.test(v.name)) return 'female'
  const words = v.name.toLowerCase().replace(/[()]/g, ' ').split(/[\s-]+/)
  if (words.some((w) => FEMALE.has(w))) return 'female'
  if (words.some((w) => MALE.has(w))) return 'male'
  return undefined
}

const norm = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-').toLowerCase()

/** Every usable (non-robotic) voice for a language. */
function voicesFor(locale: string) {
  if (!supported) return []
  const lang = locale.slice(0, 2).toLowerCase()
  return window.speechSynthesis.getVoices().filter((v) => norm(v).startsWith(lang) && !ROBOTIC.test(v.name))
}

/**
 * The voice for a character: one of the right gender if the device has it (the main accent
 * first — fr-FR over fr-CA — then the best quality), otherwise the best voice available. When a
 * device has two equally good voices of that gender, the character's slot picks between them.
 */
function pickVoice(locale: string, character: VoiceCharacter) {
  const all = voicesFor(locale)
  if (!all.length) return undefined
  const want = locale.toLowerCase()
  const gendered = all.filter((v) => genderOf(v) === character.gender)
  const neutral = all.filter((v) => !genderOf(v))
  const pool = gendered.length ? gendered : neutral.length ? neutral : all
  const score = (v: SpeechSynthesisVoice) => (norm(v) === want ? 10 : 0) + quality(v)
  const top = Math.max(...pool.map(score))
  const best = pool.filter((v) => score(v) === top)
  return best[character.slot % best.length]
}

/** Any usable voice for the language — used to decide whether to offer audio at all. */
const findVoice = (locale: string) => voicesFor(locale)[0]

/** Which device voice a character will use, and whether it matches their gender. For Settings. */
export function voiceFor(locale: string, id: VoiceId) {
  const character = getVoice(id)
  const v = pickVoice(locale, character)
  if (!v) return undefined
  // "Microsoft Denise Online (Natural) - French (France)" → "Denise Online"
  const name = v.name.split(' - ')[0].replace(/\s*\(.*?\)\s*/g, ' ').replace(/^(Microsoft|Google)\s+/i, '').trim()
  return { name, lang: v.lang, matches: genderOf(v) === character.gender }
}

/** Speaking rate for Settings → Audio speed (1 = the voice's natural pace). */
const SPEED = { slower: 0.75, normal: 0.92, faster: 1.12 } as const

export function speak(text: string, locale: string, rate?: number, voiceId?: VoiceId): Promise<void> {
  const settings = getSettings()
  const character = getVoice(voiceId ?? settings.voice)
  // Default speed follows Settings → Audio speed; callers can still ask for slow playback.
  // The voice character then nudges pace and pitch.
  const r = (rate ?? SPEED[settings.audioSpeed] ?? SPEED.normal) * character.pace
  return new Promise((resolve) => {
    const voice = pickVoice(locale, character)
    if (!supported || !voice) return resolve()
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.voice = voice
    u.lang = voice.lang
    u.rate = r
    u.pitch = character.pitch
    u.onend = () => resolve()
    u.onerror = () => resolve()
    window.speechSynthesis.speak(u)
  })
}

export const stopSpeaking = () => {
  if (supported) window.speechSynthesis.cancel()
}

/** Tracks whether audio is available for a locale and which text is currently playing. */
export function useSpeech(locale: string) {
  const [available, setAvailable] = useState(() => !!findVoice(locale))
  const [playing, setPlaying] = useState<string | null>(null)

  useEffect(() => {
    if (!supported) return
    const update = () => setAvailable(!!findVoice(locale))
    update()
    window.speechSynthesis.addEventListener('voiceschanged', update)
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', update)
      window.speechSynthesis.cancel()
    }
  }, [locale])

  const play = useCallback(
    async (text: string, rate?: number) => {
      setPlaying(text)
      await speak(text, locale, rate)
      setPlaying((p) => (p === text ? null : p))
    },
    [locale],
  )

  return { available, playing, play }
}
