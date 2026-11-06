import type { LanguageCode } from '../languages'
import { TOPICS } from '../topics'
import type { Level, RawCourse, Unit } from './types'

const LEVELS: Level[] = ['A1', 'A1', 'A2', 'A2', 'A2', 'B1', 'B1']

/** Turn compact authoring data into units and lessons with stable ids. */
export function buildCourse(lang: LanguageCode, raw: RawCourse): Unit[] {
  return TOPICS.map((topic, i) => {
    const number = i + 1
    const lessons = (raw[topic.id] ?? []).map(([title, kind, items], li) => {
      const id = `${lang}-${number}-${li + 1}`
      return {
        id,
        lang,
        unitNumber: number,
        index: li + 1,
        title,
        kind,
        level: LEVELS[i],
        minutes: 1 + items.length,
        phrases: items.map(([text, translation, note], pi) => ({ id: `${id}-${pi + 1}`, text, translation, note })),
      }
    })
    return { id: `${lang}-${number}`, lang, number, topic: topic.id, title: topic.title, blurb: topic.blurb, photo: topic.photo, lessons }
  })
}
