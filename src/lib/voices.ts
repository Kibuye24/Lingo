/**
 * Voice characters — who reads phrases out loud. Each one picks a different device voice
 * for the language (when the device has several) and its own pitch and pace, so they sound
 * distinct even on a phone with a single voice installed. Swap for recorded / cloud voices
 * later by mapping each character to a real voice.
 */
export type VoiceId = 'amara' | 'leo' | 'zuri' | 'theo'

export interface VoiceCharacter {
  id: VoiceId
  name: string
  /** Two or three words, shown under the name */
  vibe: string
  /** Who it suits */
  blurb: string
  /** Matched to a device voice of the same gender when the device has one */
  gender: 'female' | 'male'
  /** SpeechSynthesis pitch (0–2, 1 = natural) */
  pitch: number
  /** Multiplies the speaking rate */
  pace: number
  /** Which of the device's voices for the language to use (wraps around) */
  slot: number
  /** Avatar tint */
  tint: string
}

export const VOICES: VoiceCharacter[] = [
  // Pitch stays within a few percent of natural — built-in voices turn robotic when pushed further.
  // `slot` picks between equally good voices of the same gender (Amara/Zuri, Leo/Theo).
  { id: 'amara', name: 'Amara', vibe: 'Warm and clear', blurb: 'An easy, everyday pace.', gender: 'female', pitch: 1, pace: 1, slot: 0, tint: 'bg-brand-100 text-brand-600' },
  { id: 'leo', name: 'Leo', vibe: 'Calm and patient', blurb: 'Takes it slowly — great for new sounds.', gender: 'male', pitch: 0.97, pace: 0.85, slot: 0, tint: 'bg-[#F8C9B1]/60 text-[#B5643F]' },
  { id: 'zuri', name: 'Zuri', vibe: 'Bright and lively', blurb: 'A touch quicker, like real conversation.', gender: 'female', pitch: 1.06, pace: 1.06, slot: 1, tint: 'bg-[#946984]/[0.14] text-[#946984]' },
  { id: 'theo', name: 'Theo', vibe: 'Low and steady', blurb: 'A lower, unhurried voice that’s easy to follow.', gender: 'male', pitch: 0.92, pace: 0.94, slot: 1, tint: 'bg-[#706683]/[0.12] text-[#706683]' },
]

export const DEFAULT_VOICE: VoiceId = 'amara'
export const getVoice = (id: string | undefined) => VOICES.find((v) => v.id === id) ?? VOICES[0]
