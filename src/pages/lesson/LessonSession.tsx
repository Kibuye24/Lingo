import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import type { Lesson, Phrase } from '@/data/course'
import { LANGUAGES, type LanguageCode } from '@/data/languages'
import { buildExercises, sameWords, type Exercise } from '@/lib/exercises'
import { stopSpeaking, useSpeech } from '@/lib/speech'
import { getSettings } from '@/lib/settings'
import { useLearner } from '@/state/learner'
import { BottomSheet } from '@/components/ui/BottomSheet'
import { ExerciseView } from './ExerciseView'
import { FeedbackBar } from './FeedbackBar'
import { LessonSummary } from './LessonSummary'

interface Props {
  lang: LanguageCode
  title: string
  phrases: Phrase[]
  pool: Phrase[]
  review: boolean
  lesson?: Lesson
  /** Set for module milestone checkpoints. */
  checkpointId?: string
}

export type Status = 'answering' | 'correct' | 'wrong'

export function LessonSession({ lang, title, phrases, pool, review, lesson, checkpointId }: Props) {
  const language = LANGUAGES[lang]
  const navigate = useNavigate()
  const { completeLesson, logPractice, markStarted } = useLearner()
  const speech = useSpeech(language.locale)
  // Once a lesson has been opened, Home adds Study and Up next
  useEffect(() => markStarted(lang), [lang, markStarted])

  // Listening items are generated regardless; they fall back to reading if no voice is installed.
  const [queue, setQueue] = useState<Exercise[]>(() => buildExercises(phrases, { pool, audio: true, review }))
  const initialCount = useRef(queue.filter((e) => e.kind !== 'intro').length)
  const [pos, setPos] = useState(0)
  const [choice, setChoice] = useState<string | null>(null)
  const [built, setBuilt] = useState<number[]>([])
  const [status, setStatus] = useState<Status>('answering')
  const [misses, setMisses] = useState(0)
  const [requeued] = useState(() => new Set<number>())
  const [finished, setFinished] = useState<null | { minutes: number; accuracy: number }>(null)
  const [confirmExit, setConfirmExit] = useState(false)
  const started = useRef(Date.now())

  const ex = queue[pos]
  // Lessons and checkpoints return to the module page; reviews go back to Learn.
  const moduleNo = lesson?.unitNumber ?? (checkpointId ? Number(checkpointId.split('-').pop()) : null)
  const backTo = moduleNo ? `/learn/${lang}/module/${moduleNo}` : `/learn?lang=${lang}`

  // Speak new intro and listening items automatically.
  useEffect(() => {
    if (!ex || !speech.available || !getSettings().autoplay) return
    if (ex.kind === 'intro' || ex.kind === 'listen') {
      const t = setTimeout(() => speech.play(ex.phrase.text), 350)
      return () => clearTimeout(t)
    }
  }, [pos, speech.available]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => stopSpeaking(), [])

  const canCheck = ex && (ex.kind === 'intro' || (ex.kind === 'build' ? built.length > 0 : choice !== null))

  const check = useCallback(() => {
    if (!ex || ex.kind === 'intro') return
    const ok = ex.kind === 'build' ? sameWords(built.map((i) => ex.tiles[i]), ex.answer) : choice === ex.answer
    setStatus(ok ? 'correct' : 'wrong')
    if (!ok) {
      setMisses((m) => m + 1)
      // Bring a missed item back once, at the end, so it's practised before finishing.
      if (!requeued.has(pos)) {
        requeued.add(pos)
        setQueue((q) => [...q, ex])
      }
    } else if (speech.available && ex.kind !== 'listen') {
      speech.play(ex.phrase.text)
    }
  }, [ex, built, choice, pos, requeued, speech])

  const advance = useCallback(() => {
    if (pos + 1 >= queue.length) {
      const minutes = Math.max(1, Math.round((Date.now() - started.current) / 60000))
      const answered = initialCount.current
      setFinished({ minutes, accuracy: answered ? Math.max(0, Math.round(((answered - Math.min(misses, answered)) / answered) * 100)) : 100 })
      if (lesson) completeLesson(lesson.id, minutes)
      else if (checkpointId) completeLesson(checkpointId, minutes)
      else logPractice(lang, minutes)
      return
    }
    setPos((p) => p + 1)
    setChoice(null)
    setBuilt([])
    setStatus('answering')
  }, [pos, queue.length, misses, lesson, checkpointId, completeLesson, logPractice, lang])

  const primary = useCallback(() => {
    if (!ex) return
    if (ex.kind === 'intro' || status !== 'answering') advance()
    else if (canCheck) check()
  }, [ex, status, canCheck, advance, check])

  // Keyboard: Enter to check / continue, 1–4 to pick an option.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (finished || confirmExit || (e.target as HTMLElement)?.tagName === 'INPUT') return
      if (e.key === 'Enter') {
        e.preventDefault()
        primary()
      } else if (ex && 'options' in ex && status === 'answering' && /^[1-4]$/.test(e.key)) {
        const opt = ex.options[Number(e.key) - 1]
        if (opt) setChoice(opt)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [primary, ex, status, finished, confirmExit])

  const progress = useMemo(() => (finished ? 1 : pos / queue.length), [finished, pos, queue.length])

  const exit = () => (pos > 0 && !finished ? setConfirmExit(true) : navigate(backTo))

  if (finished) {
    return <LessonSummary checkpoint={!!checkpointId} lang={lang} title={title} phrases={phrases} lesson={lesson} review={review} minutes={finished.minutes} accuracy={finished.accuracy} backTo={backTo} speech={speech} />
  }

  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <header className="mx-auto flex w-full max-w-xl items-center gap-4 px-6 pt-[max(env(safe-area-inset-top),20px)] sm:pt-8">
        <button
          type="button"
          onClick={exit}
          aria-label="Leave lesson"
          className="press grid size-11 shrink-0 place-items-center rounded-full bg-[#F5F4F1] text-ink transition-colors hover:bg-[#EEECE8]"
        >
          <X className="size-5" />
        </button>
        <div
          role="progressbar"
          aria-label="Lesson progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#EEECE8]"
        >
          <div className="h-full rounded-full bg-brand-500 transition-[width] duration-500 ease-[var(--ease-out-soft)]" style={{ width: `${Math.max(progress * 100, 3)}%` }} />
        </div>
        <span className="w-10 text-right text-[13px] text-muted tabular-nums">
          {Math.min(pos + 1, queue.length)}/{queue.length}
        </span>
      </header>
      <p className="mx-auto mt-4 w-full max-w-xl px-6 text-[13px] text-muted">
        {language.name} · {title}
      </p>

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 pt-8 pb-52 sm:pt-12">
        {ex && (
          <ExerciseView
            key={pos}
            exercise={ex}
            language={language}
            speech={speech}
            status={status}
            choice={choice}
            onChoose={setChoice}
            built={built}
            onBuild={setBuilt}
          />
        )}
      </main>

      <FeedbackBar exercise={ex} status={status} canCheck={!!canCheck} onPrimary={primary} language={language} />

      <BottomSheet open={confirmExit} onClose={() => setConfirmExit(false)} title="Leave this lesson?" description="Your answers so far won’t be saved. You can pick it up again from the start any time.">
        {/* flex-1 only side by side: in a column it set the height basis to 0 and squashed the buttons */}
        <div className="flex flex-col gap-2.5 sm:flex-row-reverse">
          <button type="button" onClick={() => setConfirmExit(false)} className="press h-14 w-full shrink-0 rounded-full bg-ink text-[16px] font-bold text-white sm:flex-1">
            Keep going
          </button>
          <button
            type="button"
            onClick={() => navigate(backTo)}
            className="press h-14 w-full shrink-0 rounded-full bg-[#F5F4F1] text-[16px] font-semibold text-ink transition-colors hover:bg-[#EEECE8] sm:flex-1"
          >
            Leave lesson
          </button>
        </div>
      </BottomSheet>
    </div>
  )
}
