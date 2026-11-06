import { ChevronRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Photo } from '@/components/ui/Photo'
import { ProgressBar } from '@/components/ui/ProgressBar'
import type { Language } from '@/data/languages'
import { cn } from '@/lib/cn'

interface Props {
  language: Language
  eyebrow?: string
  unitNumber: number
  unitTitle: string
  unitProgress: number
  /** CEFR level shown before the module, e.g. "A1" */
  levelLabel?: string
  /** Card destination (usually the unit page). */
  href: string
  /** Play button destination (the next lesson). */
  playHref: string
  /** Let the language's landmark cut-out rise above the card (Home hero). */
  breakout?: boolean
}

/** How far the landmark rises above the card, as a share of the card's height. */
const OVERHANG = 0.26
const cutoutHeight = `${(1 + OVERHANG) * 100}%`
/** Clip the outer copy so it only paints the part above the card. */
const aboveCardOnly = `inset(0 0 ${(1 / (1 + OVERHANG)) * 100}% 0)`

/**
 * "Continue learning" hero — photography with a soft mauve wash for legibility.
 * With `breakout`, the cut-out is drawn twice in the same box: once inside the rounded card
 * (clipped by it) and once outside, clipped to the area above the card, so the two halves
 * line up exactly at any card size.
 */
export function ContinueCard({ language, eyebrow = 'Continue learning', unitNumber, unitTitle, unitProgress, levelLabel, href, playHref, breakout }: Props) {
  const cutout = breakout ? language.heroCutout : undefined
  const cutoutCls = 'pointer-events-none absolute right-[3%] bottom-0 w-auto max-w-none select-none'

  return (
    <section aria-label={`${eyebrow} ${language.name}`} className={cn('group relative', cutout && 'mt-[clamp(48px,14vw,150px)] sm:mt-[clamp(60px,10vw,150px)]')}>
      <Link
        to={href}
        className="press relative block aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] shadow-soft sm:aspect-[21/9] lg:aspect-[24/9]"
      >
        <Photo
          key={language.code}
          id={language.hero}
          alt={`${language.name} cityscape`}
          width={1200}
          priority
          className="absolute inset-0"
          imgClassName="object-[50%_42%] transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(130% 150% at 0% 100%, rgb(92 78 106 / 0.86) 0%, rgb(108 92 120 / 0.6) 40%, rgb(120 104 130 / 0) 66%)',
          }}
        />
        {cutout && <img src={cutout.src} alt={cutout.alt} className={cutoutCls} style={{ height: cutoutHeight }} />}
        <div className="absolute inset-y-0 left-0 flex w-[64%] max-w-[420px] flex-col justify-end p-5 pb-6 text-white sm:p-8 sm:pb-9">
          <p className="text-[13px] font-medium text-white/85 sm:text-[15px]">{eyebrow}</p>
          <h2 className="mt-1.5 flex items-center gap-2 text-[28px] leading-none font-bold sm:text-[38px]">
            {language.name}
            <ChevronRight className="size-6 transition-transform group-hover:translate-x-1 sm:size-7" strokeWidth={2.2} />
          </h2>
          <p className="mt-3 text-[13px] text-white/90 sm:text-[15px]">
            {levelLabel && `${levelLabel} · `}Module {unitNumber} · {unitTitle}
          </p>
          <ProgressBar value={unitProgress} tone="onImage" label={`Module ${unitNumber} progress`} className="mt-3.5 w-full max-w-[300px]" />
        </div>
      </Link>

      {cutout && (
        <img
          src={cutout.src}
          alt=""
          aria-hidden
          className={cn(cutoutCls, 'drop-shadow-[0_-2px_10px_rgb(23_25_35/0.08)]')}
          style={{ height: cutoutHeight, clipPath: aboveCardOnly }}
        />
      )}

      <Link
        to={playHref}
        aria-label={`Start the next ${language.name} lesson`}
        className="press absolute right-4 bottom-4 grid size-14 place-items-center rounded-full bg-white text-ink shadow-lift transition-transform hover:scale-105 sm:right-6 sm:bottom-6 sm:size-16"
      >
        <Play className="ml-0.5 size-5 fill-ink sm:size-6" />
      </Link>
    </section>
  )
}
