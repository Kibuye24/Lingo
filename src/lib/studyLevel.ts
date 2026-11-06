import { useSearchParams } from 'react-router-dom'
import type { LanguageCode } from '@/data/languages'
import { LEVELS, isLevelId, type LevelId } from '@/data/levels'
import { currentLevel } from '@/lib/progress'
import { useLearner } from '@/state/learner'

/** Onboarding's "How much … do you know?" answers → a starting level. */
export const PLACEMENT: Record<string, LevelId> = {
  new: 'A1',
  some: 'A1',
  basic: 'A2',
  intermediate: 'B1',
  advanced: 'B2',
  proficient: 'C1',
}

const rank = (l: LevelId) => LEVELS.findIndex((x) => x.id === l)

/**
 * The level study material is pitched at for this learner: whichever is further along —
 * where they said they started, or where their lessons have taken them.
 */
export function useLearnerLevel(lang: LanguageCode): LevelId {
  const { state } = useLearner()
  const fromCourse = currentLevel(lang, state.languages[lang]?.completedLessons ?? [])
  const placed = state.placement?.[lang]
  return placed && rank(placed) > rank(fromCourse) ? placed : fromCourse
}

/** The closest level that has material — looking down first (easier), then up. */
export function nearestWithContent(level: LevelId, has: (l: LevelId) => boolean): LevelId | undefined {
  const i = rank(level)
  for (let d = 1; d < LEVELS.length; d++) {
    const below = LEVELS[i - d]?.id
    if (below && has(below)) return below
    const above = LEVELS[i + d]?.id
    if (above && has(above)) return above
  }
  return undefined
}

/**
 * The level a Study page is showing: the learner's level unless they've picked another
 * (kept in the URL as ?level=B1 so back/forward and shared links keep it).
 */
export function useStudyLevel(lang: LanguageCode) {
  const mine = useLearnerLevel(lang)
  const [params, setParams] = useSearchParams()
  const picked = params.get('level')
  const level = isLevelId(picked) ? picked : mine
  const setLevel = (l: LevelId) => setParams(l === mine ? {} : { level: l }, { replace: true })
  return { level, setLevel, mine }
}
