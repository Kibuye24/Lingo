import type { LanguageConfig } from "@/lib/types";
import { units } from "./units";
import { lessonsA1Part1 } from "./lessons-a1-1";
import { lessonsA1Part2 } from "./lessons-a1-2";
import { lessonsA1Part3 } from "./lessons-a1-3";
import { soundDrills } from "./sounds";
import { vocabSets } from "./vocab";
import { grammar } from "./grammar";
import { lexicon } from "./lexicon";
import { generatedLexicon } from "./lexicon.generated";
import { mergeLexicon } from "../mergeLexicon";

export const spanish: LanguageConfig = {
  code: "es",
  name: "Español",
  nameEn: "Spanish",
  // es-ES is the Spanish voice every platform ships. The course itself is
  // region-neutral (tú / usted / ustedes, pan-Hispanic vocabulary), so this
  // only decides which accent the device voice and recogniser default to.
  locale: "es-ES",
  articles: ["el", "la"],
  indefiniteArticles: ["un", "una", "unos", "unas"],
  blurb:
    "Spelled the way it sounds and spoken fast. The work is in the verb endings, two words for 'to be', and remembering that every noun has a gender.",
  flag: "🇪🇸",
  units,
  lessons: [...lessonsA1Part1, ...lessonsA1Part2, ...lessonsA1Part3],
  soundDrills,
  vocabSets,
  grammar,
  // The sentence builder and the verb pages conjugate with Dutch rules
  // (stem + t, hebben / zijn, zullen) and a Dutch `Person` type, so they cannot
  // show Spanish correctly. Spanish verb tables live in `grammar.ts` instead.
  sentenceDrills: [],
  verbs: [],
  lexicon: mergeLexicon(lexicon, generatedLexicon),
  curatedLexicon: lexicon,
  ui: {
    lessons: "Lecciones",
    sounds: "Sonidos",
    review: "Repaso",
    conversation: "Conversación",
    listen: "Escuchar",
    slow: "Despacio",
    sayIt: "Dilo",
    listening: "Escuchando… toca para parar",
    begin: "Empezar",
    next: "Siguiente",
    back: "Atrás",
    done: "Listo",
    wellDone: "¡Muy bien!",
    allLessons: "Todas las lecciones",
    phraseCounter: "Frase {n} de {total}",
    sayThisIn: "Di esto en español",
    dontKnow: "No lo sé — muéstramelo",
    nothingDue: "Nada que repasar",
    situation: "Situación",
    freeChat: "Conversación libre — anything goes",
    speakReplies: "Leer las respuestas en voz alta",
    send: "Enviar",
    inputPlaceholder: "Escribe o habla en español…",
    translate: "Traducir",
    hide: "Ocultar",
  },
};
