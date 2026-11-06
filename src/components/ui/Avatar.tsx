import { Photo } from './Photo'
import { cn } from '@/lib/cn'

export function Avatar({ name, photoId, className }: { name: string; photoId?: string; className?: string }) {
  if (photoId) return <Photo id={photoId} alt={name || 'Profile'} width={120} className={cn('rounded-full ring-4 ring-white shadow-soft', className)} />
  return (
    <div className={cn('grid place-items-center rounded-full bg-brand-100 font-display font-bold text-brand-500 ring-4 ring-white', className)}>
      {(name || '?').slice(0, 1).toUpperCase()}
    </div>
  )
}
