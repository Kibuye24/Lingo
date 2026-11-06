import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { Check, Search, SearchX, X } from 'lucide-react'
import { COURSES } from '@/data/course'
import type { LanguageCode } from '@/data/languages'
import { useLearner } from '@/state/learner'
import { cn } from '@/lib/cn'

const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").toLowerCase()

interface Props {
  open: boolean
  onClose: () => void
  lang: LanguageCode
}

/**
 * Search, as a panel that drops in from the top of the page. Finds lessons by title, phrase or
 * English meaning (accent-insensitive). Results appear once you type.
 */
export function LessonSearchSheet({ open, onClose, lang }: Props) {
  const [q, setQ] = useState('')
  const [mounted, setMounted] = useState(open)
  const [visible, setVisible] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const { course } = useLearner()
  const snap = course(lang)

  // Mount → animate in; animate out → unmount
  useEffect(() => {
    if (open) {
      setMounted(true)
      const t = setTimeout(() => {
        setVisible(true)
        input.current?.focus()
      }, 20)
      return () => clearTimeout(t)
    }
    setVisible(false)
    const t = setTimeout(() => {
      setMounted(false)
      setQ('')
    }, 250)
    return () => clearTimeout(t)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const results = useMemo(() => {
    const needle = fold(q.trim())
    if (!needle) return []
    const units = COURSES[lang]
    const rows = units.flatMap((u) =>
      u.lessons.map((l) => {
        const hit = l.phrases.find((p) => fold(p.text).includes(needle) || fold(p.translation).includes(needle))
        const match = fold(l.title).includes(needle) || fold(u.title).includes(needle) || !!hit
        return match ? { lesson: l, unit: u, hit } : null
      }),
    )
    return rows.filter(Boolean).slice(0, 30) as Array<{ lesson: (typeof units)[number]['lessons'][number]; unit: (typeof units)[number]; hit?: { text: string; translation: string } }>
  }, [q, lang])

  const go = (id: string) => {
    onClose()
    navigate(`/lesson/${id}`)
  }

  if (!mounted) return null

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div onClick={onClose} className={cn('absolute inset-0 bg-ink/20 backdrop-blur-[3px] transition-opacity duration-250', visible ? 'opacity-100' : 'opacity-0')} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className={cn(
          'relative mx-auto mt-[max(env(safe-area-inset-top),16px)] w-[calc(100%-24px)] max-w-[560px] overflow-hidden rounded-[24px] bg-white shadow-[0_24px_60px_-20px_rgb(23_25_35/0.35)] ring-1 ring-black/[0.04] sm:mt-20',
          'transition-all duration-250 ease-[var(--ease-out-soft)]',
          visible ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0',
        )}
      >
        <label className="flex items-center gap-3 px-5">
          <Search className="size-5 shrink-0 text-muted" />
          <span className="sr-only">Search</span>
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search"
            enterKeyHint="search"
            className="h-16 min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-muted/80"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F5F4F1] text-ink transition-colors hover:bg-[#EEECE8]">
            <X className="size-4" />
          </button>
        </label>

        {q.trim() && (
          <div className="no-scrollbar max-h-[60dvh] overflow-y-auto border-t border-[#F0EEEA] px-2 py-2">
            {results.length === 0 ? (
              <div className="flex flex-col items-center px-4 py-10 text-center">
                <SearchX className="size-7 text-brand-300" />
                <p className="mt-3 font-semibold">Nothing found for “{q}”</p>
                <p className="mt-1 text-[14px] text-muted">Try an English word, or a simpler phrase.</p>
              </div>
            ) : (
              <ul>
                {results.map(({ lesson, unit, hit }) => (
                  <li key={lesson.id}>
                    <button type="button" onClick={() => go(lesson.id)} className="flex w-full items-center gap-3 rounded-[16px] px-3 py-3 text-left transition-colors hover:bg-[#F7F5F2]">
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
        )}
      </div>
    </div>,
    document.body,
  )
}
