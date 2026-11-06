import type { LanguageCode } from '../languages'
import type { TopicId } from '../topics'

export type LessonKind = 'Vocabulary' | 'Phrases' | 'Conversation'
export type Level = 'A1' | 'A2' | 'B1' | 'B2'

export interface Phrase {
  id: string
  /** In the target language */
  text: string
  /** English meaning */
  translation: string
  /** Optional usage tip shown when the phrase is introduced */
  note?: string
}

export interface Lesson {
  id: string // `${lang}-${unit}-${index}`
  lang: LanguageCode
  unitNumber: number
  index: number
  title: string
  kind: LessonKind
  level: Level
  minutes: number
  phrases: Phrase[]
}

export interface Unit {
  id: string
  lang: LanguageCode
  number: number
  topic: TopicId
  title: string
  blurb: string
  photo: string
  /** Empty while the unit is still being written — shown honestly as "In preparation". */
  lessons: Lesson[]
}

/** Authoring format: [title, kind, [[text, translation, note?], ...]] */
export type RawLesson = [string, LessonKind, Array<[string, string, string?]>]
export type RawCourse = Partial<Record<TopicId, RawLesson[]>>
