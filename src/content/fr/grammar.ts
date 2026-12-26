import type { GrammarPoint } from "@/lib/types";
import { grammarA1 } from "./grammar-a1";
import { grammarA2 } from "./grammar-a2";

/**
 * Explicit grammar.
 *
 * The lessons are phrase-first, but French has a lot you simply have to be
 * told: gender, the silent endings of conjugation, which past tense, where the
 * little pronouns go. The verb pages of the app model Dutch conjugation, so
 * the French conjugation tables live here.
 */
export const grammar: GrammarPoint[] = [...grammarA1, ...grammarA2];
