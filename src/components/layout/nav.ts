import { BookOpen, Home, Mic, type LucideIcon } from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
}

/** Bottom (floating) navigation — Speak sits in the middle, Lingo's core action. */
export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/speak', label: 'Speak', icon: Mic },
  { to: '/learn', label: 'Learn', icon: BookOpen },
]

