import { useEffect, useRef, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { LANGUAGES, LANGUAGE_ORDER, type LanguageCode } from '@/data/languages'
import { cn } from '@/lib/cn'
import { Flag } from './Flag'

interface Props {
  value: LanguageCode
  onChange: (code: LanguageCode) => void
  /** Languages the learner hasn't started get a subtle "New" hint. */
  enrolled?: (code: LanguageCode) => boolean
  className?: string
}

/** Horizontal pill selector used wherever the app needs a language choice. */
export function LanguageSelector({ value, onChange, enrolled, className }: Props) {
  const strip = useRef<HTMLDivElement>(null)
  const [canScroll, setCanScroll] = useState(false)

  useEffect(() => {
    const el = strip.current
    if (!el) return
    const update = () => setCanScroll(el.scrollWidth - el.clientWidth - el.scrollLeft > 4)
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className={cn('relative', className)}>
      <div ref={strip} role="radiogroup" aria-label="Language" className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 py-1 sm:mx-0 sm:px-0">
        {LANGUAGE_ORDER.map((code) => {
          const selected = code === value
          const isNew = enrolled && !enrolled(code)
          return (
            <button
              key={code}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(code)}
              className={cn(
                'press flex h-12 shrink-0 items-center gap-2.5 rounded-full pr-5 pl-2.5 text-[15px] font-medium transition-colors',
                selected ? 'bg-brand-100 text-brand-600' : 'bg-white text-ink shadow-soft hover:bg-brand-50',
              )}
            >
              <Flag code={code} className="size-7" />
              {LANGUAGES[code].name}
              {isNew && !selected && <span className="rounded-full bg-peach-100 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-peach-600 uppercase">New</span>}
            </button>
          )
        })}
      </div>
      {canScroll && (
        <button
          type="button"
          aria-label="More languages"
          onClick={() => strip.current?.scrollBy({ left: 200, behavior: 'smooth' })}
          className="press absolute top-1/2 -right-2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-soft backdrop-blur sm:right-0"
        >
          <ChevronRight className="size-5" />
        </button>
      )}
    </div>
  )
}
