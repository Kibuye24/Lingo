import type { LanguageCode } from '../languages'
import { buildCourse } from './build'
import { fr } from './fr'
import { es } from './es'
import { de } from './de'
import { it } from './it'
import { nl } from './nl'
import { sw } from './sw'
import type { Lesson, Unit } from './types'

export * from './types'

/**
 * Course content. Static for now; this module is the single integration point for a
 * content API or Supabase table later — the rest of the app only reads through these helpers.
 */
export const COURSES: Record<LanguageCode, Unit[]> = {
  fr: buildCourse('fr', fr),
  es: buildCourse('es', es),
  de: buildCourse('de', de),
  it: buildCourse('it', it),
  nl: buildCourse('nl', nl),
  sw: buildCourse('sw', sw),
}

const LESSONS = new Map<string, Lesson>()
for (const units of Object.values(COURSES)) for (const u of units) for (const l of u.lessons) LESSONS.set(l.id, l)

export const getLesson = (id: string) => LESSONS.get(id)
export const getUnit = (lang: LanguageCode, number: number) => COURSES[lang][number - 1]
export const allLessons = (lang: LanguageCode) => COURSES[lang].flatMap((u) => u.lessons)
