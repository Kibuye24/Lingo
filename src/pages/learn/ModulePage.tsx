/**
 * Module screen — where the Home "Continue learning" card leads.
 * White, one column, lots of space: where you are, what's next, and one clear way to continue.
 */
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Award, Check, Lock, Play } from 'lucide-react'
import { getUnit } from '@/data/course'
import { LANGUAGES, isLanguageCode } from '@/data/languages'
import { checkpointId } from '@/lib/progress'
import { lessonGoal } from '@/data/course/goals'
import { useWhiteSurface } from '@/lib/useWhiteSurface'
import { useLearner } from '@/state/learner'
import { cn } from '@/lib/cn'
import { Photo } from '@/components/ui/Photo'
import { MenuButton } from '@/components/brand/TopBar'
import { NotFound } from '@/pages/NotFound'

const soft = 'press grid size-11 place-items-center rounded-full bg-[#F5F4F1] text-ink transition-colors hover:bg-[#EEECE8]'

export function ModulePage() {
  const { lang, n } = useParams()
  const navigate = useNavigate()
  const { state } = useLearner()
  useWhiteSurface()
  const language = isLanguageCode(lang) ? LANGUAGES[lang] : undefined
  const module = isLanguageCode(lang) ? getUnit(lang, Number(n)) : undefined
  if (!language || !module || !module.lessons.length) return <NotFound />

  const completed = state.languages[language.code]?.completedLessons ?? []
  const isDone = (id: string) => completed.includes(id)
  const done = module.lessons.filter((l) => isDone(l.id)).length
  const total = module.lessons.length
  const next = module.lessons.find((l) => !isDone(l.id))
  const allDone = done === total
  const cp = checkpointId(language.code, module.number)
  const nextModule = getUnit(language.code, module.number + 1)
  const back = () => (window.history.length > 1 ? navigate(-1) : navigate('/'))

  return (
    <>
      <div className="mx-auto max-w-[720px] px-6 sm:px-8">
        {/* Header */}
        <header className="flex items-center justify-between pt-[max(env(safe-area-inset-top),20px)] sm:pt-8">
          <button type="button" onClick={back} aria-label="Back" className={soft}>
            <ArrowLeft className="size-5" />
          </button>
          <span className="text-[14px] font-semibold text-muted">
            Module {module.number}
          </span>
          <MenuButton className={soft} />
        </header>

        {/* Hero — minimal, like the Home card: text on the photo + a round play button */}
        <Link
          to={next ? `/lesson/${next.id}` : `/lesson/${cp}`}
          aria-label={next ? `${done ? 'Continue' : 'Start'} learning: ${next.title}` : 'Take the checkpoint'}
          className="press group relative mt-8 block overflow-hidden rounded-[28px] shadow-soft"
        >
          <Photo
            id={module.photo}
            alt=""
            width={1100}
            priority
            className="aspect-[4/3] sm:aspect-[16/9]"
            imgClassName="transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: 'radial-gradient(130% 150% at 0% 100%, rgb(23 25 35 / 0.62) 0%, rgb(23 25 35 / 0.3) 40%, rgb(23 25 35 / 0) 66%)' }}
          />
          <span className="absolute bottom-0 left-0 max-w-[70%] p-5 pb-6 text-white sm:p-7 sm:pb-8">
            <span className="block text-[13px] font-medium text-white/85">{next ? (done ? 'Continue learning' : 'Start learning') : 'All lessons done'}</span>
            <span className="mt-1 block text-[24px] leading-tight font-bold sm:text-[30px]">{next ? next.title : 'Checkpoint'}</span>
          </span>
          <span className="absolute right-4 bottom-4 grid size-14 place-items-center rounded-full bg-white text-ink shadow-lift transition-transform group-hover:scale-105 sm:right-6 sm:bottom-6 sm:size-16">
            <Play className="ml-0.5 size-5 fill-ink sm:size-6" />
          </span>
        </Link>

        <div className="mt-8">
          <p className="text-[14px] text-muted">
            {language.name} · A1 · Module {module.number}
          </p>
          <h1 className="mt-1.5 text-[38px] leading-[1.05] font-extrabold tracking-[-0.04em] sm:text-[48px]">{module.title}</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-muted">{module.blurb}</p>
        </div>

        {/* Progress — one segment per lesson */}
        <div className="mt-8">
          <div className="flex gap-1.5" role="progressbar" aria-label="Module progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
            {module.lessons.map((l) => (
              <span key={l.id} className={cn('h-1.5 flex-1 rounded-full transition-colors', isDone(l.id) ? 'bg-brand-500' : l.id === next?.id ? 'bg-brand-200' : 'bg-[#EEECE8]')} />
            ))}
          </div>
          <p className="mt-2.5 text-[13px] text-muted">
            {done} of {total} lessons{allDone ? ' · complete' : ''}
          </p>
        </div>

        {/* Lessons */}
        <section aria-labelledby="m-lessons" className="mt-16">
          <h2 id="m-lessons" className="mb-3 text-[20px] font-bold tracking-[-0.02em]">
            Lessons
          </h2>
          <ol>
            {module.lessons.map((l) => {
              const finished = isDone(l.id)
              const current = l.id === next?.id
              return (
                <li key={l.id}>
                  <Link to={`/lesson/${l.id}`} className="group flex items-center gap-4 py-4">
                    <span
                      className={cn(
                        'grid size-10 shrink-0 place-items-center rounded-full text-[14px] font-bold',
                        finished ? 'bg-brand-100 text-brand-600' : current ? 'bg-ink text-white' : 'bg-[#F5F4F1] text-muted',
                      )}
                    >
                      {finished ? <Check className="size-4" strokeWidth={3} /> : current ? <Play className="ml-0.5 size-3.5 fill-current" /> : l.index}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={cn('block truncate text-[16px] font-bold', finished && 'text-ink-soft')}>{l.title}</span>
                      <span className="block text-[13px] text-muted">
                        {l.minutes} min · {l.kind}
                        {finished && ' · Done'}
                        {current && <span className="text-brand-500"> · Up next</span>}
                      </span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-muted/60 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              )
            })}
            {/* Milestone checkpoint */}
            <li>
              {allDone ? (
                <Link to={`/lesson/${cp}`} className="group flex items-center gap-4 py-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#F8C9B1] text-ink">
                    {isDone(cp) ? <Check className="size-4" strokeWidth={3} /> : <Award className="size-[18px]" />}
                  </span>
                  <span className="flex-1">
                    <span className="block text-[16px] font-bold">Checkpoint</span>
                    <span className="block text-[13px] text-muted">{isDone(cp) ? 'Passed' : 'A short mixed review of this module'}</span>
                  </span>
                  <ArrowRight className="size-4 text-muted/60 transition-transform group-hover:translate-x-0.5" />
                </Link>
              ) : (
                <div className="flex items-center gap-4 py-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#F5F4F1] text-muted">
                    <Lock className="size-4" />
                  </span>
                  <span>
                    <span className="block text-[16px] font-bold text-ink-soft">Checkpoint</span>
                    <span className="block text-[13px] text-muted">Unlocks after the last lesson</span>
                  </span>
                </div>
              )}
            </li>
          </ol>
        </section>

        {/* What you'll learn — one clear goal per lesson */}
        <section aria-labelledby="m-learn" className="mt-16">
          <h2 id="m-learn" className="mb-5 text-[20px] font-bold tracking-[-0.02em]">
            What you’ll learn
          </h2>
          <ul className="space-y-3.5 rounded-[22px] bg-[#FBF7F4] px-5 py-5">
            {module.lessons.map((l) => (
              <li key={l.id} className="flex gap-3 text-[16px] leading-snug">
                <span className={cn('mt-0.5 grid size-5 shrink-0 place-items-center rounded-full', isDone(l.id) ? 'bg-brand-500 text-white' : 'bg-brand-100 text-brand-500')}>
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {lessonGoal(l)}
              </li>
            ))}
          </ul>
        </section>

        {/* What comes after */}
        {nextModule && (
          <section aria-label="Next module" className="mt-16">
            {nextModule.lessons.length ? (
              <Link to={`/learn/${language.code}/module/${nextModule.number}`} className="group flex items-center gap-4">
                <Photo id={nextModule.photo} alt="" width={200} className="size-16 shrink-0 rounded-[18px]" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] text-muted">Next · Module {nextModule.number}</span>
                  <span className="block text-[17px] font-bold">{nextModule.title}</span>
                </span>
                <ArrowRight className="size-5 text-muted transition-transform group-hover:translate-x-0.5" />
              </Link>
            ) : (
              <div className="flex items-center gap-4 opacity-60">
                <Photo id={nextModule.photo} alt="" width={200} className="size-16 shrink-0 rounded-[18px] grayscale" />
                <span>
                  <span className="block text-[13px] text-muted">Next · Module {nextModule.number} · coming soon</span>
                  <span className="block text-[17px] font-bold">{nextModule.title}</span>
                </span>
              </div>
            )}
          </section>
        )}
      </div>
    </>
  )
}
