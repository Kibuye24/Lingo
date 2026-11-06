import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getLesson } from '@/data/course'
import { isLanguageCode, type LanguageCode } from '@/data/languages'
import type { LevelId } from '@/data/levels'
import { snapshot, type CourseSnapshot } from '@/lib/progress'

/**
 * Learner state. Persisted to localStorage for now; the shape maps onto a Supabase
 * `learner_languages` + `lesson_completions` pair of tables when a backend is wired in.
 */
export interface LanguageProgress {
  code: LanguageCode
  completedLessons: string[]
  minutes: number
  startedAt: string
}

export interface LearnerState {
  name: string
  avatar?: string
  activeLanguage: LanguageCode | null
  languages: Partial<Record<LanguageCode, LanguageProgress>>
  /** Local dates (YYYY-MM-DD) with any learning activity — drives the streak. */
  activeDays: string[]
  /** Minutes learned per local date — drives the weekly chart and daily goal. */
  minutesByDay: Record<string, number>
  /** Languages where a lesson has been opened at least once — Home shows more once you’ve begun. */
  startedLanguages?: LanguageCode[]
  /** Languages where they've said Home's "first phrase" out loud — Home then shows Practice out loud. */
  triedFirstPhrase?: LanguageCode[]
  /** Starting level from onboarding ("How much French do you know?"), per language. */
  placement?: Partial<Record<LanguageCode, LevelId>>
}

const STORAGE_KEY = 'lingo.learner.v2'
const EMPTY: LearnerState = { name: '', activeLanguage: null, languages: {}, activeDays: [], minutesByDay: {} }
/** Today as a local YYYY-MM-DD date. */
export const localDay = (d = new Date()) => d.toLocaleDateString('en-CA')
const today = () => localDay()

function load(): LearnerState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY
  } catch {
    return EMPTY
  }
}

const newProgress = (code: LanguageCode): LanguageProgress => ({ code, completedLessons: [], minutes: 0, startedAt: today() })

interface LearnerApi {
  state: LearnerState
  isNewUser: boolean
  enrolled: LanguageProgress[]
  active: LanguageProgress | null
  isEnrolled: (code: LanguageCode) => boolean
  setActiveLanguage: (code: LanguageCode) => void
  enroll: (codes: LanguageCode[], name?: string) => void
  completeLesson: (lessonId: string, minutes: number) => void
  /** Time spent in practice that isn't a lesson (reviews, speaking). */
  logPractice: (code: LanguageCode, minutes: number) => void
  course: (code: LanguageCode) => CourseSnapshot
  updateProfile: (patch: { name?: string }) => void
  /** Record that a lesson in this language has been opened. */
  markStarted: (code: LanguageCode) => void
  /** Record that they've said the first phrase out loud. */
  markTriedFirstPhrase: (code: LanguageCode) => void
  /** Save the level someone says they're starting at. */
  setPlacement: (code: LanguageCode, level: LevelId) => void
  /** Clears all learning data on this device. */
  reset: () => void
}

const Ctx = createContext<LearnerApi | null>(null)

export function LearnerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LearnerState>(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* storage unavailable (private mode) — state stays in memory */
    }
  }, [state])

  const setActiveLanguage = useCallback((code: LanguageCode) => {
    setState((s) => (s.languages[code] ? { ...s, activeLanguage: code } : s))
  }, [])

  const enroll = useCallback((codes: LanguageCode[], name?: string) => {
    setState((s) => {
      const languages = { ...s.languages }
      for (const code of codes) languages[code] ??= newProgress(code)
      return { ...s, name: name ?? s.name, languages, activeLanguage: s.activeLanguage ?? codes[0] ?? null }
    })
  }, [])

  const completeLesson = useCallback((lessonId: string, minutes: number) => {
    // Course lessons, or module checkpoints (`checkpoint-<lang>-<module>`).
    const lang = getLesson(lessonId)?.lang ?? lessonId.match(/^checkpoint-(\w+)-\d+$/)?.[1]
    if (!isLanguageCode(lang)) return
    const lesson = { lang }
    setState((s) => {
      const prev = s.languages[lesson.lang] ?? newProgress(lesson.lang)
      const completedLessons = prev.completedLessons.includes(lessonId) ? prev.completedLessons : [...prev.completedLessons, lessonId]
      const day = today()
      return {
        ...s,
        activeLanguage: lesson.lang,
        languages: { ...s.languages, [lesson.lang]: { ...prev, completedLessons, minutes: prev.minutes + minutes } },
        activeDays: s.activeDays.includes(day) ? s.activeDays : [...s.activeDays, day],
        minutesByDay: { ...s.minutesByDay, [day]: (s.minutesByDay[day] ?? 0) + minutes },
      }
    })
  }, [])

  const logPractice = useCallback((code: LanguageCode, minutes: number) => {
    setState((s) => {
      const prev = s.languages[code]
      if (!prev) return s
      const day = today()
      return {
        ...s,
        languages: { ...s.languages, [code]: { ...prev, minutes: prev.minutes + minutes } },
        activeDays: s.activeDays.includes(day) ? s.activeDays : [...s.activeDays, day],
        minutesByDay: { ...s.minutesByDay, [day]: (s.minutesByDay[day] ?? 0) + minutes },
      }
    })
  }, [])

  const markStarted = useCallback((code: LanguageCode) => {
    setState((s) => (s.startedLanguages?.includes(code) ? s : { ...s, startedLanguages: [...(s.startedLanguages ?? []), code] }))
  }, [])

  const markTriedFirstPhrase = useCallback((code: LanguageCode) => {
    setState((s) => (s.triedFirstPhrase?.includes(code) ? s : { ...s, triedFirstPhrase: [...(s.triedFirstPhrase ?? []), code] }))
  }, [])

  const setPlacement = useCallback((code: LanguageCode, level: LevelId) => {
    setState((s) => ({ ...s, placement: { ...s.placement, [code]: level } }))
  }, [])

  const api = useMemo<LearnerApi>(() => {
    const enrolled = Object.values(state.languages).filter(Boolean) as LanguageProgress[]
    const active = state.activeLanguage ? (state.languages[state.activeLanguage] ?? null) : null
    return {
      state,
      isNewUser: enrolled.length === 0,
      enrolled,
      active,
      isEnrolled: (code) => !!state.languages[code],
      setActiveLanguage,
      enroll,
      completeLesson,
      logPractice,
      course: (code) => snapshot(code, state.languages[code]?.completedLessons ?? []),
      updateProfile: (patch) => setState((s) => ({ ...s, ...(patch.name !== undefined ? { name: patch.name.trim() } : {}) })),
      markStarted,
      markTriedFirstPhrase,
      setPlacement,
      reset: () => setState(EMPTY),
    }
  }, [state, setActiveLanguage, enroll, completeLesson, logPractice, markStarted, markTriedFirstPhrase, setPlacement])

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useLearner() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLearner must be used inside <LearnerProvider>')
  return ctx
}
