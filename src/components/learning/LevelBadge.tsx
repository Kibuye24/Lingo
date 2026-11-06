import type { LevelId } from '@/data/levels'
import { cn } from '@/lib/cn'

/** Rounded-square CEFR badge (A1, B2 …). */
export function LevelBadge({ level, muted, size = 'md', className }: { level: LevelId; muted?: boolean; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  return (
    <span
      className={cn(
        'grid shrink-0 place-items-center rounded-[12px] font-display font-bold',
        size === 'sm' && 'size-9 text-[13px]',
        size === 'md' && 'size-11 text-[15px]',
        size === 'lg' && 'size-14 rounded-[16px] text-[19px]',
        // A background passed in className replaces the default tint (cn doesn't merge conflicts).
        className?.includes('bg-') ? (muted ? 'text-muted' : 'text-brand-600') : muted ? 'bg-paper text-muted' : 'bg-brand-100 text-brand-600',
        className,
      )}
    >
      {level}
    </span>
  )
}
