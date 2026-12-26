import type { LexiconEntry, PartOfSpeech } from "@/lib/types";

/**
 * Constructors for the hand-written French lexicon.
 *
 * Every entry is still written by hand — lemma, part of speech, gender,
 * meaning — but the fully predictable surface forms (regular plurals, regular
 * feminines, the endings of regular conjugations) are derived here instead of
 * being typed out several hundred times, which is where typos would creep in.
 * Anything irregular is spelled out in the data.
 *
 * Tables are one entry per line, fields separated by `|`.
 */

const rows = (table: string): string[][] =>
  table
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => line.split("|").map((field) => field.trim()));

const list = (field: string | undefined): string[] =>
  field ? field.split(",").map((item) => item.trim()).filter(Boolean) : [];

const unique = (forms: string[], lemma: string): string[] => [...new Set(forms)].filter((form) => form && form !== lemma);

// ── Nouns ───────────────────────────────────────────────────────────────────

/** Regular plural: +s; -s/-x/-z unchanged; -eau/-eu +x (but bleus, pneus); -al → -aux. */
function pluralOf(word: string): string {
  if (/[sxz]$/.test(word)) return word;
  if (word === "bleu" || word === "pneu") return `${word}s`;
  if (/(eau|eu)$/.test(word)) return `${word}x`;
  if (/al$/.test(word)) return `${word.slice(0, -2)}aux`;
  return `${word}s`;
}

/**
 * `lemma | m/f | english | plural? | extra forms?`
 * The plural is derived when regular; write it out when it is not (œil | yeux).
 * `-` as the plural means the noun has none worth listing.
 */
export function nouns(table: string): LexiconEntry[] {
  return rows(table).map(([lemma, gender, en, plural, extra]) => {
    const entry: LexiconEntry = {
      lemma,
      pos: "noun",
      article: gender === "f" ? "la" : "le",
      en,
      source: "curated",
    };
    const pl = plural === "-" ? undefined : plural || pluralOf(lemma);
    if (pl && pl !== lemma) entry.plural = pl;
    const forms = unique(list(extra), lemma);
    if (forms.length) entry.forms = forms;
    return entry;
  });
}

// ── Adjectives ──────────────────────────────────────────────────────────────

/**
 * `lemma | english | feminine? | extra forms?`
 * Feminine defaults to lemma + e (or the lemma itself if it already ends in
 * -e); plurals of both genders are derived. `=` as the feminine means the
 * adjective is invariable.
 */
export function adjectives(table: string): LexiconEntry[] {
  return rows(table).map(([lemma, en, feminine, extra]) => {
    let forms: string[];
    if (feminine === "=") {
      forms = list(extra);
    } else {
      const fem = feminine || (lemma.endsWith("e") ? lemma : `${lemma}e`);
      forms = [fem, pluralOf(lemma), `${fem}s`, ...list(extra)];
    }
    const entry: LexiconEntry = { lemma, pos: "adj", en, source: "curated" };
    const all = unique(forms, lemma);
    if (all.length) entry.forms = all;
    return entry;
  });
}

// ── Verbs ───────────────────────────────────────────────────────────────────

const IMPARFAIT = ["ais", "ait", "ions", "iez", "aient"];
const FUTUR = ["ai", "as", "a", "ons", "ez", "ont"];
const CONDITIONNEL = ["ais", "ait", "ions", "iez", "aient"];

/** Agreement forms of a past participle: -e, -s, -es (a final -s is not doubled). */
function participleForms(participle: string): string[] {
  if (participle.endsWith("s")) return [`${participle}e`, `${participle}es`];
  return [`${participle}e`, `${participle}s`, `${participle}es`];
}

function tenses(imparfaitStem: string, softStem: string, futureStem: string): string[] {
  return [
    // nous/vous keep the plain stem (mangions); the others need the softened one (mangeais).
    ...IMPARFAIT.map((ending) => `${ending.startsWith("i") ? imparfaitStem : softStem}${ending}`),
    ...FUTUR.map((ending) => `${futureStem}${ending}`),
    ...CONDITIONNEL.map((ending) => `${futureStem}${ending}`),
  ];
}

/**
 * Regular -er verbs: `infinitive | english | strong stem? | future stem? | extra forms?`
 *
 * Derives present, imparfait, futur, conditionnel and the participle. Handles
 * the spelling rule for -ger / -cer (mangeons, commençons). The optional
 * "strong stem" is for verbs whose stem changes when the ending is silent
 * (acheter → achèt-, appeler → appell-, payer → pai-); the future stem then
 * defaults to strong stem + er (achèter-, appeller-) unless given.
 */
export function erVerbs(table: string): LexiconEntry[] {
  return rows(table).map(([infinitive, en, strong, future, extra]) => {
    const stem = infinitive.slice(0, -2);
    const soft = stem.endsWith("g") ? `${stem}e` : stem.endsWith("c") ? `${stem.slice(0, -1)}ç` : stem;
    const strongStem = strong || stem;
    const futureStem = future || (strong ? `${strong}er` : infinitive);
    const participle = `${stem}é`;
    const forms = [
      `${strongStem}e`,
      `${strongStem}es`,
      `${soft}ons`,
      `${stem}ez`,
      `${strongStem}ent`,
      ...tenses(stem, soft, futureStem),
      ...participleForms(participle),
      ...list(extra),
    ];
    return { lemma: infinitive, pos: "verb", en, participle, forms: unique(forms, infinitive), source: "curated" };
  });
}

/**
 * Every other verb:
 * `infinitive | english | participle | six present forms | imparfait stem | future stem | extra forms? | flags?`
 *
 * The present is always written out in full (je tu il nous vous ils, space
 * separated); only the imparfait, futur and conditionnel endings — which are
 * the same for every French verb — are derived from the two stems.
 */
export function verbs(table: string): LexiconEntry[] {
  return rows(table).map(([infinitive, en, participle, present, imparfaitStem, futureStem, extra, flags]) => {
    const forms = [
      ...present.split(" ").filter(Boolean),
      ...(imparfaitStem ? tenses(imparfaitStem, imparfaitStem, futureStem) : []),
      // "été" never agrees; participles in -û (dû) are listed by hand.
      ...(participle !== "été" && /[éiust]$/.test(participle) ? participleForms(participle) : []),
      ...list(extra),
    ];
    const entry: LexiconEntry = {
      lemma: infinitive,
      pos: "verb",
      en,
      participle,
      forms: unique(forms, infinitive),
      source: "curated",
    };
    const flagList = list(flags);
    if (flagList.length) entry.flags = flagList;
    return entry;
  });
}

// ── Everything else ─────────────────────────────────────────────────────────

/** `lemma | part of speech | english | extra forms? | flags?` */
export function words(table: string): LexiconEntry[] {
  return rows(table).map(([lemma, pos, en, extra, flags]) => {
    const entry: LexiconEntry = { lemma, pos: pos as PartOfSpeech, en, source: "curated" };
    const forms = unique(list(extra), lemma);
    if (forms.length) entry.forms = forms;
    const flagList = list(flags);
    if (flagList.length) entry.flags = flagList;
    return entry;
  });
}
