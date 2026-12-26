import { normalise, scoreAttempt } from "./scoring";
import type { Phrase } from "./types";

/**
 * Exercise engine for module tests.
 *
 * Lessons are authored as phrase lists; this turns a module's phrases into a
 * varied, shuffled set of exercises — listening, speaking, choosing, building,
 * typing, matching and gap-filling. Pure and deterministic: the same source
 * and seed always produce the same test, and a new seed produces a new one.
 *
 * Adding an exercise type means adding a variant to `Exercise`, a builder in
 * `BUILDERS`, a branch in `isCorrect`, and a renderer in the test player.
 */

// ── Types ───────────────────────────────────────────────────────────────────

export type ExerciseKind =
  | "listenChoose"
  | "listenType"
  | "listenBuild"
  | "speak"
  | "chooseMeaning"
  | "chooseTarget"
  | "build"
  | "type"
  | "match"
  | "gap";

interface Base {
  /** Unique within one test. */
  id: string;
  /** The phrase being tested (for match: the phrase behind the first pair). */
  phrase: Phrase;
  /** Set when this is a second go at an exercise that was missed. */
  retryOf?: string;
}

/** Pick one of 3–4 options. */
export interface ChoiceExercise extends Base {
  /**
   * listenChoose: hear the phrase, choose its English meaning.
   * chooseMeaning: read the phrase, choose its English meaning.
   * chooseTarget: read the English, choose the phrase.
   */
  kind: "listenChoose" | "chooseMeaning" | "chooseTarget";
  options: string[];
  answer: string;
  /** Which language the options are written in. */
  optionsIn: "target" | "en";
}

/** Assemble the phrase from word tiles — from the English, or from audio. */
export interface BuildExercise extends Base {
  kind: "build" | "listenBuild";
  /** Shuffled: the answer's words plus one to three that don't belong. */
  tiles: string[];
  answer: string[];
}

/** Type the phrase — from the English, or as dictation from audio. */
export interface TypeExercise extends Base {
  kind: "type" | "listenType";
  answer: string;
}

/** Say the phrase out loud, prompted by the English. */
export interface SpeakExercise extends Base {
  kind: "speak";
  answer: string;
}

export interface MatchPair {
  key: string;
  target: string;
  en: string;
  /** The phrase this pair comes from — a whole phrase, or one of its words. */
  phraseId: string;
}

/** Pair each target-language item with its meaning. */
export interface MatchExercise extends Base {
  kind: "match";
  pairs: MatchPair[];
  /** Pair keys in the order each column shows them. */
  targetOrder: string[];
  meaningOrder: string[];
}

/** The phrase with one content word missing; choose the word. */
export interface GapExercise extends Base {
  kind: "gap";
  before: string;
  after: string;
  options: string[];
  answer: string;
}

export type Exercise =
  | ChoiceExercise
  | BuildExercise
  | TypeExercise
  | SpeakExercise
  | MatchExercise
  | GapExercise;

/** What the learner did, in the shape each exercise kind is graded on. */
export type Answer =
  | { type: "choice"; value: string }
  | { type: "tiles"; value: string[] }
  | { type: "text"; value: string }
  | { type: "speech"; score: number }
  | { type: "match"; mismatches: number };

export interface WordPair {
  target: string;
  en: string;
}

export interface TestSource {
  /** The module's phrases, in lesson order — these are what gets tested. */
  phrases: Phrase[];
  /** Other phrases of the same language, for distractors. */
  pool?: Phrase[];
  /** Extra single words of the language (e.g. vocabulary sets), for gap distractors. */
  words?: WordPair[];
  /** Articles of the language — never the word a gap exercise blanks out. */
  articles?: string[];
}

export interface Capabilities {
  /** The device can speak the language aloud. Without it, no listening exercises. */
  audio: boolean;
  /** The device can recognise speech. Without it, no speaking exercises. */
  speaking: boolean;
}

export interface BuildOptions extends Capabilities {
  seed: number;
  /** Target length; the test is shorter when the module is too small. */
  count?: number;
}

// ── Grading thresholds ──────────────────────────────────────────────────────

/** Same pass mark as spoken attempts everywhere else (see progress.ts). */
export const SPEAK_PASS = 65;
/** Typed translations grade on intelligibility: close spellings count. */
export const TYPE_PASS = 60;
/** Dictation is about catching the words, so it is held a little tighter. */
export const DICTATION_PASS = 75;
/** A match exercise still counts as right with this many wrong pairings. */
export const MATCH_MAX_MISMATCHES = 1;

