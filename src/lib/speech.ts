import { useCallback, useEffect, useState } from 'react'
import { getSettings } from './settings'

/**
 * Pronunciation audio via the browser's built-in speech synthesis (Web Speech API).
 * It works offline on most devices but quality depends on installed voices, so we only
 * offer audio when a voice for the target language actually exists.
 * Swap `speak` for recorded / cloud TTS audio later without touching callers.
 */
const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

function findVoice(locale: string) {
  if (!supported) return undefined
  const voices = window.speechSynthesis.getVoices()
  const lang = locale.slice(0, 2).toLowerCase()
  return (
    voices.find((v) => v.lang.replace('_', '-').toLowerCase() === locale.toLowerCase() && /natural|google|premium|enhanced/i.test(v.name)) ??
    voices.find((v) => v.lang.replace('_', '-').toLowerCase() === locale.toLowerCase()) ??
    voices.find((v) => v.lang.toLowerCase().startsWith(lang))
  )
}

export function speak(text: string, locale: string, rate?: number): Promise<void> {
  // Default speed follows Settings → Audio speed; callers can still ask for slow playback.
  const r = rate ?? (getSettings().audioSpeed === 'slower' ? 0.75 : 0.92)
  return new Promise((resolve) => {
    const voice = findVoice(locale)
    if (!supported || !voice) return resolve()
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.voice = voice
    u.lang = voice.lang
    u.rate = r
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
