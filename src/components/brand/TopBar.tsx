import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import type { LanguageCode } from '@/data/languages'
import { LessonSearchSheet } from '@/components/learning/LessonSearchSheet'
import { MenuDrawer } from './MenuDrawer'

/** Minimal two-line menu glyph (second line shorter). */
function MenuGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[22px]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <path d="M4 9h16" />
      <path d="M4 15h10" />
    </svg>
  )
}

const circle = 'press grid size-12 place-items-center rounded-full bg-white text-ink shadow-soft ring-1 ring-black/[0.03] transition-colors hover:text-brand-500'

/** Two-line menu button that opens the account drawer from the right. */
export function MenuButton({ className = circle }: { className?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-haspopup="dialog" className={className}>
        <MenuGlyph />
      </button>
      <MenuDrawer open={open} onClose={() => setOpen(false)} />
    </>
  )
}

/** New-direction top bar: logo on the left; search and menu on the right. */
export function TopBar({ lang }: { lang: LanguageCode }) {
  const [searchOpen, setSearchOpen] = useState(false)
  return (
    <header className="flex items-center justify-between gap-3 pt-[max(env(safe-area-inset-top),20px)] sm:pt-8">
      <Link to="/" aria-label="Lingo home" className="press -ml-1 block">
        <img src="/images/lingo-logo.webp" alt="Lingo" width={92} height={40} className="h-9 w-auto sm:h-10" />
      </Link>
      <div className="flex items-center gap-2.5">
        <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search lessons and phrases" className={circle}>
          <Search className="size-[21px]" strokeWidth={2} />
        </button>
        <MenuButton />
      </div>
      <LessonSearchSheet open={searchOpen} onClose={() => setSearchOpen(false)} lang={lang} />
    </header>
  )
}

/** Two-tone headline used across the new direction: "Study *the essentials*". */
export function TwoTone({ children, muted, as: Tag = 'h2', id, className }: { children: ReactNode; muted: ReactNode; as?: 'h1' | 'h2'; id?: string; className?: string }) {
  return (
    <Tag id={id} className={className ?? 'text-[30px] leading-none font-extrabold tracking-[-0.04em]'}>
      {children} <span className="text-[#c4c1cf]">{muted}</span>
    </Tag>
  )
}
