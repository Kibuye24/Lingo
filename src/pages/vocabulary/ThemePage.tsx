import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, RotateCcw, Turtle, Volume2 } from 'lucide-react'
import { LANGUAGES, isLanguageCode, type Language } from '@/data/languages'
import { getTheme, type VocabTheme } from '@/data/vocabulary'
import { useSpeech } from '@/lib/speech'
import { useVocabProgress } from '@/lib/useVocabProgress'
import { cn } from '@/lib/cn'
import { MicButton, useMockListening } from '@/components/brand/MicButton'
import { D2, StudyHeading, StudyShell, StudyTitle } from '@/components/brand/StudyShell'
import { NotFound } from '@/pages/NotFound'

type Tab = 'browse' | 'practice'
type Speech = ReturnType<typeof useSpeech>

export function ThemePage() {
  const { lang, theme: themeId } = useParams()
  const [params, setParams] = useSearchParams()
  const language = isLanguageCode(lang) ? LANGUAGES[lang] : undefined
  const speech = useSpeech(language?.locale ?? 'en')
  const theme = isLanguageCode(lang) && themeId ? getTheme(lang, themeId) : undefined
  if (!language || !theme || theme.words.length === 0) return <NotFound />

  const tab: Tab = params.get('tab') === 'practice' ? 'practice' : 'browse'
  const setTab = (t: Tab) => {
    setParams(t === 'practice' ? { tab: t } : {}, { replace: true })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <StudyShell label="Vocabulary" back={`/learn/${language.code}/study/vocabulary`}>
      <StudyTitle context={`${theme.title} · ${theme.words.length} words`} title={theme.name} titleLang={language.locale} />

      {/* Browse / Practice — quiet segmented control */}
      <div role="tablist" aria-label="Mode" className={cn('relative mt-8 grid h-12 grid-cols-2 rounded-full p-1 sm:max-w-[360px]', D2.soft)}>
        <span
          aria-hidden
          className={cn(
            'absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-soft transition-transform duration-500 ease-[var(--ease-out-soft)]',
            tab === 'practice' && 'translate-x-full',
          )}
        />
        {(['browse', 'practice'] as const).map((id) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn('relative z-10 rounded-full text-[15px] font-semibold capitalize transition-colors', tab === id ? 'text-ink' : 'text-muted hover:text-ink')}
          >
            {id}
          </button>
        ))}
      </div>

      <div key={tab} className="animate-rise">
        {tab === 'browse' ? <Browse theme={theme} language={language} speech={speech} onPractice={() => setTab('practice')} /> : <Practice theme={theme} language={language} speech={speech} />}
      </div>
    </StudyShell>
  )
}

function Browse({ theme, language, speech, onPractice }: { theme: VocabTheme; language: Language; speech: Speech; onPractice: () => void }) {
  return (
    <>
      <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {theme.words.map((word, i) => {
          const playing = speech.playing === word.text
          return (
            <li key={word.text}>
              <button
                type="button"
                onClick={() => speech.play(word.text)}
                disabled={!speech.available}
                className={cn('press flex w-full flex-col rounded-[20px] p-4 text-left transition-colors disabled:cursor-default', playing ? 'bg-brand-50 ring-2 ring-brand-200' : `${D2.cream} enabled:hover:bg-[#F5F2EE]`)}
              >
                <span className="flex items-start justify-between">
                  <span className={cn('font-display text-[22px] leading-none font-extrabold tracking-[-0.04em] tabular-nums', playing ? 'text-brand-500' : 'text-[#dcd9e4]')}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <Volume2 className={cn('size-4', playing ? 'text-brand-500' : 'text-muted/60', !speech.available && 'opacity-40')} />
                </span>
                <span lang={language.locale} className="mt-4 block font-display text-[19px] leading-tight font-bold tracking-[-0.02em]">
                  {word.text}
                </span>
                <span className="mt-0.5 block text-[13px] text-muted">{word.translation}</span>
              </button>
            </li>
          )
        })}
      </ul>

      {theme.sentences.length > 0 && (
        <section aria-labelledby="sentences-h" className="mt-14">
          <StudyHeading id="sentences-h">In a sentence</StudyHeading>
          <ul className="space-y-2.5">
            {theme.sentences.map((s) => (
              <li key={s.text} className={cn('rounded-[20px] px-5 py-4', D2.cream)}>
                <p lang={language.locale} className="font-display text-[17px] font-bold tracking-[-0.02em]">{s.text}</p>
                <p className="mt-0.5 text-[14px] text-muted">{s.translation}</p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => speech.play(s.text)}
                    disabled={!speech.available}
                    className="press inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-[13px] font-semibold text-ink shadow-soft disabled:opacity-50"
                  >
                    <Volume2 className="size-4" /> Listen
                  </button>
                  <button
                    type="button"
                    onClick={() => speech.play(s.text, 0.6)}
                    disabled={!speech.available}
                    className="press inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-[13px] font-semibold text-ink shadow-soft disabled:opacity-50"
                  >
                    <Turtle className="size-4" /> Slowly
                  </button>
                </div>
              </li>
            ))}
          </ul>
          {!speech.available && <p className="mt-3 text-[12px] text-muted">Audio plays once a {language.name} voice is available on this device.</p>}
        </section>
      )}

      <div className="sticky bottom-[calc(env(safe-area-inset-bottom)+100px)] z-20 mt-10 sm:max-w-[360px] lg:bottom-6">
        <button type="button" onClick={onPractice} className="press flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-[16px] font-bold text-white">
          Practise these words <ArrowRight className="size-5" />
        </button>
      </div>
    </>
  )
}

