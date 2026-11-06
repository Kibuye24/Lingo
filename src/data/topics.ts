import { Briefcase, Heart, Plane, ShoppingBag, Sparkles, UsersRound, UtensilsCrossed, type LucideIcon } from 'lucide-react'
import { photos } from '@/lib/img'

/** Every course follows the same topic order, so units line up across languages. */
export type TopicId = 'basics' | 'travel' | 'food' | 'people' | 'shopping' | 'daily' | 'work'

export interface Topic {
  id: TopicId
  /** Unit title */
  title: string
  /** Shorter label for "Learn by topic" */
  label: string
  blurb: string
  /** "What you'll learn" line on the level overview */
  outcome: string
  photo: string
  icon: LucideIcon
  tone: 'lilac' | 'peach' | 'rose'
}

export const TOPICS: Topic[] = [
  { id: 'basics', title: 'Basics', label: 'Basics', blurb: 'Greetings, introductions and common phrases.', outcome: 'Greet people and introduce yourself', photo: photos.terrace, icon: Sparkles, tone: 'lilac' },
  { id: 'travel', title: 'Everyday travel', label: 'Travel', blurb: 'At the station, hotels and getting around.', outcome: 'Buy tickets, ask for directions and check in', photo: photos.metro, icon: Plane, tone: 'lilac' },
  { id: 'food', title: 'Food & drinks', label: 'Food & drinks', blurb: 'Order meals, ask questions and explore local food.', outcome: 'Order at a café, bakery or restaurant', photo: photos.croissants, icon: UtensilsCrossed, tone: 'peach' },
  { id: 'people', title: 'People & culture', label: 'People & culture', blurb: 'Small talk, family and making plans.', outcome: 'Make small talk and plans with new people', photo: photos.friends, icon: UsersRound, tone: 'peach' },
  { id: 'shopping', title: 'Shopping', label: 'Shopping', blurb: 'Markets, clothes and paying for things.', outcome: 'Shop at markets and pay for things', photo: photos.market, icon: ShoppingBag, tone: 'lilac' },
  { id: 'daily', title: 'Daily life', label: 'Daily life', blurb: 'Time, routines and the weather.', outcome: 'Talk about your day, the time and the weather', photo: photos.autumnStreet, icon: Heart, tone: 'rose' },
  { id: 'work', title: 'Work & study', label: 'Work & study', blurb: 'Meetings, classes and talking about your job.', outcome: 'Talk about your job and your studies', photo: photos.workCafe, icon: Briefcase, tone: 'peach' },
]

export const TOPIC_BY_ID = Object.fromEntries(TOPICS.map((t) => [t.id, t])) as Record<TopicId, Topic>

export const TONE_CLASSES: Record<Topic['tone'], { surface: string; chip: string; icon: string }> = {
  lilac: { surface: 'bg-brand-50', chip: 'bg-brand-100', icon: 'text-brand-500' },
  peach: { surface: 'bg-peach-50', chip: 'bg-peach-100', icon: 'text-peach-500' },
  rose: { surface: 'bg-[#fff4f4]', chip: 'bg-[#ffe4e4]', icon: 'text-[#e5484d]' },
}
