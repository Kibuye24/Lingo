import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Flame, Languages, Lock, Medal, Pencil, Plus, Sparkles, Trophy, type LucideIcon } from 'lucide-react'
import { allLessons, COURSES } from '@/data/course'
import { LANGUAGES, LANGUAGE_ORDER, type LanguageCode } from '@/data/languages'
import { currentLevel } from '@/lib/progress'
import { useSettings } from '@/lib/settings'
import { localDay, useLearner } from '@/state/learner'
import { cn } from '@/lib/cn'
import { Avatar } from '@/components/ui/Avatar'
import { Flag } from '@/components/ui/Flag'
import { BottomSheet } from '@/components/ui/BottomSheet'
import { JourneySheet } from '@/components/learning/JourneySheet'
import { D2, StudyHeading, StudyShell } from '@/components/brand/StudyShell'

/** Consecutive days with activity, ending today (or yesterday, so a streak survives until tonight). */
function streakOf(days: string[]) {
  const set = new Set(days)
  const d = new Date()
  if (!set.has(localDay(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (set.has(localDay(d))) {
    n += 1
    d.setDate(d.getDate() - 1)
  }
  return n
}

function formatMinutes(m: number) {
  if (m < 60) return { value: String(m), unit: 'min' }
  const h = Math.floor(m / 60)
  const rest = m % 60
  return { value: rest ? `${h}h ${rest}` : `${h}`, unit: rest ? 'm' : 'h' }
}

export function ProfilePage() {
  const { state, enrolled, enroll, setActiveLanguage, updateProfile } = useLearner()
  const { settings } = useSettings()
  const [editOpen, setEditOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [draftName, setDraftName] = useState(state.name)

  const stats = useMemo(() => {
    const lessonIds = enrolled.flatMap((l) => l.completedLessons.filter((id) => !id.startsWith('checkpoint-')))
    const words = enrolled.reduce(
      (n, l) => n + allLessons(l.code).filter((x) => l.completedLessons.includes(x.id)).reduce((k, x) => k + x.phrases.length, 0),
      0,
    )
    const modulesDone = enrolled.reduce(
      (n, l) => n + COURSES[l.code].filter((m) => m.lessons.length && m.lessons.every((x) => l.completedLessons.includes(x.id))).length,
      0,
    )
    const minutes = enrolled.reduce((n, l) => n + l.minutes, 0)
    const since = enrolled.map((l) => l.startedAt).sort()[0]
    return { lessons: lessonIds.length, words, modulesDone, minutes, streak: streakOf(state.activeDays), since }
  }, [enrolled, state.activeDays])

  // Last 7 days, oldest first.
  const week = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (6 - i))
      const key = localDay(d)
      return { key, label: d.toLocaleDateString('en-GB', { weekday: 'narrow' }), minutes: state.minutesByDay?.[key] ?? 0, today: i === 6 }
    })
  }, [state.minutesByDay])
  const goal = settings.dailyGoal
  const scale = Math.max(goal, ...week.map((d) => d.minutes))
  const todayMinutes = week[6].minutes

  const milestones: { icon: LucideIcon; title: string; done: boolean }[] = [
    { icon: BookOpen, title: 'First lesson', done: stats.lessons >= 1 },
    { icon: Medal, title: 'First module', done: stats.modulesDone >= 1 },
    { icon: Flame, title: '3-day streak', done: stats.streak >= 3 },
    { icon: Sparkles, title: '50 words', done: stats.words >= 50 },
    { icon: Languages, title: 'Two languages', done: enrolled.filter((l) => l.completedLessons.length).length >= 2 },
  ]
  const earned = milestones.filter((m) => m.done).length
  const time = formatMinutes(stats.minutes)
  const since = stats.since ? new Date(stats.since).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : null
  const ordered = LANGUAGE_ORDER.filter((c) => state.languages[c])

  const saveName = () => {
    updateProfile({ name: draftName })
    setEditOpen(false)
  }

  const addLanguage = (code: LanguageCode) => {
    enroll([code])
    setActiveLanguage(code)
    setAddOpen(false)
  }

  return (
    <StudyShell label="Profile">
      {/* Who you are */}
      <section className="mt-10 flex flex-col items-center text-center">
        <Avatar name={state.name || 'You'} photoId={state.avatar} className="size-24 text-[34px] ring-0" />
        <h1 className="mt-4 text-[30px] leading-tight font-extrabold tracking-[-0.035em]">{state.name || 'Your name'}</h1>
        <p className="mt-1 text-[14px] text-muted">{since ? `Learning since ${since}` : 'Just getting started'}</p>
        <button
          type="button"
          onClick={() => {
            setDraftName(state.name)
            setEditOpen(true)
          }}
          className={cn('press mt-5 inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold', D2.soft, D2.softHover)}
        >
          <Pencil className="size-4" /> Edit profile
        </button>
      </section>

      {/* Stats — big numbers, no boxes */}
      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
        {[
          { k: 'Day streak', v: String(stats.streak), u: stats.streak === 1 ? 'day' : 'days', icon: Flame, tint: 'text-peach-600' },
          { k: 'Lessons done', v: String(stats.lessons), u: '', icon: BookOpen, tint: 'text-brand-500' },
          { k: 'Time learning', v: time.value, u: time.unit, icon: Trophy, tint: 'text-[#946984]' },
          { k: 'Words learned', v: String(stats.words), u: '', icon: Sparkles, tint: 'text-[#706683]' },
        ].map(({ k, v, u, icon: Icon, tint }) => (
          <div key={k}>
            <Icon className={cn('size-5', tint)} strokeWidth={2} />
            <dd className="mt-2 font-display text-[34px] leading-none font-extrabold tracking-[-0.04em]">
              {v}
              {u && <span className="ml-1 text-[15px] font-semibold text-muted">{u}</span>}
            </dd>
            <dt className="mt-1 text-[13px] text-muted">{k}</dt>
          </div>
        ))}
      </dl>

      {/* This week vs daily goal */}
      <section aria-labelledby="week-h" className="mt-14">
        <StudyHeading
          id="week-h"
          aside={
            <Link to="/settings" className="text-[14px] font-medium text-muted hover:text-ink">
              Goal: {goal} min/day
            </Link>
          }
        >
          This week
        </StudyHeading>
        <div className={cn('rounded-[22px] px-5 pt-5 pb-4', D2.cream)}>
          <p className="text-[14px] text-muted">
            Today: <span className="font-semibold text-ink">{todayMinutes} of {goal} min</span>
            {todayMinutes >= goal && <span className="text-brand-500"> · goal reached</span>}
          </p>
          <div className="relative mt-5 flex h-28 items-end gap-2.5">
            {/* goal line */}
            <span aria-hidden className="absolute inset-x-0 border-t border-dashed border-brand-200" style={{ bottom: `${(goal / scale) * 100}%` }} />
            {week.map((d) => (
              <div key={d.key} className="flex h-full flex-1 flex-col items-center justify-end" title={`${d.minutes} min`}>
                <span
                  className={cn('w-full max-w-[28px] rounded-full transition-[height] duration-700', d.minutes >= goal ? 'bg-brand-500' : d.minutes ? 'bg-brand-300' : 'bg-[#EAE6E0]')}
                  style={{ height: `${Math.max((d.minutes / scale) * 100, 6)}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-2.5">
            {week.map((d) => (
              <span key={d.key} className={cn('flex-1 text-center text-[12px]', d.today ? 'font-bold text-ink' : 'text-muted')}>
                {d.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Languages */}
      <section aria-labelledby="langs-h" className="mt-14">
        <StudyHeading id="langs-h">My languages</StudyHeading>
        <ul className="space-y-2.5">
          {ordered.map((code) => {
            const p = state.languages[code]!
            const total = allLessons(code).length
            const done = p.completedLessons.filter((id) => !id.startsWith('checkpoint-')).length
            const ratio = total ? done / total : 0
            const active = state.activeLanguage === code
            return (
              <li key={code}>
                <Link to={`/learn?lang=${code}`} className={cn('press group flex items-center gap-4 rounded-[20px] px-4 py-4 transition-colors', active ? 'bg-brand-50 ring-1 ring-brand-100' : `${D2.cream} hover:bg-[#F5F2EE]`)}>
                  <Flag code={code} className="size-10" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-[16px] font-bold">{LANGUAGES[code].name}</span>
                      <span className="text-[12px] text-muted">
                        {currentLevel(code, p.completedLessons)} · {Math.round(ratio * 100)}%
                      </span>
                    </span>
                    <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-[#EAE6E0]">
                      <span className="block h-full rounded-full bg-brand-500" style={{ width: `${Math.max(ratio * 100, done ? 4 : 0)}%` }} />
                    </span>
                    <span className="mt-1.5 block text-[12px] text-muted">
                      {done} of {total} lessons{active ? ' · learning now' : ''}
                    </span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-muted/70 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            )
          })}
          <li>
            <button
              type="button"
              onClick={() => setAddOpen(true)}
              className="press flex w-full items-center gap-4 rounded-[20px] border border-dashed border-[#E2DED8] px-4 py-4 text-left transition-colors hover:bg-[#FBF7F4]"
            >
              <span className="grid size-10 place-items-center rounded-full bg-brand-100 text-brand-600">
                <Plus className="size-5" />
              </span>
              <span className="text-[16px] font-semibold">Add a language</span>
            </button>
          </li>
        </ul>
      </section>

      {/* Milestones — earned from real activity */}
      <section aria-labelledby="ms-h" className="mt-14">
        <StudyHeading id="ms-h" aside={<span className="text-[13px] text-muted">{earned} of {milestones.length}</span>}>
          Milestones
        </StudyHeading>
        <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
          {milestones.map(({ icon: Icon, title, done }) => (
            <li key={title} className={cn('flex flex-col items-center rounded-[20px] px-2 py-4 text-center', done ? 'bg-brand-50' : D2.cream)}>
              <span className={cn('grid size-11 place-items-center rounded-full', done ? 'bg-brand-500 text-white' : 'bg-white text-muted/60')}>
                {done ? <Icon className="size-5" /> : <Lock className="size-4" />}
              </span>
              <span className={cn('mt-2.5 text-[12px] leading-tight font-semibold', !done && 'text-muted')}>{title}</span>
            </li>
          ))}
        </ul>
      </section>

      <Link to="/settings" className={cn('press mt-14 flex items-center justify-between rounded-[20px] px-5 py-4 text-[16px] font-semibold', D2.soft, D2.softHover)}>
        Settings <ArrowRight className="size-4 text-muted" />
      </Link>

      {/* Edit profile */}
      <BottomSheet open={editOpen} onClose={() => setEditOpen(false)} title="Edit profile">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            saveName()
          }}
        >
          <label className="block">
            <span className="text-[14px] font-semibold">Name</span>
            <input
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="Your first name"
              autoComplete="given-name"
              maxLength={30}
              className={cn('mt-2 h-13 w-full rounded-2xl px-4 text-[16px] outline-none focus:ring-2 focus:ring-brand-200', D2.soft)}
            />
          </label>
          <p className="mt-2 text-[13px] text-muted">Shown on Home and in your greeting.</p>
          <button type="submit" className="press mt-6 h-14 w-full rounded-full bg-ink text-[16px] font-bold text-white">
            Save
          </button>
        </form>
      </BottomSheet>

      <JourneySheet open={addOpen} onClose={() => setAddOpen(false)} lang={state.activeLanguage ?? 'fr'} onLanguage={addLanguage} />
    </StudyShell>
  )
}