/** Flashcards: see the word, say it out loud, reveal the meaning, then Again / Got it. */
function Practice({ theme, language, speech }: { theme: VocabTheme; language: Language; speech: Speech }) {
  const { markDone } = useVocabProgress(language.code)
  const [queue, setQueue] = useState(() => theme.words.map((_, i) => i))
  const [revealed, setRevealed] = useState(false)
  const [said, setSaid] = useState(false)
  const mic = useMockListening(() => setSaid(true), 2400)
  const total = theme.words.length
  const learned = total - queue.length

  const next = (gotIt: boolean) => {
    const [head, ...rest] = queue
    const nq = gotIt ? rest : [...rest, head]
    if (nq.length === 0) markDone(theme.id)
    setQueue(nq)
    setRevealed(false)
    setSaid(false)
  }

  if (queue.length === 0) {
    return (
      <div className="mt-12 max-w-[520px]">
        <span className="grid size-16 animate-[pop_0.5s] place-items-center rounded-full bg-brand-500 text-white">
          <Check className="size-8" strokeWidth={2.6} />
        </span>
        <p className="mt-6 text-[32px] leading-tight font-extrabold tracking-[-0.035em]">All {total} words practised</p>
        <p className="mt-1 text-[16px] text-muted">{theme.title} is marked as done.</p>
        <div className="mt-8 space-y-2.5">
          <Link to={`/learn/${language.code}/study/vocabulary`} className="press flex h-14 items-center justify-center gap-2 rounded-full bg-ink text-[16px] font-bold text-white">
            All themes <ArrowRight className="size-4" />
          </Link>
          <button
            type="button"
            onClick={() => setQueue(theme.words.map((_, i) => i))}
            className={cn('press flex h-14 w-full items-center justify-center gap-2 rounded-full text-[16px] font-semibold text-ink', D2.soft, D2.softHover)}
          >
            <RotateCcw className="size-4" /> Practise again
          </button>
        </div>
      </div>
    )
  }

  const word = theme.words[queue[0]]
  return (
    <div className="mt-8 max-w-[520px]">
      {/* Progress — one segment per word */}
      <div className="flex gap-1">
        {theme.words.map((_, i) => (
          <span key={i} className={cn('h-1.5 flex-1 rounded-full', i < learned ? 'bg-brand-500' : 'bg-[#EEECE8]')} />
        ))}
      </div>
      <p className="mt-2.5 text-[13px] text-muted">
        {learned} of {total} learned · {queue.length} to go
      </p>

      <div key={queue[0] + '-' + queue.length} className={cn('mt-8 flex min-h-[320px] animate-rise flex-col items-center rounded-[28px] px-6 pt-6 pb-8 text-center', D2.cream)}>
        <button
          type="button"
          onClick={() => speech.play(word.text)}
          disabled={!speech.available}
          aria-label="Listen"
          className="press grid size-11 self-end place-items-center rounded-full bg-white text-ink shadow-soft disabled:opacity-40"
        >
          <Volume2 className="size-5" />
        </button>
        <p lang={language.locale} className="mt-4 text-[44px] leading-none font-extrabold tracking-[-0.045em]">
          {word.text}
        </p>
        <div className="mt-4 h-7">
          {revealed ? (
            <p className="animate-rise text-[18px] text-muted">{word.translation}</p>
          ) : (
            <button type="button" onClick={() => setRevealed(true)} className="text-[15px] font-semibold text-brand-500 underline-offset-4 hover:underline">
              Show meaning
            </button>
          )}
        </div>
        <div className="mt-8">
          <MicButton size="md" listening={mic.listening} onToggle={mic.toggle} label={said ? 'Nice — say it again?' : 'Say it out loud'} />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2.5">
        <button type="button" onClick={() => next(false)} className={cn('press h-14 rounded-full text-[16px] font-semibold text-ink', D2.soft, D2.softHover)}>
          Again
        </button>
        <button type="button" onClick={() => next(true)} className="press h-14 rounded-full bg-ink text-[16px] font-bold text-white">
          Got it
        </button>
      </div>
      {said && <p className="mt-3 text-center text-[12px] text-muted">Preview — pronunciation feedback is coming soon.</p>}
    </div>
  )
}
