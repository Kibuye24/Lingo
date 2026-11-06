import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70dvh] max-w-md flex-col items-center justify-center px-6 text-center">
      <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-muted uppercase">Page not found</p>
      <h1 className="text-3xl font-extrabold">We couldn’t find that</h1>
      <p className="mt-3 text-[15px] text-muted">The lesson or page may have moved.</p>
      <Link to="/learn" className="mt-8">
        <Button variant="secondary">Go to Learn</Button>
      </Link>
    </div>
  )
}
