import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Volume2, X } from 'lucide-react'
import type { Language } from '@/data/languages'
import type { useSpeech } from '@/lib/speech'
import { Flag } from '@/components/ui/Flag'

interface Props {
  line: [text: string, translation: string] | null
  language: Language
  speech: ReturnType<typeof useSpeech>
  onClose: () => void
}

/** Full-screen, huge text — hold the phone up to a taxi driver or waiter. */
export function ShowOverlay({ line, language, speech, onClose }: Props) {
  useEffect(() => {
    if (!line) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [line, onClose])

  if (!line) return null
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label="Show to someone" className="fixed inset-0 z-[60] flex animate-rise flex-col bg-white px-6 pt-[max(env(safe-area-inset-top),24px)] pb-[max(env(safe-area-inset-bottom),24px)]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-muted">
          <Flag code={language.code} className="size-6" /> {language.name}
        </span>
        <button type="button" onClick={onClose} aria-label="Close" className="press grid size-12 place-items-center rounded-full bg-paper text-ink">
          <X className="size-6" />
        </button>
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <p lang={language.locale} className="font-display text-[44px] leading-[1.05] font-extrabold tracking-[-0.04em] text-ink sm:text-[72px]">
          {line[0]}
        </p>
        <p className="mt-5 text-[17px] text-muted">{line[1]}</p>
      </div>
      <button
        type="button"
        onClick={() => speech.play(line[0])}
        disabled={!speech.available}
        className="press flex h-16 items-center justify-center gap-2.5 rounded-full bg-ink text-[17px] font-bold text-white disabled:opacity-50"
      >
        <Volume2 className="size-5" /> {speech.available ? 'Play out loud' : `No ${language.name} voice on this device yet`}
      </button>
    </div>,
    document.body,
  )
}