export const DEFAULT_TEST_LENGTH = 12;

export const LISTENING_KINDS: readonly ExerciseKind[] = ["listenChoose", "listenType", "listenBuild"];

/** Kinds that ask for the same thing in the same way, with or without audio. */
const FAMILIES: readonly ExerciseKind[][] = [
  ["build", "listenBuild"],
  ["type", "listenType"],
];

/** A kind plus its near-twins — what a second go at a missed exercise should steer clear of. */
export function similarKinds(kind: ExerciseKind): ExerciseKind[] {
  return [...(FAMILIES.find((family) => family.includes(kind)) ?? [kind])];
}

const ALL_KINDS: readonly ExerciseKind[] = [
  "listenChoose",
  "listenType",
  "listenBuild",
  "speak",
  "chooseMeaning",
  "chooseTarget",
  "build",
  "type",
  "match",
  "gap",
];

/** The most any one kind may appear in a test… */
const HARD_CAP = 3;
/** …except matching, which covers several phrases at once. */
const MATCH_CAP = 1;
/** A phrase is the answer to at most this many exercises in one test. */
const MAX_USES = 2;

// ── Seeded randomness ───────────────────────────────────────────────────────

type Rng = () => number;

function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// ── Words and tiles ─────────────────────────────────────────────────────────

