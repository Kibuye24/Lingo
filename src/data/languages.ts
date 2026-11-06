import { photos } from '@/lib/img'

export type LanguageCode = 'fr' | 'es' | 'de' | 'it' | 'nl' | 'sw'

export interface Language {
  code: LanguageCode
  name: string
  native: string
  greeting: string
  /** BCP-47 tag for speech synthesis / recognition */
  locale: string
  /** Card / thumbnail photo */
  photo: string
  /** Wide hero photo used for "Continue learning" */
  hero: string
  /** Optional landmark cut-out that breaks out of the top of the hero card (Home). */
  heroCutout?: { src: string; alt: string }
}

export const LANGUAGES: Record<LanguageCode, Language> = {
  fr: {
    code: 'fr', name: 'French', native: 'Français', greeting: 'Bonjour', locale: 'fr-FR',
    photo: photos.eiffel, hero: photos.rooftopsSunset,
    heroCutout: { src: '/images/paris-dome.webp', alt: 'The Sorbonne chapel dome, Paris' },
  },
  es: { code: 'es', name: 'Spanish', native: 'Español', greeting: 'Hola', locale: 'es-ES', photo: photos.barcelona, hero: photos.barcelona },
  de: { code: 'de', name: 'German', native: 'Deutsch', greeting: 'Hallo', locale: 'de-DE', photo: photos.berlin, hero: photos.berlin },
  it: { code: 'it', name: 'Italian', native: 'Italiano', greeting: 'Ciao', locale: 'it-IT', photo: photos.cinqueTerre, hero: photos.venice },
  sw: { code: 'sw', name: 'Swahili', native: 'Kiswahili', greeting: 'Jambo', locale: 'sw-KE', photo: photos.zanzibar, hero: photos.zanzibar },
  nl: { code: 'nl', name: 'Dutch', native: 'Nederlands', greeting: 'Hallo', locale: 'nl-NL', photo: photos.amsterdam, hero: photos.amsterdam },
}

export const LANGUAGE_ORDER: LanguageCode[] = ['fr', 'es', 'de', 'it', 'nl', 'sw']

export const isLanguageCode = (v: unknown): v is LanguageCode => typeof v === 'string' && v in LANGUAGES
