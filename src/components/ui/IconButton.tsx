import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
  children: ReactNode
  tone?: 'white' | 'soft'
  size?: 'sm' | 'md' | 'lg'
}

const sizes = { sm: 'size-9', md: 'size-11', lg: 'size-14' }

/** Circular icon-only button. `label` is required for screen readers. */
export function IconButton({ label, children, tone = 'white', size = 'md', className, ...rest }: Props) {
  return (
    <button
      aria-label={label}
      title={label}
      className={cn(
        'press grid shrink-0 place-items-center rounded-full transition-colors',
        tone === 'white' ? 'bg-white text-ink shadow-soft hover:text-brand-500' : 'bg-brand-100 text-brand-500 hover:bg-brand-200',
        sizes[size],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