const LEADING = /^["“”„«»¿¡(\[]+/;
const TRAILING = /["“”„«».,!?;:…)\]]+$/;
const ENDS_SENTENCE = /[.!?…]["“”»)\]]*$/;

interface Token {
  /** The word without surrounding punctuation. */
  word: string;
  /** Where the bare word sits in the original text. */
  start: number;
  end: number;
  /** First word of a sentence — its capital is punctuation, not spelling. */
  opensSentence: boolean;
}

function tokenise(text: string): Token[] {
  const tokens: Token[] = [];
  let opens = true;
  for (const match of text.matchAll(/\S+/g)) {
    const raw = match[0];
    const lead = raw.match(LEADING)?.[0].length ?? 0;
    const word = raw.slice(lead).replace(TRAILING, "");
    if (word) {
      const start = match.index + lead;
      tokens.push({ word, start, end: start + word.length, opensSentence: opens });
      opens = false;
    }
    // French sets "?" and "!" off with a space, so punctuation can stand alone.
    if (ENDS_SENTENCE.test(raw)) opens = true;
  }
  return tokens;
}

const isCapitalised = (word: string) => {
  const first = word.charAt(0);
  return first !== first.toLowerCase();
};

const lowerFirst = (word: string) => word.charAt(0).toLowerCase() + word.slice(1);

/** Words of a phrase as plain text, punctuation stripped. */
export function wordsOf(text: string): string[] {
  return tokenise(text).map((token) => token.word);
}

// ── Shared context ──────────────────────────────────────────────────────────

interface Context {
  phrases: Phrase[];
  pool: Phrase[];
  /** Words that keep their capital anywhere (names, German nouns). */
  proper: Set<string>;
  articles: Set<string>;
  /** Display tiles per phrase id. */
  tiles: Map<string, string[]>;
  /** Single words for distractor tiles and gap options: the module's first. */
  moduleWords: string[];
  otherWords: string[];
}

function uniqueBy<T>(items: T[], key: (item: T) => string): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const k = key(item);
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

function makeContext(source: TestSource): Context {
  const phrases = uniqueBy(source.phrases, (p) => p.id);
  const ids = new Set(phrases.map((p) => p.id));
  const pool = uniqueBy(
    (source.pool ?? []).filter((p) => !ids.has(p.id)),
    (p) => p.id
  );
  const everything = [...phrases, ...pool];

  // A capital in the middle of a sentence is part of the word's spelling.
  const proper = new Set<string>();
  for (const phrase of everything) {
    for (const token of tokenise(phrase.target)) {
      if (!token.opensSentence && isCapitalised(token.word)) proper.add(token.word);
    }
  }

  const display = (token: Token) =>
    token.opensSentence && isCapitalised(token.word) && !proper.has(token.word)
      ? lowerFirst(token.word)
      : token.word;

  const tiles = new Map<string, string[]>();
  for (const phrase of everything) tiles.set(phrase.id, tokenise(phrase.target).map(display));

  const articles = new Set((source.articles ?? []).map(normalise));
  const singleWords = (list: string[]) =>
    uniqueBy(
      list.filter((word) => /\p{L}/u.test(word) && !/\s/.test(word)),
      normalise
    );
  const moduleWords = singleWords(phrases.flatMap((p) => tiles.get(p.id) ?? []));
  const inModule = new Set(moduleWords.map(normalise));
  const otherWords = singleWords([
    ...pool.flatMap((p) => tiles.get(p.id) ?? []),
    ...(source.words ?? []).map((w) => w.target),
  ]).filter((word) => !inModule.has(normalise(word)));

  return { phrases, pool, proper, articles, tiles, moduleWords, otherWords };
}

// ── Similarity ──────────────────────────────────────────────────────────────

/**
 * Whether two strings are too alike to sit side by side as options — the same
 * once case, accents and punctuation are ignored, or differing by a word or a
 * letter or two.
 */
export function tooSimilar(a: string, b: string): boolean {
  const na = normalise(a);
  const nb = normalise(b);
  if (na === nb) return true;
  if (!na || !nb) return false;
  const wa = new Set(na.split(" "));
  const wb = new Set(nb.split(" "));
  let shared = 0;
  for (const word of wa) if (wb.has(word)) shared++;
  if (shared / (wa.size + wb.size - shared) >= 0.75) return true;
  return scoreAttempt(a, b).score >= 85 && scoreAttempt(b, a).score >= 85;
}

const phrasesClash = (a: Phrase, b: Phrase) => tooSimilar(a.en, b.en) || tooSimilar(a.target, b.target);

/** Up to `count` phrases that can stand beside `phrase` as wrong options. */
function distractorPhrases(ctx: Context, phrase: Phrase, rng: Rng, count: number): Phrase[] {
  const length = wordsOf(phrase.target).length;
  // Same module first; within each group, phrases of a similar length first so
  // the right answer can't be spotted by its size.
  const ordered = [ctx.phrases, ctx.pool].flatMap((group) => {
    const shuffled = shuffle(
      group.filter((p) => p.id !== phrase.id),
      rng
    );
    const near = shuffled.filter((p) => Math.abs(wordsOf(p.target).length - length) <= 2);
    const far = shuffled.filter((p) => Math.abs(wordsOf(p.target).length - length) > 2);
    return [...near, ...far];
  });

  const picked: Phrase[] = [];
  for (const candidate of ordered) {
    if (picked.length >= count) break;
    if (phrasesClash(candidate, phrase)) continue;
    if (picked.some((p) => phrasesClash(p, candidate))) continue;
    picked.push(candidate);
  }
  return picked;
}

/** Up to `count` single words, none of them in `exclude`. */
function distractorWords(ctx: Context, exclude: string[], rng: Rng, count: number): string[] {
  const taken = new Set(exclude.map(normalise));
  const picked: string[] = [];
  for (const word of [...shuffle(ctx.moduleWords, rng), ...shuffle(ctx.otherWords, rng)]) {
    if (picked.length >= count) break;
    const key = normalise(word);
    if (!key || taken.has(key)) continue;
    taken.add(key);
    picked.push(word);
  }
  return picked;
}

// ── Builders: one per kind, each returns null when the phrase can't carry it ─

type Draft<E extends Exercise = Exercise> = E extends Exercise ? Omit<E, "id"> : never;
type Builder = (ctx: Context, phrase: Phrase, rng: Rng) => Draft | null;

function choice(kind: ChoiceExercise["kind"]): Builder {
  return (ctx, phrase, rng) => {
    const others = distractorPhrases(ctx, phrase, rng, 3);
    if (others.length < 2) return null;
    const optionsIn = kind === "chooseTarget" ? "target" : "en";
    const text = (p: Phrase) => (optionsIn === "target" ? p.target : p.en);
    return { kind, phrase, optionsIn, answer: text(phrase), options: shuffle([phrase, ...others], rng).map(text) };
  };
}

function build(kind: BuildExercise["kind"]): Builder {
  return (ctx, phrase, rng) => {
    const answer = ctx.tiles.get(phrase.id) ?? [];
    if (answer.length < 2 || answer.length > 9) return null;
    const extras = distractorWords(ctx, answer, rng, Math.min(3, Math.max(1, 7 - answer.length)));
    if (!extras.length) return null;
    let tiles = shuffle([...answer, ...extras], rng);
    // Never hand the tiles over already in order.
    if (answer.every((word, i) => tiles[i] === word)) tiles = [...tiles.slice(1), tiles[0]];
    return { kind, phrase, tiles, answer };
  };
}

function typed(kind: TypeExercise["kind"]): Builder {
  return (_ctx, phrase) => {
    const length = wordsOf(phrase.target).length;
    if (length < 1 || length > 7) return null; // short enough to type on a phone
    return { kind, phrase, answer: phrase.target };
  };
}

const speak: Builder = (_ctx, phrase) => {
  const length = wordsOf(phrase.target).length;
  if (length < 1 || length > 10) return null;
  return { kind: "speak", phrase, answer: phrase.target };
};

const gap: Builder = (ctx, phrase, rng) => {
  const tokens = tokenise(phrase.target);
  if (tokens.length < 2) return null;
  const usable = (token: Token) => /\p{L}/u.test(token.word) && !ctx.articles.has(normalise(token.word));

  // A glossed word is one the lesson singled out as meaningful; fall back to
  // any longer word when the gloss only covers multi-word chunks.
  const glossed = new Set(phrase.gloss.filter((g) => !/\s/.test(g.target.trim())).map((g) => normalise(g.target)));
  const preferred = tokens.filter((t) => usable(t) && t.word.length >= 3 && glossed.has(normalise(t.word)));
  const fallback = tokens.filter((t) => usable(t) && t.word.length >= 4);
  const candidates = preferred.length ? preferred : fallback;
  if (!candidates.length) return null;
  const token = candidates[Math.floor(rng() * candidates.length)];

  const tile = ctx.tiles.get(phrase.id)?.[tokens.indexOf(token)] ?? token.word;
  const others = distractorWords(ctx, [...tokens.map((t) => t.word), ...ctx.articles], rng, 3);
  if (others.length < 2) return null;
  return {
    kind: "gap",
    phrase,
    before: phrase.target.slice(0, token.start),
    after: phrase.target.slice(token.end),
    answer: tile,
    options: shuffle([tile, ...others], rng),
  };
};

/** Short enough to sit in a half-width column on a phone. */
const fitsMatch = (target: string, en: string) => target.length <= 22 && en.length <= 24;

function matchCandidates(ctx: Context): MatchPair[] {
  const pairs: MatchPair[] = [];
  for (const phrase of ctx.phrases) {
    if (fitsMatch(phrase.target, phrase.en)) {
      pairs.push({ key: `p:${phrase.id}`, target: phrase.target, en: phrase.en, phraseId: phrase.id });
    }
    phrase.gloss.forEach((part, index) => {
      const target = part.target.trim();
      const en = part.en.trim();
      if (!target || !en || !fitsMatch(target, en)) return;
      if (ctx.articles.has(normalise(target)) || normalise(target) === normalise(en)) return;
      pairs.push({ key: `g:${phrase.id}:${index}`, target, en, phraseId: phrase.id });
    });
  }
  return pairs;
}

const match: Builder = (ctx, phrase, rng) => {
  const all = matchCandidates(ctx);
  // Start from the phrase the planner chose, then widen to the whole module.
  const ordered = [
    ...shuffle(
      all.filter((pair) => pair.phraseId === phrase.id),
      rng
    ).slice(0, 1),
    ...shuffle(all, rng),
  ];
  const picked: MatchPair[] = [];
  for (const pair of ordered) {
    if (picked.length >= 5) break;
    // Both columns must be unambiguous: no two items that could be confused.
    if (picked.some((p) => tooSimilar(p.target, pair.target) || tooSimilar(p.en, pair.en))) continue;
    picked.push(pair);
  }
  if (picked.length < 4) return null;
  const pairs = shuffle(picked, rng);
  const owner = pairs.some((p) => p.phraseId === phrase.id)
    ? phrase
    : (ctx.phrases.find((p) => p.id === pairs[0].phraseId) ?? phrase);
  const targetOrder = shuffle(pairs, rng).map((p) => p.key);
  let meaningOrder = shuffle(pairs, rng).map((p) => p.key);
  // The two columns must not line up row for row.
  if (meaningOrder.every((key, i) => key === targetOrder[i])) {
    meaningOrder = [...meaningOrder.slice(1), meaningOrder[0]];
  }
  return { kind: "match", phrase: owner, pairs, targetOrder, meaningOrder };
};

const BUILDERS: Record<ExerciseKind, Builder> = {
  listenChoose: choice("listenChoose"),
  listenType: typed("listenType"),
  listenBuild: build("listenBuild"),
  speak,
  chooseMeaning: choice("chooseMeaning"),
  chooseTarget: choice("chooseTarget"),
  build: build("build"),
  type: typed("type"),
  match,
  gap,
};

function allowedKinds(caps: Capabilities): ExerciseKind[] {
  return ALL_KINDS.filter((kind) => {
    if (LISTENING_KINDS.includes(kind)) return caps.audio;
    if (kind === "speak") return caps.speaking;
    return true;
  });
}

// ── Assembling a test ───────────────────────────────────────────────────────

/**
 * Build a module test: up to `count` exercises drawn from the module's
 * phrases. The mix is balanced — every available kind once before any repeats,
 * at least two listening and two speaking exercises when the device supports
 * them, no kind more than three times — and no phrase is the answer more than
 * twice. Kinds a phrase (or the whole module) can't carry are skipped, so a
 * small module yields a shorter test rather than a broken one.
 */
export function buildTest(source: TestSource, options: BuildOptions): Exercise[] {
  const ctx = makeContext(source);
  const rng = mulberry32(options.seed);
  const kinds = allowedKinds(options);
  const target = Math.min(options.count ?? DEFAULT_TEST_LENGTH, ctx.phrases.length * MAX_USES);
  if (target <= 0) return [];

  const uses = new Map<string, number>();
  const usedAs = new Set<string>(); // `${phraseId}:${kind}` — no phrase twice in the same kind
  const kindCount = new Map<ExerciseKind, number>();
  const drafts: Draft[] = [];

  const tryKind = (kind: ExerciseKind): boolean => {
    if ((kindCount.get(kind) ?? 0) >= (kind === "match" ? MATCH_CAP : HARD_CAP)) return false;
    // Least-used phrases first, so the test covers the module before it repeats.
    const candidates = shuffle(ctx.phrases, rng)
      .filter((p) => (uses.get(p.id) ?? 0) < MAX_USES && !usedAs.has(`${p.id}:${kind}`))
      .sort((a, b) => (uses.get(a.id) ?? 0) - (uses.get(b.id) ?? 0));
    for (const phrase of candidates) {
      const draft = BUILDERS[kind](ctx, phrase, rng);
      if (!draft) continue;
      drafts.push(draft);
      // A match spreads over several phrases, so it doesn't use one up.
      if (kind !== "match") uses.set(phrase.id, (uses.get(phrase.id) ?? 0) + 1);
      usedAs.add(`${phrase.id}:${kind}`);
      kindCount.set(kind, (kindCount.get(kind) ?? 0) + 1);
      return true;
    }
    return false;
  };

  // The promises first: two listening (of different kinds), two speaking.
  const listening = shuffle(
    kinds.filter((k) => LISTENING_KINDS.includes(k)),
    rng
  );
  let heard = 0;
  for (const kind of [...listening, ...listening]) {
    if (heard >= 2 || drafts.length >= target) break;
    if (tryKind(kind)) heard++;
  }
  if (kinds.includes("speak")) {
    for (let i = 0; i < 2 && drafts.length < target; i++) tryKind("speak");
  }

  // Then rounds over every kind, lifting the per-kind limit only when the
  // kinds that are left can't fill the test on their own.
  for (let cap = 1; cap <= HARD_CAP && drafts.length < target; cap++) {
    let added = true;
    while (added && drafts.length < target) {
      added = false;
      for (const kind of shuffle(kinds, rng)) {
        if (drafts.length >= target) break;
        if ((kindCount.get(kind) ?? 0) >= cap) continue;
        if (tryKind(kind)) added = true;
      }
    }
  }

  return arrange(drafts, rng).map((draft, index) => ({
    ...draft,
    id: `q${index + 1}-${draft.kind}-${draft.phrase.id}`,
  })) as Exercise[];
}

/** Shuffle, then nudge apart neighbours of the same kind or the same phrase. */
function arrange(drafts: Draft[], rng: Rng): Draft[] {
  const order = shuffle(drafts, rng);
  const clashes = () => {
    let total = 0;
    for (let i = 1; i < order.length; i++) {
      if (order[i - 1].kind === order[i].kind || order[i - 1].phrase.id === order[i].phrase.id) total++;
    }
    return total;
  };
  const swap = (i: number, j: number) => {
    [order[i], order[j]] = [order[j], order[i]];
  };

  let current = clashes();
  for (let pass = 0; pass < 3 && current > 0; pass++) {
    for (let i = 0; i < order.length && current > 0; i++) {
      for (let j = i + 1; j < order.length; j++) {
        swap(i, j);
        const after = clashes();
        if (after < current) current = after;
        else swap(i, j);
      }
    }
  }

  // Open with something to read or hear rather than the microphone — at the
  // cost of a pair of like neighbours if a very small test leaves no choice.
  if (order[0]?.kind === "speak") {
    let best = -1;
    let bestClashes = Infinity;
    for (let j = 1; j < order.length; j++) {
      if (order[j].kind === "speak") continue;
      swap(0, j);
      const after = clashes();
      if (after < bestClashes) [best, bestClashes] = [j, after];
      swap(0, j);
    }
    if (best > 0) swap(0, best);
  }
  return order;
}

// ── Swapping one exercise for another ───────────────────────────────────────

export interface AlternativeOptions extends Capabilities {
  seed: number;
  /** Kinds not to use — typically the kind that was just missed or skipped. */
  avoid?: ExerciseKind[];
  /** Test a different phrase than the original's (e.g. the pair that was mismatched). */
  phraseId?: string;
  /** Mark the result as a second go at the original. */
  retry?: boolean;
}

/**
 * A different exercise on the same phrase: used when a missed exercise comes
 * back for a second go, and when a speaking exercise is skipped. Tries every
 * kind outside `avoid` first, then falls back to any kind the phrase can
 * carry, so it only returns null when the phrase can't be tested at all.
 */
export function alternativeExercise(
  source: TestSource,
  original: Exercise,
  options: AlternativeOptions
): Exercise | null {
  const ctx = makeContext(source);
  const rng = mulberry32((options.seed ^ hash(original.id)) >>> 0);
  const phrase =
    [...ctx.phrases, ...ctx.pool].find((p) => p.id === (options.phraseId ?? original.phrase.id)) ?? original.phrase;
  const avoid = new Set<ExerciseKind>(options.avoid ?? []);
  // Matching tests several phrases at once, so it can't stand in for one.
  const kinds = shuffle(
    allowedKinds(options).filter((kind) => kind !== "match"),
    rng
  );
  const ordered = [
    ...kinds.filter((k) => !avoid.has(k) && k !== original.kind),
    ...kinds.filter((k) => !avoid.has(k) && k === original.kind),
    ...kinds.filter((k) => avoid.has(k) && k !== "speak"),
  ];
  for (const kind of ordered) {
    const draft = BUILDERS[kind](ctx, phrase, rng);
    if (!draft) continue;
    return {
      ...draft,
      id: `${options.retry ? "retry" : "alt"}-${kind}-${original.id}`,
      retryOf: options.retry ? (original.retryOf ?? original.id) : original.retryOf,
    } as Exercise;
  }
  return null;
}

// ── Grading ─────────────────────────────────────────────────────────────────

/** Whether two typed/built strings are the same phrase, ignoring case, accents and punctuation. */
export function samePhrase(a: string, b: string): boolean {
  return normalise(a) === normalise(b);
}

export function isCorrect(exercise: Exercise, answer: Answer): boolean {
  switch (exercise.kind) {
    case "listenChoose":
    case "chooseMeaning":
    case "chooseTarget":
    case "gap":
      return answer.type === "choice" && answer.value === exercise.answer;
    case "build":
    case "listenBuild":
      return answer.type === "tiles" && samePhrase(answer.value.join(" "), exercise.phrase.target);
    case "type":
      return answer.type === "text" && scoreAttempt(exercise.answer, answer.value).score >= TYPE_PASS;
    case "listenType":
      return answer.type === "text" && scoreAttempt(exercise.answer, answer.value).score >= DICTATION_PASS;
    case "speak":
      return answer.type === "speech" && answer.score >= SPEAK_PASS;
    case "match":
      return answer.type === "match" && answer.mismatches <= MATCH_MAX_MISMATCHES;
  }
}

/** The phrases an exercise draws on — one, or several for a match. */
export function phraseIdsOf(exercise: Exercise): string[] {
  return exercise.kind === "match" ? [...new Set(exercise.pairs.map((p) => p.phraseId))] : [exercise.phrase.id];
}
