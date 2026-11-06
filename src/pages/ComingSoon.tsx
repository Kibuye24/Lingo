import { Link } from 'react-router-dom'
import { StudyShell } from '@/components/brand/StudyShell'

/** Temporary destination for pages not built yet — honest about it, never a dead end. */
export function ComingSoon({ title, blurb }: { title: string; blurb: string }) {
  return (
    <StudyShell label={title}>
      <div className="flex min-h-[60dvh] flex-col items-center justify-center text-center">
        <p className="text-[14px] text-muted">Coming next</p>
        <h1 className="mt-2 text-[34px] leading-tight font-extrabold tracking-[-0.035em]">{title}</h1>
        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">{blurb}</p>
        <Link to="/" className="press mt-8 inline-flex h-12 items-center rounded-full bg-[#F5F4F1] px-6 text-[15px] font-semibold text-ink hover:bg-[#EEECE8]">
          Back to Home
        </Link>
      </div>
    </StudyShell>
  )
}
