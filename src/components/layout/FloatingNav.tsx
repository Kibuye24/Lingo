import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from './nav'
import { cn } from '@/lib/cn'

/** Filled house with a cut-out door, matching the reference's active Home state. */
function HomeSolid() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-[25px]" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="currentColor" stroke="currentColor" strokeWidth="2" />
      <path d="M14.5 21v-6.5a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1V21z" fill="white" />
    </svg>
  )
}

/**
 * Mobile/tablet: a floating rounded bar that sits above the safe area (never full-bleed).
 * Desktop (lg+): the same white capsule, turned vertical and pinned to the left edge.
 */
export function FloatingNav() {
  return (
    <nav
      aria-label="Primary"
      className={cn(
        'fixed z-40 bg-white/95 shadow-nav ring-1 ring-black/[0.03] backdrop-blur-xl',
        // mobile — a compact capsule that hugs its three items
        'bottom-[calc(env(safe-area-inset-bottom)+14px)] left-1/2 w-auto -translate-x-1/2 rounded-[28px] px-2 py-2',
        // desktop
        'lg:top-1/2 lg:bottom-auto lg:left-6 lg:w-auto lg:-translate-x-0 lg:-translate-y-1/2 lg:rounded-[32px] lg:px-2.5 lg:py-4',
      )}
    >
      <ul className="flex items-center gap-1 lg:flex-col lg:gap-2">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'press group flex w-[72px] flex-col items-center gap-1 rounded-2xl py-1.5 text-[12px] font-medium transition-colors',
                  'lg:w-[68px] lg:py-2.5',
                  isActive ? 'text-brand-500' : 'text-muted hover:text-ink',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && to === '/' ? (
                    <HomeSolid />
                  ) : (
                    <Icon
                      aria-hidden
                      strokeWidth={isActive ? 2.1 : 1.7}
                      className={cn(
                        'size-[25px] transition-transform duration-300',
                        isActive ? 'fill-brand-100' : 'group-hover:-translate-y-0.5',
                      )}
                    />
                  )}
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
