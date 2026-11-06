import { useCallback, useEffect, useState } from 'react'
import type { LanguageCode } from '@/data/languages'
import type { ThemeId } from '@/data/vocabulary'

/**
 * Which vocabulary themes a learner has finished practising, per language.
 * Kept in localStorage for now; would move into the learner record with a backend.
 */
const key = (lang: LanguageCode) => `lingo.vocab.done.${lang}`
const EVENT = 'lingo:vocab'

function read(lang: LanguageCode): ThemeId[] {
  try {
    return JSON.parse(localStorage.getItem(key(lang)) ?? '[]')
  } catch {
    return []
  }
}

export function useVocabProgress(lang: LanguageCode) {
  const [done, setDone] = useState<ThemeId[]>(() => read(lang))

  useEffect(() => {
    setDone(read(lang))
    const sync = () => setDone(read(lang))
    window.addEventListener(EVENT, sync)
    return () => window.removeEventListener(EVENT, sync)
  }, [lang])

  const markDone = useCallback(
    (id: ThemeId) => {
      const next = Array.from(new Set([...read(lang), id]))
      try {
        localStorage.setItem(key(lang), JSON.stringify(next))
      } catch {
        /* storage unavailable */
      }
      setDone(next)
      window.dispatchEvent(new Event(EVENT))
    },
    [lang],
  )

  return { done, isDone: (id: ThemeId) => done.includes(id), markDone }
}
