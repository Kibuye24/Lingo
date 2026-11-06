import { Volume2 } from 'lucide-react'
import { cn } from '@/lib/cn'

interface Props {
  playing: boolean
  onPlay: () => void
  label: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = { sm: 'size-9', md: 'size-11', lg: 'size-16' }
const icons = { sm: 'size-4', md: 'size-5', lg: 'size-7' }

/** Speaker button with a soft pulse + equaliser while audio is playing. */
export function AudioButton({ playing, onPlay, label, size = 'md', className }: Props) {
  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={label}
      title={label}
      className={cn(
        'press relative grid shrink-0 place-items-center rounded-full bg-brand-100 text-brand-500 transition-colors hover:bg-brand-200',
        sizes[size],
        className,
      )}
    >
      {playing && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-brand-300/40" />}
      {playing ? (
        <span aria-hidden className="relative flex h-1/3 items-end gap-[3px]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="w-[3px] origin-bottom animate-[eq_0.9s_ease-in-out_infinite] rounded-full bg-current" style={{ animationDelay: `${i * 0.12}s`, height: '100%' }} />
          ))}
        </span>
      ) : (
        <Volume2 className={cn('relative', icons[size])} />
      )}
    </button>
  )
}
