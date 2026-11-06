import { LEVELS, levelModules, type LevelId } from '@/data/levels'
import { COURSES, type Lesson, type Unit } from '@/data/course'
import type { LanguageCode } from '@/data/languages'

/** Everything about a learner's position in a course, derived from completed lesson ids. */
export interface CourseSnapshot {
  currentUnit: Unit
  nextLesson: Lesson | null
  unitDone: number
  unitTotal: number
  unitProgress: number
  courseDone: number
  courseTotal: number
  courseProgress: number
  isComplete: (lessonId: string) => boolean
}

export function snapshot(lang: LanguageCode, completed: readonly string[]): CourseSnapshot {
  const done = new Set(completed)
  const units = COURSES[lang].filter((u) => u.lessons.length > 0)
  const lessons = units.flatMap((u) => u.lessons)
  const nextLesson = lessons.find((l) => !done.has(l.id)) ?? null
  const currentUnit = nextLesson ? units.find((u) => u.number === nextLesson.unitNumber)! : units[units.length - 1]
  const unitDone = currentUnit.lessons.filter((l) => done.has(l.id)).length
  const courseDone = lessons.filter((l) => done.has(l.id)).length
  return {
    currentUnit,
    nextLesson,
    unitDone,
    unitTotal: currentUnit.lessons.length,
    unitProgress: unitDone / currentUnit.lessons.length,
    courseDone,
    courseTotal: lessons.length,
    courseProgress: lessons.length ? courseDone / lessons.length : 0,
    isComplete: (id) => done.has(id),
  }
}

export const unitCompletion = (unit: Unit, completed: readonly string[]) => {
  const done = unit.lessons.filter((l) => completed.includes(l.id)).length
  return { done, total: unit.lessons.length, ratio: unit.lessons.length ? done / unit.lessons.length : 0 }
}

// ── CEFR levels ──────────────────────────────────────────────────────────────

export type LevelStatus = 'done' | 'active' | 'upcoming' | 'preparing'

export const checkpointId = (lang: LanguageCode, module: number) => `checkpoint-${lang}-${module}`

/** The level a learner is working through: the first level with content they haven't finished. */
export function currentLevel(lang: LanguageCode, completed: readonly string[]): LevelId {
  const withContent = LEVELS.filter((l) => levelModules(lang, l.id).some((m) => m.lessons.length))
  const open = withContent.find((l) => levelModules(lang, l.id).flatMap((m) => m.lessons).some((x) => !completed.includes(x.id)))
  return (open ?? withContent[withContent.length - 1] ?? LEVELS[0]).id
}

export function levelProgress(lang: LanguageCode, level: LevelId, completed: readonly string[]) {
  const modules = levelModules(lang, level).filter((m) => m.lessons.length)
  const lessons = modules.flatMap((m) => m.lessons)
  const done = lessons.filter((l) => completed.includes(l.id)).length
  const current = currentLevel(lang, completed)
  const status: LevelStatus =
    lessons.length === 0 ? 'preparing' : done === lessons.length ? 'done' : level === current ? 'active' : 'upcoming'
  const next = lessons.find((l) => !completed.includes(l.id))
  return {
    modules,
    lessons,
    done,
    total: lessons.length,
    ratio: lessons.length ? done / lessons.length : 0,
    minutes: lessons.reduce((n, l) => n + l.minutes, 0),
    status,
    next,
    /** 1-based position of the module containing the next lesson. */
    moduleIndex: next ? modules.findIndex((m) => m.number === next.unitNumber) + 1 : modules.length,
  }
}
