import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

interface Props {
  title: string
  id?: string
  action?: { label: string; to: string; chevron?: boolean }
}

export function SectionHeader({ title, id, action }: Props) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-4">
      <h2 id={id} className="text-[19px] font-bold text-ink sm:text-xl">
        {title}
      </h2>
      {action && (
        <Link to={action.to} className="group inline-flex items-center gap-1 text-[15px] text-muted transition-colors hover:text-brand-500">
          {action.label}
          {action.chevron !== false && <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
        </Link>
      )}
    </div>
  )
}
