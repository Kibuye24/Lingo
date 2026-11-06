import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from './nav'
import { cn } from '@/lib/cn'

/**
 * A slim, fully rounded floating pill: icon + label for each tab. The current tab is drawn in
 * lilac (outline with a soft lilac fill); the others stay grey. Mobile: centred above the safe
 * area. Desktop (lg+): the same pill, vertical, on the left edge.
 */
export function FloatingNav() {
  return (
    <nav
      aria-label="Primary"
      className={cn(
        'fixed z-40 rounded-full bg-white/80 px-2 py-1.5 shadow-[0_10px_40px_-12px_rgb(23_25_35/0.25)] ring-1 ring-black/[0.05] backdrop-blur-2xl backdrop-saturate-150',
        'bottom-[calc(env(safe-area-inset-bottom)+16px)] left-1/2 -translate-x-1/2',
        'lg:top-1/2 lg:bottom-auto lg:left-6 lg:-translate-x-0 lg:-translate-y-1/2 lg:px-1.5 lg:py-3',
      )}
    >
      <ul className="flex items-center gap-1 lg:flex-col">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'press group flex w-[68px] flex-col items-center gap-0.5 rounded-full py-1.5 text-[11px] font-semibold transition-colors',
                  isActive ? 'text-brand-500' : 'text-ink/40 hover:text-ink',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    aria-hidden
                    strokeWidth={isActive ? 2 : 1.75}
                    className={cn('size-[21px] transition-transform duration-300', isActive ? 'fill-brand-100' : 'group-hover:-translate-y-0.5')}
                  />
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
