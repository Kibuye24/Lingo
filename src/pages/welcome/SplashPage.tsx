import { useLocation, useNavigate } from 'react-router-dom'
import { unsplash } from '@/lib/img'
import { cn } from '@/lib/cn'

interface Card {
  id: string
  /** A word you'd say out loud there */
  word: string
  place: string
  /** Tailwind height class — mixed heights give the columns rhythm */
  h: string
}

const LEFT: Card[] = [
  { id: 'photo-1493976040374-85c8e12f0c0e', word: 'Konnichiwa', place: 'Kyoto', h: 'h-[236px]' },
  { id: 'photo-1621996346565-e3dbc646d9a9', word: 'Buon appetito', place: 'Rome', h: 'h-[188px]' },
  { id: 'photo-1516426122078-c23e76319801', word: 'Jambo', place: 'Maasai Mara', h: 'h-[220px]' },
  { id: 'photo-1502602898657-3e91760cbb34', word: 'Bonjour', place: 'Paris', h: 'h-[252px]' },
]

const RIGHT: Card[] = [
  { id: 'photo-1534351590666-13e3e96b5017', word: 'Hallo', place: 'Amsterdam', h: 'h-[212px]' },
  { id: 'photo-1565299585323-38d6b0865b47', word: '¡Provecho!', place: 'Mexico City', h: 'h-[180px]' },
  { id: 'photo-1570077188670-e3a8d69ac5ff', word: 'Yassou', place: 'Santorini', h: 'h-[244px]' },
  { id: 'photo-1534080564583-6be75777b70a', word: '¡Hola!', place: 'Valencia', h: 'h-[196px]' },
  { id: 'photo-1713253981772-c3dcda50b748', word: 'Karibu', place: 'Zanzibar', h: 'h-[228px]' },
]

function PhotoCard({ card }: { card: Card }) {
  return (
    // Spacing is padding (not flex gap) so the doubled list is exactly 2× one set and loops without a jump
    <div className="pb-3">
      <div className={cn('relative overflow-hidden rounded-[22px] bg-white/5', card.h)}>
        <img
          src={unsplash(card.id, 480, 70)}
          alt=""
          loading="eager"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
        <div className="absolute bottom-3 left-3 rounded-full bg-black/30 px-3 py-1.5 backdrop-blur-md">
          <p className="text-[13px] leading-none font-semibold text-white">{card.word}</p>
        </div>
        <span className="sr-only">{card.place}</span>
      </div>
    </div>
  )
}

function Column({ cards, motion, delay }: { cards: Card[]; motion: 'splash-up' | 'splash-down'; delay?: string }) {
  return (
    <div className="splash-enter min-w-0 flex-1" style={{ animationDelay: delay }}>
      <div className={motion}>
        {[...cards, ...cards].map((c, i) => (
          <PhotoCard key={i} card={c} />
        ))}
      </div>
    </div>
  )
}

/** Text that fades in letter by letter. Words stay unbroken so lines wrap naturally. */
function LetterFade({ lines, start = 0, step = 0.045 }: { lines: string[]; start?: number; step?: number }) {
  let i = 0
  return (
    <>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(' ').map((word, wi) => (
            <span key={wi} className="inline-block whitespace-nowrap">
              {[...word].map((ch, ci) => (
                <span key={ci} aria-hidden className="letter-in" style={{ animationDelay: `${start + i++ * step}s` }}>
                  {ch}
                </span>
              ))}
              {wi < line.split(' ').length - 1 && <span aria-hidden>&nbsp;</span>}
            </span>
          ))}
        </span>
      ))}
    </>
  )
}

/**
 * First-launch splash: two columns of places and food from around the world drifting past
 * like someone is scrolling them with a finger, with the tagline and a single CTA.
 */
export function SplashPage() {
  const navigate = useNavigate()
  // White by default; the dark version stays available at /welcome?mode=dark
  const light = new URLSearchParams(useLocation().search).get('mode') !== 'dark'
  const bg = light ? '255 255 255' : '17 18 24'

  return (
    <div className={cn('fixed inset-0 overflow-hidden', light ? 'bg-white text-ink' : 'bg-[#111218] text-white')}>
      <div className="mx-auto flex h-full max-w-[520px] flex-col">
        {/* Photo columns */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 mx-auto flex h-[80%] max-w-[520px] gap-3 overflow-hidden px-4">
          <Column cards={LEFT} motion="splash-up" />
          <div className="-mt-28 flex min-w-0 flex-1">
            <Column cards={RIGHT} motion="splash-down" delay="0.18s" />
          </div>
        </div>
        {/* Fades sit outside the photo box and reach solid colour well before its bottom edge,
            so the edge is always hidden — no line on any phone */}
        {/* A soft edge under the status bar */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-10" style={{ background: `linear-gradient(rgb(${bg}), rgb(${bg} / 0))` }} />
        {/* Bottom fade, measured from the bottom so it turns solid just above the headline on every
            phone height — the photos stay visible as long as possible */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px]"
          style={{ background: `linear-gradient(rgb(${bg} / 0) 0px, rgb(${bg} / 0.85) 70px, rgb(${bg}) 105px)` }}
        />

        {/* Copy + CTA */}
        <div className="relative mt-auto px-6 pb-[max(env(safe-area-inset-bottom),32px)] text-center">
          <h1 aria-label="Learn languages out loud" className="text-[34px] leading-[1.1] font-semibold tracking-[-0.03em]">
            <LetterFade lines={['Learn languages', 'out loud']} start={0.75} />
          </h1>
          <div className="animate-rise mt-8 flex flex-col items-center gap-4" style={{ animationDelay: '2.1s' }}>
            <button
              type="button"
              onClick={() => navigate('/sign-up')}
              className={cn(
                'press h-11 rounded-full px-7 text-[15px] font-semibold transition-colors',
                light ? 'bg-ink text-white hover:bg-ink-soft' : 'bg-white text-ink hover:bg-white/85',
              )}
            >
              Get started
            </button>
            <button type="button" onClick={() => navigate('/sign-in')} className={cn('text-[13px] font-medium', light ? 'text-muted hover:text-ink' : 'text-white/55 hover:text-white')}>
              I already have an account
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
