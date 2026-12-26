import type { LanguageConfig } from "@/lib/types";
import { lessons as coreLessons } from "./lessons";
import { lessonsA1 } from "./lessons-a1";
import { lessonsA2Part1 } from "./lessons-a2-1";
import { lessonsA2Part2 } from "./lessons-a2-2";
import { lessonsA2Part3 } from "./lessons-a2-3";
import { units } from "./units";
import { soundDrills } from "./sounds";
import { soundDrillsA2 } from "./sounds-a2";
import { vocabSets } from "./vocab";
import { vocabSetsA2 } from "./vocab-a2";
import { grammar } from "./grammar";
import { grammarA2 } from "./grammar-a2";
import { sentenceDrills } from "./sentences";
import { sentenceDrillsA2 } from "./sentences-a2";
import { verbs } from "./verbs";
import { verbsA2 } from "./verbs-a2";
import { lexicon as lexiconA1 } from "./lexicon";
import { lexiconA2 } from "./lexicon-a2";
import { generatedLexicon } from "./lexicon.generated";
import { mergeLexicon } from "../mergeLexicon";

/** Hand-written entries: the A1 core plus the A2 additions. */
const lexicon = [...lexiconA1, ...lexiconA2];

export const dutch: LanguageConfig = {
  code: "nl",
  name: "Nederlands",
  nameEn: "Dutch",
  locale: "nl-NL",
  articles: ["de", "het"],
  indefiniteArticles: ["een"],
  blurb:
    "Direct, guttural, and closer to English than it sounds. The hard parts are the g, the vowels, and remembering whether a word is de or het.",
  flag: "🇳🇱",
  units,
  lessons: [
    ...coreLessons,
    ...lessonsA1,
    ...lessonsA2Part1,
    ...lessonsA2Part2,
    ...lessonsA2Part3,
  ],
  soundDrills: [...soundDrills, ...soundDrillsA2],
  vocabSets: [...vocabSets, ...vocabSetsA2],
  grammar: [...grammar, ...grammarA2],
  sentenceDrills: [...sentenceDrills, ...sentenceDrillsA2],
  verbs: [...verbs, ...verbsA2],
  lexicon: mergeLexicon(lexicon, generatedLexicon),
  curatedLexicon: lexicon,
  ui: {
    lessons: "Lessen",
    sounds: "Klanken",
    review: "Herhaling",
    conversation: "Gesprek",
    listen: "Luister",
    slow: "Langzaam",
    sayIt: "Zeg het",
    listening: "Luisteren… tik om te stoppen",
    begin: "Beginnen",
    next: "Volgende",
    back: "Terug",
    done: "Klaar",
    wellDone: "Goed gedaan!",
    allLessons: "Alle lessen",
    phraseCounter: "Zin {n} van {total}",
    sayThisIn: "Zeg dit in het Nederlands",
    dontKnow: "Ik weet het niet — laat zien",
    nothingDue: "Niets te herhalen",
    situation: "Situatie",
    freeChat: "Vrij gesprek — anything goes",
    speakReplies: "Spreek antwoorden uit",
    send: "Stuur",
    inputPlaceholder: "Typ of spreek in het Nederlands…",
    translate: "Vertaal",
    hide: "Verberg",
  },
};
