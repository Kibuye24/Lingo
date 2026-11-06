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

/** All device voices for a language, best first (exact locale + high-quality names lead). */
function voicesFor(locale: string) {
  if (!supported) return []
  const want = locale.toLowerCase()
  const lang = want.slice(0, 2)
  const norm = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-').toLowerCase()
  const score = (v: SpeechSynthesisVoice) => (norm(v) === want ? 2 : 0) + (/natural|google|premium|enhanced/i.test(v.name) ? 1 : 0)
  return window.speechSynthesis
    .getVoices()
    .filter((v) => norm(v).startsWith(lang))
    .sort((a, b) => score(b) - score(a))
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
