import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Check, ChevronDown, Search, Turtle, Volume2 } from 'lucide-react'
import { COURSES } from '@/data/course'
import { LANGUAGES, isLanguageCode, type Language } from '@/data/languages'
import { GRAMMAR, SOUNDS } from '@/data/study'
import { useLearner } from '@/state/learner'
import { useSpeech } from '@/lib/speech'
import { cn } from '@/lib/cn'
import { STUDY, type StudyKind } from '@/components/learning/StudySection'
import { D2, StudyHeading, StudyShell, StudyTitle } from '@/components/brand/StudyShell'
import { NotFound } from '@/pages/NotFound'

const isStudyKind = (v: unknown): v is StudyKind => typeof v === 'string' && v in STUDY
const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").toLowerCase()

type Speech = ReturnType<typeof useSpeech>
type Line = { id: string; text: string; translation: string }

/** Grammar, Pronunciation and Useful phrases — same structure as Vocabulary. */
export function StudyPage() {
  const { lang, kind } = useParams()
  const language = isLanguageCode(lang) ? LANGUAGES[lang] : undefined
  const speech = useSpeech(language?.locale ?? 'en')
  if (!language || !isStudyKind(kind) || kind === 'vocabulary') return <NotFound />

  const meta = STUDY[kind]
  const count = kind === 'grammar' ? `${GRAMMAR[language.code].length} guides` : kind === 'pronunciation' ? `${SOUNDS[language.code].length} sounds` : null

  return (
    <StudyShell label="Study">
      <StudyTitle context={`${language.name}${count ? ` · ${count}` : ''}`} title={meta.title} blurb={`${meta.blurb}.`} />
      {!speech.available && kind !== 'grammar' && (
        <p className="mt-4 text-[13px] text-muted">Audio plays with your device’s {language.name} voice — none is installed in this browser yet.</p>
      )}
      <div className="mt-12">
        {kind === 'phrases' && <Phrases language={language} speech={speech} />}
        {kind === 'grammar' && <Grammar language={language} speech={speech} />}
        {kind === 'pronunciation' && <Pronunciation language={language} speech={speech} />}
      </div>
    </StudyShell>
  )
}

/** Cream row with phrase, meaning and a listen button (optionally a slow button). */
function LineRow({ p, language, speech, learned, slow, surface = D2.cream }: { p: Line; language: Language; speech: Speech; learned?: boolean; slow?: boolean; surface?: string }) {
  const playing = speech.playing === p.text
  return (
    <li className={cn('flex items-center gap-3 rounded-[20px] px-5 py-4', surface)}>
      <span className="min-w-0 flex-1">
        <span lang={language.locale} className="flex items-center gap-1.5 font-display text-[17px] font-bold tracking-[-0.02em]">
          {p.text}
          {learned && <Check className="size-3.5 text-brand-500" strokeWidth={3} aria-label="Learned" />}
        </span>
        <span className="block text-[13px] text-muted">{p.translation}</span>
      </span>
      {slow && (
        <button
          type="button"
          onClick={() => speech.play(p.text, 0.6)}
          disabled={!speech.available}
          aria-label={`Listen to “${p.text}” slowly`}
          className="press grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink shadow-soft disabled:opacity-40"
        >
          <Turtle className="size-[18px]" />
        </button>
      )}
      <button
        type="button"
        onClick={() => speech.play(p.text)}
        disabled={!speech.available}
        aria-label={`Listen to “${p.text}”`}
        className={cn('press grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink shadow-soft disabled:opacity-40', playing && 'text-brand-500')}
      >
        <Volume2 className="size-[18px]" />
      </button>
    </li>
  )
}

/** Phrasebook: every phrase in the course, searchable, grouped by situation. */
function Phrases({ language, speech }: { language: Language; speech: Speech }) {
  const { state } = useLearner()
  const [q, setQ] = useState('')
  const done = new Set(state.languages[language.code]?.completedLessons ?? [])
  const groups = useMemo(() => {
    const needle = fold(q.trim())
    return COURSES[language.code]
      .flatMap((m) => m.lessons.map((l) => ({ m, l })))
      .map(({ m, l }) => ({ m, l, phrases: l.phrases.filter((p) => !needle || fold(p.text).includes(needle) || fold(p.translation).includes(needle)) }))
      .filter((g) => g.phrases.length)
  }, [q, language.code])

  return (
    <>
      <label className="relative block">
        <span className="sr-only">Search phrases</span>
        <Search className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-ink" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Search in English or ${language.name}`}
          className={cn('h-14 w-full rounded-2xl pr-5 pl-13 text-[15px] outline-none placeholder:text-muted focus:ring-2 focus:ring-brand-200', D2.soft)}
        />
      </label>
      {groups.length === 0 ? (
        <p className="py-12 text-center text-[15px] text-muted">No phrases match “{q}”.</p>
      ) : (
        <div className="mt-12 space-y-12">
          {groups.map(({ m, l, phrases }) => (
            <section key={l.id}>
              <StudyHeading aside={<span className="text-[13px] text-muted">{m.title}</span>}>{l.title}</StudyHeading>
              <ul className="space-y-2.5">
                {phrases.map((p) => (
                  <LineRow key={p.id} p={p} language={language} speech={speech} learned={done.has(l.id)} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  )
}

function Grammar({ language, speech }: { language: Language; speech: Speech }) {
  const topics = GRAMMAR[language.code]
  const [open, setOpen] = useState<string | null>(topics[0]?.id ?? null)
  return (
    <ul className="space-y-2.5">
      {topics.map((t) => {
        const isOpen = open === t.id
        return (
          <li key={t.id} className={cn('overflow-hidden rounded-[22px] transition-colors', D2.cream)}>
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : t.id)} className="flex w-full items-center gap-4 px-5 py-5 text-left">
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-bold">{t.title}</span>
                <span className="mt-0.5 block text-[14px] text-muted">{t.summary}</span>
              </span>
              <ChevronDown className={cn('size-5 shrink-0 text-muted transition-transform duration-300', isOpen && 'rotate-180')} />
            </button>
            {isOpen && (
              <div className="animate-rise px-5 pb-5">
                <ul className="space-y-2.5">
                  {t.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-400" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 mb-2.5 text-[13px] font-semibold text-muted">Examples</p>
                <ul className="space-y-2">
                  {t.examples.map(([text, translation]) => (
                    <LineRow key={text} p={{ id: text, text, translation }} language={language} speech={speech} surface="bg-white" />
                  ))}
                </ul>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function Pronunciation({ language, speech }: { language: Language; speech: Speech }) {
  return (
    <div className="space-y-12">
      {SOUNDS[language.code].map((s) => (
        <section key={s.id}>
          <StudyHeading>{s.title}</StudyHeading>
          <p className="-mt-1 mb-4 text-[15px] leading-relaxed text-muted">{s.tip}</p>
          <ul className="space-y-2.5">
            {s.examples.map(([text, translation]) => (
              <LineRow key={text} p={{ id: text, text, translation }} language={language} speech={speech} slow />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
