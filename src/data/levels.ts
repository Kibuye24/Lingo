import { COURSES, type Unit } from './course'
import type { LanguageCode } from './languages'

export type LevelId = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'

export interface Level {
  id: LevelId
  name: string
  blurb: string
  /** Shown on the Overview tab while a level's modules are still being written. */
  planned: string[]
}

/** CEFR levels, in order. Learners move through them sequentially. */
export const LEVELS: Level[] = [
  { id: 'A1', name: 'Beginner', blurb: 'Start from zero. Learn everyday words and simple phrases.', planned: [] },
  {
    id: 'A2', name: 'Elementary', blurb: 'Handle simple conversations and familiar topics.',
    planned: ['Describe your home, family and plans', 'Talk about what you did yesterday', 'Make and change arrangements', 'Understand short announcements'],
  },
  {
    id: 'B1', name: 'Intermediate', blurb: 'Express opinions, tell stories and navigate daily life.',
    planned: ['Share opinions and give reasons', 'Tell a story in the past', 'Deal with problems while travelling', 'Follow the main points of a conversation'],
  },
  {
    id: 'B2', name: 'Upper Intermediate', blurb: 'Discuss complex topics with confidence and nuance.',
    planned: ['Debate pros and cons', 'Understand films and podcasts', 'Write clear, detailed messages', 'Adapt your tone formal or casual'],
  },
  {
    id: 'C1', name: 'Advanced', blurb: 'Speak fluently on professional and academic subjects.',
    planned: ['Present and negotiate at work', 'Understand implicit meaning', 'Use idioms naturally', 'Structure long arguments'],
  },
  {
    id: 'C2', name: 'Proficient', blurb: 'Near-native fluency. Master subtle expression.',
    planned: ['Express fine shades of meaning', 'Understand any accent or register', 'Play with humour and wordplay', 'Summarise complex sources'],
  },
]

export const LEVEL_BY_ID = Object.fromEntries(LEVELS.map((l) => [l.id, l])) as Record<LevelId, Level>
export const isLevelId = (v: unknown): v is LevelId => typeof v === 'string' && v in LEVEL_BY_ID

/**
 * Modules that make up a level. All current content is A1; later levels return [] until
 * written, and the UI shows them as "in preparation". Content API integration point.
 */
export function levelModules(lang: LanguageCode, level: LevelId): Unit[] {
  return level === 'A1' ? COURSES[lang] : []
}

export const levelLessons = (lang: LanguageCode, level: LevelId) => levelModules(lang, level).flatMap((m) => m.lessons)

/** Formats total lesson minutes as a friendly estimate, e.g. "~2h" or "~45 min". */
export function formatDuration(minutes: number) {
  if (minutes < 60) return `~${minutes} min`
  const h = minutes / 60
  return `~${Number.isInteger(h) ? h : h.toFixed(1).replace(/\.0$/, '')}h`
}
