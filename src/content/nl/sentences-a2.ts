import type { SentenceDrill, SentenceSubject } from "@/lib/types";

/**
 * A2 sentence builders — the sentence bracket.
 *
 * At A1 the builder showed the verb ending following the subject. At A2 the
 * thing to feel is the BRACKET: a conjugated verb in second place and the rest
 * of the verb group (infinitive, participle, separable prefix) held back until
 * the very end. Each drill below fixes one kind of bracket.
 *
 * The builder always assembles subject + conjugated verb + remainder, so
 * subordinate clauses (conjugated verb last) cannot be built here; those are
 * drilled through the lesson patterns and the grammar page instead.
 */
const everyone: SentenceSubject[] = [
  { target: "ik", en: "I", person: "ik" },
  { target: "jij", en: "you", person: "jij" },
  { target: "hij", en: "he", person: "hij" },
  { target: "zij", en: "she", person: "hij" },
  { target: "wij", en: "we", person: "wij" },
  { target: "jullie", en: "you (plural)", person: "jullie" },
  { target: "zij", en: "they", person: "zij" },
];

export const sentenceDrillsA2: SentenceDrill[] = [
  {
    id: "ik-moet-werken",
    title: "Ik moet morgen werken",
    titleEn: "Modal verb … infinitive at the end",
    level: "A2",
    icon: "🎛️",
    blurb:
      "The modal verb is conjugated and stays second; the other verb waits at the end. Watch 'hij wil' — no -t.",
    subjects: everyone,
    verbs: [
      { infinitive: "moeten", en: "to need", stem: "moet" },
      { infinitive: "willen", en: "to want", stem: "wil", irregular: { jij: "wilt", hij: "wil" } },
    ],
    objects: [
      { target: "morgen werken", en: "to work tomorrow" },
      { target: "vroeg opstaan", en: "to get up early" },
      { target: "Nederlands leren", en: "to learn Dutch" },
      { target: "een afspraak maken", en: "to make an appointment" },
      { target: "de huisarts bellen", en: "to call the GP" },
      { target: "vanavond thuis blijven", en: "to stay at home tonight" },
    ],
  },
  {
    id: "ik-heb-gewerkt",
    title: "Ik heb gewerkt",
    titleEn: "Perfect tense with hebben",
    level: "A2",
    icon: "✅",
    blurb:
      "'Hebben' changes with the subject; the participle never changes and always closes the sentence.",
    subjects: everyone,
    verbs: [{ infinitive: "hebben", en: "to have", stem: "heb", irregular: { hij: "heeft" } }],
    objects: [
      { target: "gisteren gewerkt", en: "worked yesterday" },
      { target: "een film gezien", en: "seen a film" },
      { target: "lekker gegeten", en: "eaten well" },
      { target: "slecht geslapen", en: "slept badly" },
      { target: "de huisarts gebeld", en: "called the GP" },
      { target: "een brief gekregen", en: "received a letter" },
      { target: "het formulier ingevuld", en: "filled in the form" },
    ],
  },
  {
    id: "ik-ben-gegaan",
    title: "Ik ben gegaan",
    titleEn: "Perfect tense with zijn",
    level: "A2",
    icon: "🚶",
    blurb:
      "Movement and change take 'zijn'. English says 'has gone'; Dutch says 'is gone' — the English line below is word-for-word on purpose.",
    subjects: everyone,
    verbs: [
      {
        infinitive: "zijn",
        en: "to be",
        stem: "ben",
        irregular: { jij: "bent", hij: "is", wij: "zijn", jullie: "zijn", zij: "zijn" },
      },
    ],
    objects: [
      { target: "naar huis gegaan", en: "gone home" },
      { target: "thuis gebleven", en: "stayed at home" },
      { target: "te laat gekomen", en: "come too late" },
      { target: "vroeg opgestaan", en: "got up early" },
      { target: "naar het werk gefietst", en: "cycled to work" },
      { target: "vorig jaar verhuisd", en: "moved house last year" },
    ],
  },
  {
    id: "ik-ga-mee",
    title: "Ik ga vanavond mee",
    titleEn: "Separable verbs: prefix at the end",
    level: "A2",
    icon: "✂️",
    blurb:
      "Meegaan, meekomen, meedoen, meeëten. The verb part is conjugated in second place and 'mee' is sent to the end.",
    subjects: everyone,
    verbs: [
      {
        infinitive: "meegaan",
        en: "to go along",
        stem: "ga",
        irregular: { jij: "gaat", hij: "gaat", wij: "gaan", jullie: "gaan", zij: "gaan" },
      },
      {
        infinitive: "meekomen",
        en: "to come along",
        stem: "kom",
        irregular: { wij: "komen", jullie: "komen", zij: "komen" },
      },
      {
        infinitive: "meedoen",
        en: "to join in",
        stem: "doe",
        irregular: { wij: "doen", jullie: "doen", zij: "doen" },
      },
      {
        infinitive: "meeëten",
        en: "to eat with us",
        stem: "eet",
        irregular: { wij: "eten", jullie: "eten", zij: "eten" },
      },
    ],
    objects: [
      { target: "vanavond mee", en: "tonight" },
      { target: "morgen mee", en: "tomorrow" },
      { target: "graag mee", en: "gladly" },
      { target: "ook mee", en: "too" },
      { target: "zaterdag niet mee", en: "not on Saturday" },
    ],
  },
  {
    id: "morgen-werk-ik",
    title: "Morgen werk ik thuis",
    titleEn: "Inversion: something else first, verb still second",
    level: "A2",
    icon: "🔄",
    blurb:
      "Pick an opener instead of a subject. The verb refuses to leave second place, so 'ik' has to move behind it. The English line is word-for-word, to show the Dutch order.",
    subjects: [
      { target: "morgen", en: "tomorrow", person: "ik" },
      { target: "vandaag", en: "today", person: "ik" },
      { target: "daarna", en: "after that", person: "ik" },
      { target: "soms", en: "sometimes", person: "ik" },
      { target: "in het weekend", en: "at the weekend", person: "ik" },
      { target: "misschien", en: "maybe", person: "ik" },
    ],
    verbs: [
      { infinitive: "werken", en: "to work", stem: "werk" },
      { infinitive: "blijven", en: "to stay", stem: "blijf" },
      { infinitive: "eten", en: "to eat", stem: "eet" },
      { infinitive: "slapen", en: "to sleep", stem: "slaap" },
    ],
    objects: [
      { target: "ik thuis", en: "I at home" },
      { target: "ik bij een vriendin", en: "I at a friend's" },
      { target: "ik in de stad", en: "I in town" },
      { target: "ik niet thuis", en: "I not at home" },
    ],
  },
];
