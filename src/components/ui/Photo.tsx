import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { unsplash } from '@/lib/img'
import { cn } from '@/lib/cn'

interface Props {
  id: string
  alt: string
  width?: number
  className?: string
  imgClassName?: string
  priority?: boolean
}

/** Photograph with a soft loading placeholder and a graceful offline fallback. */
export function Photo({ id, alt, width = 800, className, imgClassName, priority }: Props) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
  return (
    <div className={cn(!className?.includes('absolute') && 'relative', 'overflow-hidden bg-[#efebe6]', className)}>
      {state === 'loading' && <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#f1ede8] to-[#e9e4f3]" />}
      {state === 'error' ? (
        <div className="absolute inset-0 grid place-items-center text-muted">
          <ImageOff className="size-5" aria-hidden />
          <span className="sr-only">{alt}</span>
        </div>
      ) : (
        <img
          src={unsplash(id, width)}
          srcSet={`${unsplash(id, width)} 1x, ${unsplash(id, width * 2)} 2x`}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setState('ready')}
          onError={() => setState('error')}
          className={cn('size-full object-cover transition-opacity duration-500', state === 'ready' ? 'opacity-100' : 'opacity-0', imgClassName)}
        />
      )}
    </div>
  )
}
