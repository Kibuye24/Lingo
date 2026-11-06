import { cn } from '@/lib/cn'

interface Props {
  value: number // 0–1
  label: string
  tone?: 'light' | 'onImage'
  className?: string
}

export function ProgressBar({ value, label, tone = 'light', className }: Props) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cn('h-[5px] overflow-hidden rounded-full', tone === 'light' ? 'bg-track' : 'bg-white/30', className)}
    >
      <div
        className="h-full origin-left animate-fill rounded-full bg-brand-400"
        style={{ width: `${Math.max(pct, pct > 0 ? 6 : 0)}%` }}
      />
    </div>
  )
}
