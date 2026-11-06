import { useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Search } from 'lucide-react'
import type { LanguageCode } from '@/data/languages'
import { LessonSearchSheet } from '@/components/learning/LessonSearchSheet'
import { MenuButton } from './TopBar'
import { useWhiteSurface } from '@/lib/useWhiteSurface'

/** Shared surfaces — so every study page reads as one family. */
export const D2 = {
  soft: 'bg-[#F5F4F1]',
  softHover: 'hover:bg-[#EEECE8]',
  cream: 'bg-[#FBF7F4]',
  circle: 'press grid size-11 place-items-center rounded-full bg-[#F5F4F1] text-ink transition-colors hover:bg-[#EEECE8]',
}

/** White page with a single centred column and the shared header. */
export function StudyShell({ label, back = '/', children }: { label: string; back?: string; children: ReactNode }) {
  useWhiteSurface()
  const navigate = useNavigate()
  const goBack = () => (window.history.length > 1 ? navigate(-1) : navigate(back))
  return (
    <>
      <div className="mx-auto max-w-[720px] px-6 sm:px-8">
        <header className="flex items-center justify-between pt-[max(env(safe-area-inset-top),20px)] sm:pt-8">
          <button type="button" onClick={goBack} aria-label="Back" className={D2.circle}>
            <ArrowLeft className="size-5" />
          </button>
          <span className="text-[14px] font-semibold text-muted">{label}</span>
          <MenuButton className={D2.circle} />
        </header>
        {children}
      </div>
    </>
  )
}

/** Title block: quiet context line, big title, one-line description. */
export function StudyTitle({ context, title, blurb, titleLang, aside }: { context: string; title: string; blurb?: string; titleLang?: string; aside?: ReactNode }) {
  return (
    <div className="mt-10 flex items-end justify-between gap-4">
      <div className="min-w-0">
        <p className="text-[14px] text-muted">{context}</p>
        <h1 lang={titleLang} className="mt-1.5 text-[38px] leading-[1.05] font-extrabold tracking-[-0.04em] sm:text-[46px]">
          {title}
        </h1>
        {blurb && <p className="mt-3 text-[16px] leading-relaxed text-muted">{blurb}</p>}
      </div>
      {aside}
    </div>
  )
}

/** Calm section heading, matching Home. */
export function StudyHeading({ id, children, aside }: { id?: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-3">
      <h2 id={id} className="text-[20px] font-bold tracking-[-0.02em]">
        {children}
      </h2>
      {aside}
    </div>
  )
}

/** Top-level header: logo on the left, soft search + menu buttons on the right. */
export function D2TopBar({ lang }: { lang: LanguageCode }) {
  const [searchOpen, setSearchOpen] = useState(false)
  return (
    <header className="flex items-center justify-between pt-[max(env(safe-area-inset-top),20px)] sm:pt-8">
      <Link to="/" aria-label="Lingo home" className="press -ml-1">
        <img src="/images/lingo-logo.webp" alt="Lingo" width={80} height={35} className="h-8 w-auto" />
      </Link>
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search lessons and phrases" className={D2.circle}>
          <Search className="size-5" strokeWidth={2} />
        </button>
        <MenuButton className={D2.circle} />
      </div>
      <LessonSearchSheet open={searchOpen} onClose={() => setSearchOpen(false)} lang={lang} />
    </header>
  )
}
