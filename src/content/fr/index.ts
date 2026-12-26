import type { LanguageConfig } from "@/lib/types";
import { lessons as coreLessons } from "./lessons";
import { lessonsA1Part1 } from "./lessons-a1-1";
import { lessonsA1Part2 } from "./lessons-a1-2";
import { lessonsA1Part3 } from "./lessons-a1-3";
import { lessonsA2Part1 } from "./lessons-a2-1";
import { lessonsA2Part2 } from "./lessons-a2-2";
import { lessonsA2Part3 } from "./lessons-a2-3";
import { units } from "./units";
import { soundDrills } from "./sounds";
import { vocabSets } from "./vocab";
import { grammar } from "./grammar";
import { lexicon } from "./lexicon";
import { generatedLexicon } from "./lexicon.generated";
import { mergeLexicon } from "../mergeLexicon";

export const french: LanguageConfig = {
  code: "fr",
  name: "Français",
  nameEn: "French",
  locale: "fr-FR",
  articles: ["le", "la"],
  indefiniteArticles: ["un", "une", "des"],
  blurb:
    "Written long, spoken short. The work is in the nasal vowels, the r, and learning which letters you are supposed to ignore.",
  flag: "🇫🇷",
  units,
  lessons: [
    ...coreLessons,
    ...lessonsA1Part1,
    ...lessonsA1Part2,
    ...lessonsA1Part3,
    ...lessonsA2Part1,
    ...lessonsA2Part2,
    ...lessonsA2Part3,
  ],
  soundDrills,
  vocabSets,
  grammar,
  // The sentence builder and the verb pages conjugate with Dutch rules
  // (`lib/conjugate.ts`: stem + t, hebben/zijn, zullen) and label the six
  // persons ik/jij/hij…, so French data cannot be expressed in `SentenceDrill`
  // or `VerbEntry` without being wrong on screen. French conjugation is taught
  // through the tables in `grammar.ts` until those types grow a French shape.
  sentenceDrills: [],
  verbs: [],
  lexicon: mergeLexicon(lexicon, generatedLexicon),
  curatedLexicon: lexicon,
  ui: {
    lessons: "Leçons",
    sounds: "Sons",
    review: "Révision",
    conversation: "Conversation",
    listen: "Écouter",
    slow: "Lentement",
    sayIt: "Dis-le",
    listening: "J'écoute… touchez pour arrêter",
    begin: "Commencer",
    next: "Suivant",
    back: "Retour",
    done: "Terminé",
    wellDone: "Bravo !",
    allLessons: "Toutes les leçons",
    phraseCounter: "Phrase {n} sur {total}",
    sayThisIn: "Dites ceci en français",
    dontKnow: "Je ne sais pas — montrez-moi",
    nothingDue: "Rien à réviser",
    situation: "Situation",
    freeChat: "Conversation libre — anything goes",
    speakReplies: "Lire les réponses à voix haute",
    send: "Envoyer",
    inputPlaceholder: "Écrivez ou parlez en français…",
    translate: "Traduire",
    hide: "Masquer",
  },
};
