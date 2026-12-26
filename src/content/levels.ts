import type { LanguageConfig } from "@/lib/types";

export type Level = "A1" | "A2";

export const levels: { id: Level; slug: string; title: string; blurb: string }[] = [
  {
    id: "A1",
    slug: "a1",
    title: "A1 — Beginner",
    blurb:
      "From nothing to handling predictable situations: greetings, numbers, food, directions, plans.",
  },
  {
    id: "A2",
    slug: "a2",
    title: "A2 — Elementary",
    blurb:
      "Daily life without help: the past tense, opinions, work, health, and longer sentences.",
  },
];

/**
 * The whole CEFR ladder, for display: level pickers show every rung so a
 * learner can see where they are and what is coming. Only the bands in
 * `levels` above have routes and material; the rest are "coming soon".
 */
export type CefrLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export const ladder: { id: CefrLevel; slug: string; name: string; blurb: string }[] = [
  { id: "A1", slug: "a1", name: "Beginner", blurb: "Start from zero. Learn everyday words and simple phrases." },
  { id: "A2", slug: "a2", name: "Elementary", blurb: "Handle simple conversations and familiar topics." },
  { id: "B1", slug: "b1", name: "Intermediate", blurb: "Express opinions, tell stories and navigate daily life." },
  { id: "B2", slug: "b2", name: "Upper Intermediate", blurb: "Discuss complex topics with confidence and nuance." },
  { id: "C1", slug: "c1", name: "Advanced", blurb: "Speak fluently on professional and academic subjects." },
  { id: "C2", slug: "c2", name: "Proficient", blurb: "Near-native fluency. Master subtle expression." },
];

export function isCefrLevel(value: unknown): value is CefrLevel {
  return typeof value === "string" && ladder.some((rung) => rung.id === value);
}

export function levelRank(level: CefrLevel): number {
  return ladder.findIndex((rung) => rung.id === level);
}

/** The display name of a rung, e.g. "Beginner". */
export function levelName(level: CefrLevel): string {
  return ladder[levelRank(level)].name;
}

/**
 * Where a learner placed at `placed` should study, given the levels that have
 * material: their own level if it is ready, otherwise the highest ready level
 * below it, otherwise the lowest ready level.
 */
export function studyLevelFor(placed: CefrLevel, ready: Level[]): Level | undefined {
  const sorted = [...ready].sort((a, b) => levelRank(a) - levelRank(b));
  const atOrBelow = sorted.filter((level) => levelRank(level) <= levelRank(placed));
  return atOrBelow.at(-1) ?? sorted[0];
}

export function levelFromSlug(slug: string): Level | undefined {
  return levels.find((level) => level.slug === slug.toLowerCase())?.id;
}

export function levelSlug(level: Level): string {
  return level.toLowerCase();
}

/** Everything in a language filtered to one CEFR band. */
export function contentForLevel(language: LanguageConfig, level: Level) {
  const lessons = language.lessons.filter((lesson) => lesson.level === level);
  const unitIds = new Set(lessons.map((lesson) => lesson.unit));
  return {
    lessons,
    units: language.units.filter((unit) => unitIds.has(unit.id)),
    vocabSets: language.vocabSets.filter((set) => set.level === level),
    grammar: language.grammar.filter((point) => point.level === level),
    sentenceDrills: language.sentenceDrills.filter((drill) => drill.level === level),
  };
}
