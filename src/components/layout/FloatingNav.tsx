import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from './nav'
import { cn } from '@/lib/cn'

/**
 * A slim floating pill. The current tab is a dark capsule with its label; the others are
 * quiet icons. Mobile: centred above the safe area. Desktop (lg+): the same pill, vertical,
 * on the left edge (icons only).
 */
export function FloatingNav() {
  return (
    <nav
      aria-label="Primary"
      className={cn(
        'fixed z-40 rounded-full bg-white/80 p-1.5 shadow-[0_10px_40px_-12px_rgb(23_25_35/0.25)] ring-1 ring-black/[0.05] backdrop-blur-2xl backdrop-saturate-150',
        'bottom-[calc(env(safe-area-inset-bottom)+16px)] left-1/2 -translate-x-1/2',
        'lg:top-1/2 lg:bottom-auto lg:left-6 lg:-translate-x-0 lg:-translate-y-1/2',
      )}
    >
      <ul className="flex items-center gap-1 lg:flex-col">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              aria-label={label}
              className={({ isActive }) =>
                cn(
                  'press flex h-12 items-center justify-center rounded-full transition-all duration-300 ease-[var(--ease-out-soft)]',
                  isActive ? 'bg-ink px-5 text-white lg:w-12 lg:px-0' : 'w-12 text-ink/45 hover:bg-black/[0.04] hover:text-ink',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon aria-hidden strokeWidth={isActive ? 2 : 1.75} className="size-[21px] shrink-0" />
                  {/* Label slides open on the active tab (mobile only) */}
                  <span
                    className={cn(
                      'overflow-hidden text-[14px] font-semibold whitespace-nowrap transition-all duration-300 ease-[var(--ease-out-soft)] lg:hidden',
                      isActive ? 'ml-2 max-w-[80px] opacity-100' : 'max-w-0 opacity-0',
                    )}
                  >
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
