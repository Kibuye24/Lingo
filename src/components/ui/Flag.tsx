import type { LanguageCode } from '@/data/languages'
import { cn } from '@/lib/cn'

/**
 * Round flag glyphs drawn as SVG — emoji flags don't render on Windows, and these stay crisp
 * at any size. Simplified (no coats of arms) on purpose.
 */
const STRIPES: Record<LanguageCode, { dir: 'v' | 'h'; colors: string[]; weights?: number[] }> = {
  fr: { dir: 'v', colors: ['#2B4ACB', '#FFFFFF', '#E63B3F'] },
  it: { dir: 'v', colors: ['#1E9E57', '#FFFFFF', '#E0393E'] },
  de: { dir: 'h', colors: ['#1F1F1F', '#E0393E', '#F6C531'] },
  es: { dir: 'h', colors: ['#D93A35', '#F6C531', '#D93A35'], weights: [1, 2, 1] },
  nl: { dir: 'h', colors: ['#AE1C28', '#FFFFFF', '#21468B'] },
  // Kenya, simplified (no shield)
  sw: { dir: 'h', colors: ['#1F1F1F', '#FFFFFF', '#BB2A2F', '#FFFFFF', '#1E7A3E'], weights: [3, 0.7, 3, 0.7, 3] },
}

export function Flag({ code, className }: { code: LanguageCode; className?: string }) {
  const { dir, colors, weights = colors.map(() => 1) } = STRIPES[code]
  const total = weights.reduce((a, b) => a + b, 0)
  let offset = 0
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn('size-6 shrink-0 rounded-full ring-1 ring-black/5', className)}>
      <defs>
        <clipPath id={`flag-${code}`}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#flag-${code})`}>
        {colors.map((c, i) => {
          const size = (weights[i] / total) * 24
          const rect = dir === 'v' ? <rect key={i} x={offset} y={0} width={size + 0.2} height={24} fill={c} /> : <rect key={i} x={0} y={offset} width={24} height={size + 0.2} fill={c} />
          offset += size
          return rect
        })}
      </g>
    </svg>
  )
}
