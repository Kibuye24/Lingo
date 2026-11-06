import { useEffect, useState } from 'react'
import { Mic, Square } from 'lucide-react'
import { cn } from '@/lib/cn'

const BARS = [30, 55, 80, 45, 95, 60, 35, 70, 50, 85, 40, 65, 30]

interface Props {
  listening: boolean
  onToggle: () => void
  /** 'ink' for light surfaces, 'light' for use on dark cards */
  tone?: 'ink' | 'light'
  size?: 'md' | 'lg'
  label?: string
}

/**
 * The big round speak button. UI only for now: it shows a listening state but does not
 * capture audio — speech recognition plugs in wherever `onToggle` is handled.
 */
export function MicButton({ listening, onToggle, tone = 'ink', size = 'lg', label = 'Tap to speak' }: Props) {
  const dim = size === 'lg' ? 'size-[104px]' : 'size-20'
  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={listening}
        aria-label={listening ? 'Stop' : label}
        className={cn('press relative grid place-items-center rounded-full transition-colors duration-300', dim,
          // On coloured cards ('light' tone) the listening state goes ink so it never blends into the card.
          listening ? (tone === 'ink' ? 'bg-brand-500 text-white' : 'bg-ink text-white') : tone === 'ink' ? 'bg-ink text-white shadow-[0_18px_40px_-16px_rgb(23_25_35/0.7)]' : 'bg-white text-ink shadow-[0_18px_40px_-16px_rgb(23_25_35/0.45)]',
        )}
      >
        {listening && (
          <>
            <span aria-hidden className={cn('absolute inset-0 animate-ping rounded-full', tone === 'ink' ? 'bg-brand-400/35' : 'bg-white/30')} />
            <span aria-hidden className={cn('absolute -inset-3 animate-ping rounded-full [animation-delay:0.4s]', tone === 'ink' ? 'bg-brand-300/20' : 'bg-white/15')} />
          </>
        )}
        {listening ? <Square className="relative size-7 fill-current" /> : <Mic className="relative size-9" strokeWidth={1.8} />}
      </button>
      <div className="mt-4 flex h-6 items-center gap-[3px]" aria-live="polite">
        {listening ? (
          <>
            <span className="sr-only">Listening</span>
            {BARS.map((h, i) => (
              <span key={i} aria-hidden className={cn('w-[3px] animate-[eq_0.8s_ease-in-out_infinite] rounded-full', tone === 'ink' ? 'bg-brand-500' : 'bg-white')} style={{ height: `${h}%`, animationDelay: `${i * 0.07}s` }} />
            ))}
          </>
        ) : (
          <span className={cn('text-[14px] font-semibold', tone === 'ink' ? 'text-ink' : 'text-white')}>{label}</span>
        )}
      </div>
    </div>
  )
}

/**
 * Mock capture for the UI preview: toggles a listening state that ends on its own after a
 * few seconds (like a real capture on silence) and then calls `onDone`.
 */
export function useMockListening(onDone?: () => void, ms = 3200) {
  const [listening, setListening] = useState(false)
  useEffect(() => {
    if (!listening) return
    const t = setTimeout(() => {
      setListening(false)
      onDone?.()
    }, ms)
    return () => clearTimeout(t)
  }, [listening]) // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = () => {
    if (listening) onDone?.()
    setListening((l) => !l)
  }
  return { listening, toggle }
}
