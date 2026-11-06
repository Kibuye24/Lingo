import { COURSES, type Phrase } from './course'
import type { LanguageCode } from './languages'
import type { TopicId } from './topics'

/** A cut-out object for each course topic, shown breaking out of the Phrase of the day card. */
/** `height` is the display height in px — tall, narrow objects stand taller so they read at a glance. */
export const TOPIC_IMAGES: Record<TopicId, { src: string; alt: string; height?: number }> = {
  basics: { src: '/images/phrase/phone.webp', alt: 'A teal rotary telephone' },
  travel: { src: '/images/phrase/suitcase.webp', alt: 'A vintage suitcase with a camera' },
  food: { src: '/images/phrase/croissants.webp', alt: 'Two croissants' },
  people: { src: '/images/phrase/bouquet.webp', alt: 'A bouquet of pink flowers', height: 156 },
  shopping: { src: '/images/phrase/bags.webp', alt: 'Colourful shopping bags' },
  daily: { src: '/images/phrase/clock.webp', alt: 'A mint alarm clock', height: 136 },
  work: { src: '/images/phrase/notebook.webp', alt: 'An open notebook and pen' },
}

/**
 * Phrase of the day: rotates through the modules that have content (a different topic each
 * day), then through that module's phrases. Stable within a day, same for everyone.
 */
export function phraseOfTheDay(lang: LanguageCode, date = new Date(), offset = 0) {
  // `offset` steps to the following days' phrases (used by "Another").
  const day = Math.floor(date.getTime() / 86_400_000) + offset
  const modules = COURSES[lang].filter((m) => m.lessons.length)
  if (!modules.length) return null
  const module = modules[day % modules.length]
  const phrases: Phrase[] = module.lessons.flatMap((l) => l.phrases)
  const phrase = phrases[Math.floor(day / modules.length) % phrases.length]
  return { phrase, topic: module.topic, image: TOPIC_IMAGES[module.topic] }
}
