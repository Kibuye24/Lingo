/**
 * Presentation metadata for content: which photograph a module carries, which
 * hero a language gets on Home, and which line icon stands for a word set, a
 * grammar guide or a sentence drill.
 *
 * Kept apart from the content files on purpose — those describe what is taught,
 * this describes how it is dressed. Everything is looked up by content id and
 * falls back, in order, to (1) a topic guessed from the English title and
 * (2) a generic default, so a new language or a new unit looks finished before
 * anyone has curated its entry here.
 */
import {
  ArrowLeftRight,
  Ban,
  Blocks,
  BookOpen,
  Briefcase,
  Bus,
  CalendarCheck,
  CalendarDays,
  Carrot,
  CircleHelp,
  Clock3,
  CloudSun,
  Hash,
  HeartPulse,
  House,
  KeyRound,
  Layers,
  MapPin,
  MessageCircle,
  Paintbrush,
  Palette,
  PawPrint,
  PersonStanding,
  Puzzle,
  Shirt,
  ShoppingBag,
  Smile,
  Tag,
  Trees,
  UserRound,
  UsersRound,
  UtensilsCrossed,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { photos } from "@/lib/photos";

// ── Tints ───────────────────────────────────────────────────────────────────

/**
 * The quiet disc behind a list icon. Lists alternate the first three tile
 * tints (ink-lilac, peach, plum) by row, which is what makes a column of
 * near-identical rows scannable.
 */
export const iconTint = (index: number) => `tile-${(index % 3) + 1} tile-bg tile-fg`;

/**
 * Background for a photo that is still loading or never arrives: a soft
 * gradient in one of three tones, so the tile still reads as a picture slot.
 */
const PHOTO_TINTS = [
  "bg-gradient-to-br from-[#efe7f8] to-[#e6daf3]",
  "bg-gradient-to-br from-[#ffece1] to-[#fde3d3]",
  "bg-gradient-to-br from-[#f1ede8] to-[#e9e4f3]",
] as const;
export const photoTint = (index: number) => PHOTO_TINTS[index % PHOTO_TINTS.length];

// ── Topics ──────────────────────────────────────────────────────────────────

/**
 * Subjects recognised from an English title. Order matters: the first pattern
 * that matches wins, so the specific ones come before the broad ones.
 */
type Topic =
  | "numbers"
  | "time"
  | "colours"
  | "animals"
  | "body"
  | "health"
  | "clothing"
  | "produce"
  | "food"
  | "family"
  | "home"
  | "shopping"
  | "weather"
  | "nature"
  | "work"
  | "travel"
  | "plans"
  | "feelings"
  | "verbs"
  | "basics";

const TOPIC_PATTERNS: [Topic, RegExp][] = [
  ["numbers", /\b(numbers?|count|counting|one to|eleven|hundred|prices?|age)\b/],
  ["time", /\b(time|clock|days?|weeks?|months?|dates?|calendar|routine|morning|evening)\b/],
  ["colours", /\b(colou?rs?)\b/],
  ["animals", /\b(animals?|pets?)\b/],
  ["health", /\b(health|doctor|pharmacy|hospital|ill|sick|medicine)\b/],
  ["body", /\b(body|face)\b/],
  ["clothing", /\b(cloth(es|ing)|wear|fashion)\b/],
  ["produce", /\b(fruits?|vegetables?|groceries)\b/],
  ["food", /\b(food|drinks?|eat|eating|caf[eé]|restaurant|bakery|meals?|cook|cooking|kitchen|breakfast|lunch|dinner|order|ordering)\b/],
  ["family", /\b(family|people|friends?|relatives|who are you|describ)/],
  ["home", /\b(home|house|flat|apartment|rooms?|furniture|live|living|neighbou?rs?)\b/],
  ["shopping", /\b(shop|shops|shopping|money|market|buy|buying|pay|paying|supermarket)\b/],
  ["weather", /\b(weather|seasons?|rain|sun)\b/],
  ["nature", /\b(nature|outdoors?|garden|countryside)\b/],
  ["work", /\b(work|job|jobs|office|study|studies|school|class|meeting|profession)/],
  ["travel", /\b(travel|transport|town|city|directions?|station|train|bus|hotel|airport|trip|holiday|getting around|around town)\b/],
  ["plans", /\b(plans?|appointments?|invit|free time|hobb|leisure|sports?|weekend)/],
  ["feelings", /\b(emotions?|feelings?|opinions?|mood)\b/],
  ["verbs", /\b(verbs?)\b/],
  ["basics", /\b(basics?|greet|greetings?|hello|goodbye|contact|introduc|first|essentials?|polite)/],
];

function topicOf(text: string): Topic | undefined {
  const haystack = text.toLowerCase();
  return TOPIC_PATTERNS.find(([, pattern]) => pattern.test(haystack))?.[0];
}

const TOPIC_PHOTO: Record<Topic, string> = {
  basics: photos.terrace,
  numbers: photos.bakery,
  time: photos.coffee,
  colours: photos.market,
  animals: photos.autumnStreet,
  body: photos.friends,
  health: photos.friends,
  clothing: photos.market,
  produce: photos.market,
  food: photos.croissants,
  family: photos.friends,
  home: photos.street,
  shopping: photos.market,
  weather: photos.autumnStreet,
  nature: photos.autumnStreet,
  work: photos.workCafe,
  travel: photos.metro,
  plans: photos.cafeInterior,
  feelings: photos.friends,
  verbs: photos.workCafe,
};

const TOPIC_ICON: Record<Topic, LucideIcon> = {
  basics: MessageCircle,
  numbers: Hash,
  time: CalendarDays,
  colours: Palette,
  animals: PawPrint,
  body: PersonStanding,
  health: HeartPulse,
  clothing: Shirt,
  produce: Carrot,
  food: UtensilsCrossed,
  family: UsersRound,
  home: House,
  shopping: ShoppingBag,
  weather: CloudSun,
  nature: Trees,
  work: Briefcase,
  travel: Bus,
  plans: CalendarCheck,
  feelings: Smile,
  verbs: Zap,
};

/** A small cut-out object per subject, for cards that want a prop on the corner. */
const TOPIC_OBJECT: Partial<Record<Topic, { src: string; alt: string }>> = {
  basics: { src: "/images/phrase/phone.webp", alt: "A teal rotary telephone" },
  travel: { src: "/images/phrase/suitcase.webp", alt: "A vintage suitcase with a camera" },
  food: { src: "/images/phrase/croissants.webp", alt: "Two croissants" },
  family: { src: "/images/phrase/bouquet.webp", alt: "A bouquet of pink flowers" },
  shopping: { src: "/images/phrase/bags.webp", alt: "Colourful shopping bags" },
  time: { src: "/images/phrase/clock.webp", alt: "A mint alarm clock" },
  work: { src: "/images/phrase/notebook.webp", alt: "An open notebook and pen" },
};

/** The same generic photo for the same id, every time. */
const GENERIC_PHOTOS = [photos.terrace, photos.cafeInterior, photos.street, photos.coffee, photos.autumnStreet];
function stablePick<T>(id: string, options: readonly T[]): T {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return options[hash % options.length];
}

type Titled = { id: string; titleEn?: string };

/** Curated entry for `lang:id`, then for the bare id (ids are shared across courses). */
function curated<T>(map: Record<string, T>, lang: string, id: string): T | undefined {
  return map[`${lang}:${id}`] ?? map[id];
}

// ── Languages ───────────────────────────────────────────────────────────────

export interface LanguageArt {
  /** Wide photo behind the Continue card on Home. */
  hero: string;
  /** Card / thumbnail photo. */
  photo: string;
  /** Where the hero's subject sits, as an `object-position` class. */
  heroPosition: string;
  /** Landmark cut-out that rises out of the top of the Continue card. */
  cutout?: { src: string; alt: string };
}

const LANGUAGE_ART: Record<string, Omit<LanguageArt, "heroPosition"> & { heroPosition?: string }> = {
  fr: {
    photo: photos.eiffel,
    hero: photos.rooftopsSunset,
    cutout: { src: "/images/paris-dome.webp", alt: "The Sorbonne chapel dome, Paris" },
  },
  nl: { photo: photos.amsterdam, hero: photos.amsterdam },
  es: { photo: photos.barcelona, hero: photos.barcelona },
  de: { photo: photos.berlin, hero: photos.berlin },
  it: { photo: photos.cinqueTerre, hero: photos.venice },
  sw: { photo: photos.zanzibar, hero: photos.zanzibar },
};

export function languageArt(code: string): LanguageArt {
  const art = LANGUAGE_ART[code] ?? { photo: photos.street, hero: photos.street };
  return { heroPosition: "object-[50%_42%]", ...art };
}

// ── Modules ─────────────────────────────────────────────────────────────────

/** Unit id → photo. Unit ids follow the Dutch spine; other courses reuse them. */
const UNIT_PHOTO: Record<string, string> = {
  contact: photos.terrace,
  getallen: photos.bakery,
  mensen: photos.friends,
  eten: photos.croissants,
  stad: photos.metro,
  wonen: photos.street,
  "nl:wonen": photos.amsterdam,
  winkelen: photos.market,
  routine: photos.coffee,
  weer: photos.autumnStreet,
  afspraken: photos.cafeInterior,
};

/** The photograph for a module (unit). */
export function unitPhoto(lang: string, unit: Titled): string {
  const topic = topicOf(unit.titleEn ?? "");
  return (
    curated(UNIT_PHOTO, lang, unit.id) ??
    (topic ? TOPIC_PHOTO[topic] : stablePick(unit.id, GENERIC_PHOTOS))
  );
}

/** Unit id → line icon, shown in the photo slot until the photograph is there. */
const UNIT_ICON: Record<string, LucideIcon> = {
  contact: MessageCircle,
  getallen: Hash,
  mensen: UsersRound,
  eten: UtensilsCrossed,
  stad: MapPin,
  wonen: House,
  winkelen: ShoppingBag,
  routine: Clock3,
  weer: CloudSun,
  afspraken: CalendarCheck,
};

/** The line icon for a module (unit). */
export function unitIcon(lang: string, unit: Titled): LucideIcon {
  const topic = topicOf(unit.titleEn ?? "");
  return curated(UNIT_ICON, lang, unit.id) ?? (topic ? TOPIC_ICON[topic] : BookOpen);
}

/** A cut-out object matching a module's subject, where we have one. */
export function unitObject(unit: Titled): { src: string; alt: string } | undefined {
  const topic = topicOf(unit.titleEn ?? "");
  return topic ? TOPIC_OBJECT[topic] : undefined;
}

// ── Word sets ───────────────────────────────────────────────────────────────

const VOCAB_ICON: Record<string, LucideIcon> = {
  "getallen-1-10": Hash,
  "getallen-11-100": Hash,
  familie: UsersRound,
  kleuren: Palette,
  "eten-woorden": UtensilsCrossed,
  "groente-fruit": Carrot,
  dieren: PawPrint,
  lichaam: PersonStanding,
  "tijd-woorden": CalendarDays,
  "huis-woorden": House,
  werkwoorden: Zap,
};

/** The line icon for a vocabulary set. */
export function vocabIcon(lang: string, set: Titled): LucideIcon {
  const topic = topicOf(set.titleEn ?? "");
  return curated(VOCAB_ICON, lang, set.id) ?? (topic ? TOPIC_ICON[topic] : BookOpen);
}

// ── Grammar ─────────────────────────────────────────────────────────────────

const GRAMMAR_ICON: Record<string, LucideIcon> = {
  voornaamwoorden: UserRound,
  presens: Clock3,
  "de-het": Tag,
  woordvolgorde: ArrowLeftRight,
  bezittelijk: KeyRound,
  "niet-geen": Ban,
  meervoud: Layers,
};

/** Grammar has its own vocabulary, so it is matched before the general topics. */
const GRAMMAR_PATTERNS: [RegExp, LucideIcon][] = [
  [/possess/, KeyRound],
  [/pronoun/, UserRound],
  [/tense|past|perfect|future|present|conjugat/, Clock3],
  [/article|gender|\bde or het\b|noun/, Tag],
  [/order|inversion|position/, ArrowLeftRight],
  [/negat|\bnot\b/, Ban],
  [/plural/, Layers],
  [/question|asking/, CircleHelp],
  [/adjective|adverb|compar/, Paintbrush],
  [/preposition|place|where/, MapPin],
  [/modal|verb/, Zap],
];

/** The line icon for a grammar guide. */
export function grammarIcon(lang: string, point: Titled): LucideIcon {
  const title = (point.titleEn ?? "").toLowerCase();
  return (
    curated(GRAMMAR_ICON, lang, point.id) ??
    GRAMMAR_PATTERNS.find(([pattern]) => pattern.test(title))?.[1] ??
    Puzzle
  );
}

// ── Sentence drills ─────────────────────────────────────────────────────────

const DRILL_ICON: Record<string, LucideIcon> = {
  "ik-drink-water": Blocks,
  "waar-woon-je": MapPin,
};

const DRILL_PATTERNS: [RegExp, LucideIcon][] = [
  [/place|where|location/, MapPin],
  [/time|when/, Clock3],
  [/question/, CircleHelp],
  [/negat/, Ban],
];

/** The line icon for a build-a-sentence drill. */
export function drillIcon(lang: string, drill: Titled): LucideIcon {
  const title = (drill.titleEn ?? "").toLowerCase();
  return (
    curated(DRILL_ICON, lang, drill.id) ??
    DRILL_PATTERNS.find(([pattern]) => pattern.test(title))?.[1] ??
    Blocks
  );
}
