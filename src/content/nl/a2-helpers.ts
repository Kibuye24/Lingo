import type { DialogueTurn, Pattern, Phrase } from "@/lib/types";

/**
 * Compact constructors for the A2 lesson files.
 *
 * The A1 files spell every object out; at A2 volume that buries the Dutch under
 * punctuation. These produce exactly the same `Phrase` / `DialogueTurn` shapes.
 */
type Pair = [target: string, en: string];

const pairs = (list: Pair[]) => list.map(([target, en]) => ({ target, en }));

/** A phrase: id, Dutch, English, chunked gloss, pronunciation hint, extras. */
export function p(
  id: string,
  target: string,
  en: string,
  gloss: Pair[],
  say: string,
  extra: Partial<Pick<Phrase, "note" | "pattern" | "register">> = {}
): Phrase {
  return { id, target, en, gloss: pairs(gloss), say, ...extra };
}

/** A swappable-slot pattern. */
export function pat(template: string, templateEn: string, slots: Pair[]): Pattern {
  return { template, templateEn, slots: pairs(slots) };
}

/** A line the learner hears. */
export function them(target: string, en: string): DialogueTurn {
  return { speaker: "them", target, en };
}

/** A line the learner produces, with the cue shown beforehand. */
export function you(target: string, en: string, cue: string): DialogueTurn {
  return { speaker: "you", target, en, cue };
}
