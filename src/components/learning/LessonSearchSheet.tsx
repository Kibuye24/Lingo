import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Search, SearchX } from 'lucide-react'
import { BottomSheet } from '@/components/ui/BottomSheet'
import { COURSES } from '@/data/course'
import { LANGUAGES, type LanguageCode } from '@/data/languages'
import { useLearner } from '@/state/learner'

const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").toLowerCase()

interface Props {
  open: boolean
  onClose: () => void
  lang: LanguageCode
}

/** Search lessons by title, phrase or English meaning — accent-insensitive. */
export function LessonSearchSheet({ open, onClose, lang }: Props) {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const { course } = useLearner()
  const snap = course(lang)

  const results = useMemo(() => {
    const needle = fold(q.trim())
    const units = COURSES[lang]
    const rows = units.flatMap((u) =>
      u.lessons.map((l) => {
        const hit = needle ? l.phrases.find((p) => fold(p.text).includes(needle) || fold(p.translation).includes(needle)) : undefined
        const match = !needle || fold(l.title).includes(needle) || fold(u.title).includes(needle) || !!hit
        return match ? { lesson: l, unit: u, hit } : null
      }),
    )
    return rows.filter(Boolean).slice(0, needle ? 30 : 6) as Array<{ lesson: (typeof units)[number]['lessons'][number]; unit: (typeof units)[number]; hit?: { text: string; translation: string } }>
  }, [q, lang])

  const go = (id: string) => {
    onClose()
    navigate(`/lesson/${id}`)
  }

  return (
    <BottomSheet open={open} onClose={onClose} title={`Search ${LANGUAGES[lang].name}`} description="Find a lesson, phrase or situation.">
      <label className="relative block">
        <span className="sr-only">Search lessons</span>
        <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try “coffee”, “hotel” or “merci”"
          className="h-13 w-full rounded-2xl border border-line bg-paper pr-4 pl-12 text-[15px] outline-none transition-colors placeholder:text-muted/70 focus:border-brand-300 focus:bg-white"
        />
      </label>

      <div className="no-scrollbar mt-4 max-h-[48dvh] overflow-y-auto">
        {!q && <p className="mb-2 text-[12px] font-semibold tracking-[0.2em] text-muted uppercase">Suggested</p>}
        {results.length === 0 ? (
          <div className="flex flex-col items-center py-10 text-center">
            <SearchX className="size-8 text-brand-300" />
            <p className="mt-3 font-semibold">Nothing found for “{q}”</p>
            <p className="mt-1 text-sm text-muted">Try an English word, or a simpler phrase.</p>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {results.map(({ lesson, unit, hit }) => (
              <li key={lesson.id}>
                <button type="button" onClick={() => go(lesson.id)} className="flex w-full items-center gap-3 rounded-xl px-1 py-3 text-left transition-colors hover:bg-brand-50">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold">{lesson.title}</span>
                    <span className="block truncate text-[13px] text-muted">
                      {hit ? `${hit.text} — ${hit.translation}` : `Module ${unit.number} · ${unit.title} · ${lesson.minutes} min`}
                    </span>
                  </span>
                  {snap.isComplete(lesson.id) && <Check className="size-4 text-brand-500" strokeWidth={3} aria-label="Completed" />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </BottomSheet>
  )
}
