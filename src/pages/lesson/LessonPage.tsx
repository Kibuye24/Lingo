import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { allLessons, getLesson, getUnit, type Phrase } from '@/data/course'
import { isLanguageCode, type LanguageCode } from '@/data/languages'
import { useLearner } from '@/state/learner'
import { NotFound } from '@/pages/NotFound'
import { LessonSession } from './LessonSession'

const shuffle = <T,>(xs: T[]) => xs.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map(([, x]) => x)

/** Resolves `/lesson/:id` — a course lesson, or `review-<lang>` for a quick mixed review. */
export function LessonPage() {
  const { id = '' } = useParams()
  const { state } = useLearner()

  const session = useMemo(() => {
    if (id.startsWith('review-')) {
      const lang = id.slice(7)
      if (!isLanguageCode(lang)) return null
      const done = new Set(state.languages[lang]?.completedLessons ?? [])
      const learned = allLessons(lang).filter((l) => done.has(l.id)).flatMap((l) => l.phrases)
      if (learned.length === 0) return null
      return { lang, title: 'Quick review', phrases: shuffle(learned).slice(0, 6), review: true as const, lesson: undefined }
    }
    const cp = id.match(/^checkpoint-(\w+)-(\d+)$/)
    if (cp && isLanguageCode(cp[1])) {
      const module = getUnit(cp[1], Number(cp[2]))
      if (!module?.lessons.length) return null
      const phrases = shuffle(module.lessons.flatMap((l) => l.phrases)).slice(0, 8)
      return { lang: cp[1], title: `${module.title} checkpoint`, phrases, review: true as const, lesson: undefined, checkpointId: id }
    }
    const lesson = getLesson(id)
    return lesson ? { lang: lesson.lang, title: lesson.title, phrases: lesson.phrases, review: false as const, lesson } : null
    // Only resolve once per lesson id; progress changes mid-session shouldn't reshuffle it.
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!session) return <NotFound />
  const pool: Phrase[] = allLessons(session.lang as LanguageCode).flatMap((l) => l.phrases)
  return <LessonSession key={id} {...session} pool={pool} />
}
