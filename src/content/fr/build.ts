import type { DialogueTurn, Gloss, Pattern, Phrase } from "@/lib/types";

/**
 * Small constructors for lesson data, so a lesson file reads as content rather
 * than as brackets. They only build the plain `Phrase` / `DialogueTurn` shapes
 * from `@/lib/types` — nothing here is French-specific logic.
 */

/** `"je|I; m'appelle|call myself"` → gloss parts. */
export function gl(spec: string): Gloss[] {
  return spec.split(";").map((part) => {
    const cut = part.indexOf("|");
    return { target: part.slice(0, cut).trim(), en: part.slice(cut + 1).trim() };
  });
}

type PhraseExtras = Pick<Phrase, "register" | "say" | "note" | "pattern">;

export function ph(id: string, target: string, en: string, gloss: string, extras: PhraseExtras = {}): Phrase {
  return { id, target, en, gloss: gl(gloss), ...extras };
}

/** A swappable-slot pattern; slots are `[target, en]` pairs. */
export function pat(template: string, templateEn: string, slots: [string, string][]): Pattern {
  return { template, templateEn, slots: slots.map(([target, en]) => ({ target, en })) };
}

export const them = (target: string, en: string): DialogueTurn => ({ speaker: "them", target, en });

export const you = (target: string, en: string, cue: string): DialogueTurn => ({
  speaker: "you",
  target,
  en,
  cue,
});
