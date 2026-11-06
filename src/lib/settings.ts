import { useCallback, useEffect, useState } from 'react'
import { DEFAULT_VOICE, type VoiceId } from './voices'

/**
 * App preferences, persisted per device. Kept separate from learning progress so a
 * "reset progress" never wipes how someone likes the app set up.
 */
export interface Settings {
  /** Daily goal in minutes */
  dailyGoal: 5 | 10 | 15 | 20
  /** Speak new phrases automatically in lessons */
  autoplay: boolean
  /** Default pronunciation speed */
  audioSpeed: 'slower' | 'normal' | 'faster'
  /** Voice character that reads phrases aloud */
  voice: VoiceId
  reminder: { on: boolean; time: string }
}

export const DEFAULT_SETTINGS: Settings = {
  dailyGoal: 10,
  autoplay: true,
  audioSpeed: 'normal',
  voice: DEFAULT_VOICE,
  reminder: { on: false, time: '19:00' },
}

const KEY = 'lingo.settings.v1'
const EVENT = 'lingo:settings'

export function getSettings(): Settings {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(getSettings)

  useEffect(() => {
    const sync = () => setSettings(getSettings())
    window.addEventListener(EVENT, sync)
    return () => window.removeEventListener(EVENT, sync)
  }, [])

  const update = useCallback((patch: Partial<Settings>) => {
    const next = { ...getSettings(), ...patch }
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      /* storage unavailable */
    }
    setSettings(next)
    window.dispatchEvent(new Event(EVENT))
  }, [])

  return { settings, update }
}
