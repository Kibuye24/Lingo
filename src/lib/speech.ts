import { useCallback, useEffect, useState } from 'react'
import { getSettings } from './settings'
import { getVoice, type VoiceId } from './voices'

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
 * The best voices for a language: no robotic ones, the exact accent (fr-FR over fr-CA) when the
 * device has it, and only the top quality tier — so a character never falls back to a worse voice
 * just to sound different. Several voices only come back when they're equally good.
 */
function voicesFor(locale: string) {
  if (!supported) return []
  const want = locale.toLowerCase()
  const norm = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-').toLowerCase()
  const all = window.speechSynthesis.getVoices().filter((v) => norm(v).startsWith(want.slice(0, 2)) && !ROBOTIC.test(v.name))
  const exact = all.filter((v) => norm(v) === want)
  const pool = exact.length ? exact : all
  const best = Math.max(0, ...pool.map(quality))
  return pool.filter((v) => quality(v) === best)
}

const findVoice = (locale: string, slot = 0) => {
  const list = voicesFor(locale)
  return list.length ? list[slot % list.length] : undefined
}

export function speak(text: string, locale: string, rate?: number, voiceId?: VoiceId): Promise<void> {
  const settings = getSettings()
  const character = getVoice(voiceId ?? settings.voice)
  // Default speed follows Settings → Audio speed; callers can still ask for slow playback.
  // The voice character then nudges pace and pitch.
  const r = (rate ?? (settings.audioSpeed === 'slower' ? 0.75 : 0.92)) * character.pace
  return new Promise((resolve) => {
    const voice = findVoice(locale, character.slot)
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
