import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import type { LanguageCode } from '@/data/languages'
import { LessonSearchSheet } from '@/components/learning/LessonSearchSheet'
import { MenuButton } from '@/components/brand/TopBar'

/** Time-of-day greeting in the language being learnt. */
export function greeting(lang: LanguageCode, h = new Date().getHours()) {
  const day = h >= 5 && h < 12 ? 0 : h < 18 ? 1 : 2
  const g: Record<LanguageCode, [string, string, string]> = {
    fr: ['Bonjour', 'Bonjour', 'Bonsoir'],
    es: ['Buenos días', 'Buenas tardes', 'Buenas noches'],
    de: ['Guten Morgen', 'Guten Tag', 'Guten Abend'],
    it: ['Buongiorno', 'Buon pomeriggio', 'Buonasera'],
    nl: ['Goedemorgen', 'Goedemiddag', 'Goedenavond'],
    sw: ['Habari za asubuhi', 'Habari za mchana', 'Habari za jioni'],
  }
  return g[lang][day]
}

/** Section heading — calm, single weight, optional quiet link on the right. */
export function Heading({ id, children, link }: { id: string; children: ReactNode; link?: { to: string; label: string } }) {
  return (
    <div className="mb-5 flex items-baseline justify-between">
      <h2 id={id} className="text-[20px] font-bold tracking-[-0.02em]">
        {children}
      </h2>
      {link && (
        <Link to={link.to} className="text-[14px] font-medium text-muted transition-colors hover:text-ink">
          {link.label}
        </Link>
      )}
    </div>
  )
}

const CIRCLE = 'press grid size-11 place-items-center rounded-full bg-[#F5F4F1] text-ink transition-colors hover:bg-[#EEECE8]'

/** Home header: logo · search + menu. */
export function HomeHeader({ lang }: { lang: LanguageCode }) {
  const [searchOpen, setSearchOpen] = useState(false)
  return (
    <>
      <header className="flex items-center justify-between pt-[max(env(safe-area-inset-top),20px)] sm:pt-8">
        <Link to="/" aria-label="Lingo home" className="press -ml-1">
          <img src="/images/lingo-logo.webp" alt="Lingo" width={80} height={35} className="h-8 w-auto" />
        </Link>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search lessons and phrases" className={CIRCLE}>
            <Search className="size-5" strokeWidth={2} />
          </button>
          <MenuButton className={CIRCLE} />
        </div>
      </header>
      <LessonSearchSheet open={searchOpen} onClose={() => setSearchOpen(false)} lang={lang} />
    </>
  )
}
