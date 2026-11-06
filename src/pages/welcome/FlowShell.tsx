import type { ReactNode } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useWhiteSurface } from '@/lib/useWhiteSurface'
import { D2 } from '@/components/brand/StudyShell'

/** Full-screen white page for onboarding and sign in / up: back, optional progress, content, pinned footer. */
export function FlowShell({
  onBack,
  progress,
  aside,
  children,
  footer,
}: {
  /** Omit to hide the back button (the space is kept so the layout doesn't jump) */
  onBack?: () => void
  /** [current step (1-based), total] — shows a segmented bar like the lesson player */
  progress?: [number, number]
  /** Right side of the header, e.g. Skip */
  aside?: ReactNode
  children: ReactNode
  footer?: ReactNode
}) {
  useWhiteSurface()
  return (
    <div className="mx-auto flex min-h-dvh max-w-[480px] flex-col px-6">
      <header className="flex min-h-11 items-center gap-4 pt-[max(env(safe-area-inset-top),20px)]">
        {onBack ? (
          <button type="button" onClick={onBack} aria-label="Back" className={D2.circle}>
            <ArrowLeft className="size-5" />
          </button>
        ) : (
          progress && <span className="size-11 shrink-0" aria-hidden />
        )}
        {progress && (
          <div className="flex flex-1 gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={progress[1]} aria-valuenow={progress[0]} aria-label="Setup progress">
            {Array.from({ length: progress[1] }, (_, i) => (
              <span key={i} className={cn('h-1.5 flex-1 rounded-full transition-colors duration-500', i < progress[0] ? 'bg-brand-400' : 'bg-[#EEECE8]')} />
            ))}
          </div>
        )}
        {aside ?? (progress && <span className="size-11 shrink-0" aria-hidden />)}
      </header>

      <main className="flex-1 pt-8 pb-6">{children}</main>

      {/* Full-bleed so the pinned layer has no edges beside the button (it showed as faint lines on phones) */}
      {footer && (
        <div className="sticky bottom-0 -mx-6 bg-gradient-to-t from-white from-75% to-white/0 px-6 pt-5 pb-[max(env(safe-area-inset-bottom),24px)]">{footer}</div>
      )}
    </div>
  )
}

/** Big step title with an optional one-line hint. */
export function FlowTitle({ title, hint }: { title: ReactNode; hint?: ReactNode }) {
  return (
    <div>
      <h1 className="text-[28px] leading-[1.15] font-bold tracking-[-0.03em]">{title}</h1>
      {hint && <p className="mt-2 text-[15px] leading-relaxed text-muted">{hint}</p>}
    </div>
  )
}

/** Full-width ink button — the same primary as the lesson player. */
export function PrimaryButton({ children, disabled, onClick, type = 'button' }: { children: ReactNode; disabled?: boolean; onClick?: () => void; type?: 'button' | 'submit' }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className="press h-14 w-full rounded-full bg-ink text-[16px] font-bold text-white transition-opacity disabled:opacity-25"
    >
      {children}
    </button>
  )
}

/** Selectable row — soft grey, lilac ring when chosen (matches lesson answers). */
export function Choice({
  selected,
  onClick,
  lead,
  title,
  hint,
  multi,
}: {
  selected: boolean
  onClick: () => void
  lead?: ReactNode
  title: ReactNode
  hint?: ReactNode
  /** Part of a pick-several group (checkbox semantics) */
  multi?: boolean
}) {
  return (
    <button
      type="button"
      role={multi ? 'checkbox' : 'radio'}
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        'press flex min-h-[64px] w-full items-center gap-4 rounded-[20px] px-4 py-3.5 text-left transition-all',
        selected ? 'bg-brand-50 ring-2 ring-brand-400' : 'bg-[#F5F4F1] hover:bg-[#EEECE8]',
      )}
    >
      {lead}
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] font-semibold">{title}</span>
        {hint && <span className="mt-0.5 block text-[13px] text-muted">{hint}</span>}
      </span>
      <span className={cn('grid size-6 shrink-0 place-items-center transition-colors', multi ? 'rounded-[8px]' : 'rounded-full', selected ? 'bg-brand-500 text-white' : 'bg-white ring-1 ring-[#E2DFDA]')}>
        {selected && <Check className="size-3.5" strokeWidth={3} />}
      </span>
    </button>
  )
}
