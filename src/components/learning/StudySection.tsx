import { BookA, ChevronRight, MessageSquareQuote, Puzzle, Volume2, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { allLessons } from '@/data/course'
import type { LanguageCode } from '@/data/languages'
import { GRAMMAR, SOUNDS } from '@/data/study'
import { useLearner } from '@/state/learner'
import { cn } from '@/lib/cn'

export type StudyKind = 'vocabulary' | 'grammar' | 'pronunciation' | 'phrases'

export const STUDY: Record<StudyKind, { title: string; blurb: string; icon: LucideIcon; chip: string }> = {
  vocabulary: { title: 'Vocabulary', blurb: 'Build your word bank', icon: BookA, chip: 'bg-brand-100 text-brand-500' },
  grammar: { title: 'Grammar', blurb: 'Understand how it works', icon: Puzzle, chip: 'bg-peach-100 text-peach-500' },
  pronunciation: { title: 'Pronunciation', blurb: 'Sound more natural', icon: Volume2, chip: 'bg-brand-100 text-brand-500' },
  phrases: { title: 'Useful phrases', blurb: 'Words you’ll actually use', icon: MessageSquareQuote, chip: 'bg-[#ffe4e4] text-[#e5484d]' },
}

export const STUDY_ORDER: StudyKind[] = ['vocabulary', 'grammar', 'pronunciation', 'phrases']

/** "Study · Language essentials" — reference material that sits alongside the lesson path. */
export function StudySection({ lang }: { lang: LanguageCode }) {
  const { state } = useLearner()
  const done = new Set(state.languages[lang]?.completedLessons ?? [])
  const lessons = allLessons(lang)
  const learned = lessons.filter((l) => done.has(l.id)).reduce((n, l) => n + l.phrases.length, 0)
  const total = lessons.reduce((n, l) => n + l.phrases.length, 0)

  const meta: Record<StudyKind, string> = {
    vocabulary: learned ? `${learned} learned` : 'Empty',
    grammar: `${GRAMMAR[lang].length} guides`,
    pronunciation: `${SOUNDS[lang].length} sounds`,
    phrases: `${total} phrases`,
  }

  return (
    <section aria-labelledby="study-h">
      <h2 id="study-h" className="text-[19px] font-bold sm:text-xl">
        Study
      </h2>
      <p className="mt-0.5 mb-4 text-[14px] text-muted">Language essentials</p>
      <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {STUDY_ORDER.map((kind) => {
          const { title, blurb, icon: Icon, chip } = STUDY[kind]
          return (
            <li key={kind}>
              <Link
                to={`/learn/${lang}/study/${kind}`}
                className="press group flex items-center gap-4 rounded-[20px] bg-white p-4 shadow-soft ring-1 ring-black/[0.02] transition-shadow hover:shadow-lift"
              >
                <span className={cn('grid size-12 shrink-0 place-items-center rounded-[14px]', chip)}>
                  <Icon className="size-[22px]" strokeWidth={1.8} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[16px] font-semibold">{title}</span>
                  <span className="block text-[14px] text-muted">{blurb}</span>
                </span>
                <span className="hidden text-[12px] text-muted min-[380px]:block">{meta[kind]}</span>
                <ChevronRight className="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
