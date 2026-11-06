import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, CircleHelp, LogOut, Settings, UserRound, X, type LucideIcon } from 'lucide-react'
import { LANGUAGES } from '@/data/languages'
import { currentLevel } from '@/lib/progress'
import { useLearner } from '@/state/learner'
import { cn } from '@/lib/cn'
import { signOut } from '@/lib/account'
import { Avatar } from '@/components/ui/Avatar'

const ITEMS: { to: string; label: string; icon: LucideIcon }[] = [
  { to: '/profile', label: 'Profile', icon: UserRound },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/help', label: 'Help & support', icon: CircleHelp },
]

interface Props {
  open: boolean
  onClose: () => void
}

/** Account drawer that slides in from the right: who you are, account links, and sign out. */
export function MenuDrawer({ open, onClose }: Props) {
  const { state } = useLearner()
  const [mounted, setMounted] = useState(open)
  const [visible, setVisible] = useState(false)
  const navigate = useNavigate()
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      setMounted(true)
      const t = setTimeout(() => setVisible(true), 20)
      return () => clearTimeout(t)
    }
    setVisible(false)
    const t = setTimeout(() => setMounted(false), 320)
    return () => clearTimeout(t)
  }, [open])

  useEffect(() => {
    if (!open) return
    const prev = document.activeElement as HTMLElement | null
    panel.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus()
    }
  }, [open, onClose])

  if (!mounted) return null

  const lang = state.activeLanguage
  const subtitle = lang ? `Learning ${LANGUAGES[lang].name} · ${currentLevel(lang, state.languages[lang]?.completedLessons ?? [])}` : 'Not learning a language yet'

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div onClick={onClose} className={cn('absolute inset-0 bg-ink/25 backdrop-blur-[2px] transition-opacity duration-300', visible ? 'opacity-100' : 'opacity-0')} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        tabIndex={-1}
        className={cn(
          'absolute inset-y-0 right-0 flex w-[min(86vw,360px)] flex-col bg-white px-6 pt-[max(env(safe-area-inset-top),20px)] pb-[max(env(safe-area-inset-bottom),24px)] shadow-lift outline-none',
          'transition-transform duration-300 ease-[var(--ease-out-soft)]',
          visible ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex justify-end">
          <button type="button" onClick={onClose} aria-label="Close menu" className="press grid size-11 place-items-center rounded-full bg-[#F5F4F1] text-ink hover:bg-[#EEECE8]">
            <X className="size-5" />
          </button>
        </div>

        {/* Who you are */}
        <Link to="/profile" onClick={onClose} className="press mt-4 flex items-center gap-4 rounded-[22px] bg-[#FBF7F4] p-4">
          <Avatar name={state.name || 'You'} photoId={state.avatar} className="size-14 ring-0" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[17px] font-bold">{state.name || 'Guest'}</span>
            <span className="block truncate text-[13px] text-muted">{subtitle}</span>
          </span>
          <ChevronRight className="size-4 shrink-0 text-muted" />
        </Link>

        {/* Account links */}
        <nav aria-label="Account" className="mt-6">
          <ul>
            {ITEMS.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <DrawerLink to={to} onClick={onClose} icon={<Icon className="size-5" strokeWidth={1.8} />}>
                  {label}
                </DrawerLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sign out — pinned to the bottom */}
        <div className="mt-auto border-t border-[#EEECE8] pt-4">
          <button
            type="button"
            onClick={() => {
              signOut()
              onClose()
              navigate('/welcome', { replace: true })
            }}
            className="press flex w-full items-center gap-4 rounded-2xl px-2 py-3.5 text-left text-[16px] font-semibold text-[#C4282D] transition-colors hover:bg-[#FFF3F1]"
          >
            <LogOut className="size-5" strokeWidth={1.8} />
            Sign out
          </button>
          <p className="mt-4 px-2 text-[12px] text-muted">Lingo · v0.1</p>
        </div>
      </div>
    </div>,
    document.body,
  )
}

function DrawerLink({ to, onClick, icon, children }: { to: string; onClick: () => void; icon: ReactNode; children: ReactNode }) {
  return (
    <Link to={to} onClick={onClick} className="group flex items-center gap-4 rounded-2xl px-2 py-3.5 text-[16px] font-semibold transition-colors hover:bg-[#F5F4F1]">
      <span className="text-ink-soft">{icon}</span>
      <span className="flex-1">{children}</span>
      <ChevronRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
    </Link>
  )
}
