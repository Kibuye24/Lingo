import type { VoiceId } from "./settings";

/**
 * Voice characters — who reads phrases and tutor replies out loud.
 *
 * Each character is two things at once:
 *  - a neural voice (`neural`, a prebuilt Gemini text-to-speech voice) used when
 *    the server has an AI key — these sound like a person and are the same on
 *    every device;
 *  - a recipe for picking a device voice (gender, slot, pitch, pace) used when
 *    there is no key, the network is down, or the neural call fails.
 */
export interface VoiceCharacter {
  id: VoiceId;
  name: string;
  /** Two or three words, shown under the name. */
  vibe: string;
  /** Who it suits. */
  blurb: string;
  /** Prebuilt Gemini voice name (case-sensitive). */
  neural: string;
  /** Matched to a device voice of the same gender when the device has one. */
  gender: "female" | "male";
  /** SpeechSynthesis pitch (0–2, 1 = natural). Device voices only. */
  pitch: number;
  /** Multiplies the speaking rate. Device voices only. */
  pace: number;
  /** Which of the device's equally good voices to use (wraps around). */
  slot: number;
  /** Avatar tint. */
  tint: string;
}

export const VOICES: VoiceCharacter[] = [
  // Pitch stays within a few percent of natural — built-in voices turn robotic when pushed further.
  // `slot` picks between equally good voices of the same gender (Amara/Zuri, Leo/Theo).
  {
    id: "amara",
    name: "Amara",
    vibe: "Warm and clear",
    blurb: "An easy, everyday pace.",
    neural: "Sulafat",
    gender: "female",
    pitch: 1,
    pace: 1,
    slot: 0,
    tint: "bg-brand-100 text-brand-600",
  },
  {
    id: "leo",
    name: "Leo",
    vibe: "Calm and patient",
    blurb: "Takes it slowly — great for new sounds.",
    neural: "Umbriel",
    gender: "male",
    pitch: 0.97,
    pace: 0.85,
    slot: 0,
    tint: "bg-[#F8C9B1]/60 text-[#B5643F]",
  },
  {
    id: "zuri",
    name: "Zuri",
    vibe: "Bright and lively",
    blurb: "A touch quicker, like real conversation.",
    neural: "Zephyr",
    gender: "female",
    pitch: 1.06,
    pace: 1.06,
    slot: 1,
    tint: "bg-[#946984]/[0.14] text-[#946984]",
  },
  {
    id: "theo",
    name: "Theo",
    vibe: "Low and steady",
    blurb: "A lower, unhurried voice that’s easy to follow.",
    neural: "Charon",
    gender: "male",
    pitch: 0.92,
    pace: 0.94,
    slot: 1,
    tint: "bg-[#706683]/[0.12] text-[#706683]",
  },
];

export const DEFAULT_VOICE: VoiceId = "amara";

export function getVoice(id: string | undefined): VoiceCharacter {
  return VOICES.find((voice) => voice.id === id) ?? VOICES[0];
}

// ── Device voices ───────────────────────────────────────────────────────────

/**
 * Voices that sound robotic or are novelty effects. iOS/macOS ship the old
 * "Eloquence" set (Eddy, Flo, Grandma…) in most languages, plus English novelty
 * voices — never use them.
 */
const ROBOTIC =
  /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|fred|kathy)\b/i;

/** Higher is better: premium / enhanced / neural voices sound far more natural. */
function quality(voice: SpeechSynthesisVoice): number {
  const id = `${voice.name} ${voice.voiceURI}`;
  if (/premium|neural|natural/i.test(id)) return 3;
  if (/enhanced|google/i.test(id)) return 2;
  return 1;
}

/**
 * Browsers don't say whether a voice is female or male, so the common ones are
 * recognised by name (Apple, Microsoft and a few Google voices). Unknown names
 * are neutral.
 */
const FEMALE = new Set(
  "amélie amelie audrey aurélie aurelie marie chantal julie denise eloise hortense sylvie ariane céline celine virginie brigitte yvette coralie jacqueline monica mónica marisol paulina angelica angélica francisca isabela soledad elvira helena laura lucia lucía dalia elena anna petra katja amala hedda louisa vicki seraphina alice federica paola elsa isabella carla fiamma claire ellen colette fenna zuri rehema sara".split(
    " "
  )
);
const MALE = new Set(
  "thomas nicolas jacques henri paul claude sébastien sebastien remy rémy jorge juan diego carlos álvaro alvaro pablo raul raúl markus yannick conrad stefan killian florian luca cosimo giorgio benigno xander maarten frank arnaud rafiki daudi".split(
    " "
  )
);
const GOOGLE_FEMALE = /google (français|deutsch|italiano|nederlands|español)/i;

function genderOf(voice: SpeechSynthesisVoice): "female" | "male" | undefined {
  if (GOOGLE_FEMALE.test(voice.name)) return "female";
  const words = voice.name.toLowerCase().replace(/[()]/g, " ").split(/[\s-]+/);
  if (words.some((word) => FEMALE.has(word))) return "female";
  if (words.some((word) => MALE.has(word))) return "male";
  return undefined;
}

const norm = (voice: SpeechSynthesisVoice) => voice.lang.replace("_", "-").toLowerCase();

/** Every usable (non-robotic) voice for a language, out of the device's list. */
export function usableVoices(all: SpeechSynthesisVoice[], locale: string): SpeechSynthesisVoice[] {
  const lang = locale.slice(0, 2).toLowerCase();
  const matching = all.filter((voice) => norm(voice).startsWith(lang));
  const natural = matching.filter((voice) => !ROBOTIC.test(voice.name));
  // A robotic voice still beats silence when it is all the device has.
  return natural.length ? natural : matching;
}

/**
 * The device voice for a character: one of the right gender if the device has
 * it (the main accent first — fr-FR over fr-CA — then the best quality),
 * otherwise the best voice available. When a device has two equally good
 * voices of that gender, the character's slot picks between them.
 */
export function pickDeviceVoice(
  all: SpeechSynthesisVoice[],
  locale: string,
  character: VoiceCharacter
): SpeechSynthesisVoice | undefined {
  const usable = usableVoices(all, locale);
  if (!usable.length) return undefined;
  const want = locale.toLowerCase();
  const gendered = usable.filter((voice) => genderOf(voice) === character.gender);
  const neutral = usable.filter((voice) => !genderOf(voice));
  const pool = gendered.length ? gendered : neutral.length ? neutral : usable;
  const score = (voice: SpeechSynthesisVoice) => (norm(voice) === want ? 10 : 0) + quality(voice);
  const top = Math.max(...pool.map(score));
  const best = pool.filter((voice) => score(voice) === top);
  return best[character.slot % best.length];
}

/** Which device voice a character falls back to, and whether it matches their gender. For Settings. */
export function describeDeviceVoice(
  all: SpeechSynthesisVoice[],
  locale: string,
  id: VoiceId
): { name: string; lang: string; matches: boolean } | undefined {
  const character = getVoice(id);
  const voice = pickDeviceVoice(all, locale, character);
  if (!voice) return undefined;
  // "Microsoft Denise Online (Natural) - French (France)" → "Denise Online"
  const name = voice.name
    .split(" - ")[0]
    .replace(/\s*\(.*?\)\s*/g, " ")
    .replace(/^(Microsoft|Google)\s+/i, "")
    .trim();
  return { name, lang: voice.lang, matches: genderOf(voice) === character.gender };
}
