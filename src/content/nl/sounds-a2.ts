import type { SoundDrill } from "@/lib/types";

/**
 * A2 sound drills. The A1 set covers the individual hard sounds; these cover
 * what trips people up once the words get longer — clusters, weak endings and
 * the consonants that change at the end of a word.
 */
export const soundDrillsA2: SoundDrill[] = [
  {
    id: "sch",
    symbol: "sch",
    name: "s + scraped g",
    how: "Say 's', then go straight into the scraped Dutch 'g' — two separate sounds, s-kh. Practise them slowly apart, then close the gap. At the end of a word (-isch) it is just 's'.",
    trap: "Saying English 'sh' (as in 'shoe') or 'sk' (as in 'school'). Dutch 'school' is s-khoal.",
    words: [
      { target: "school", en: "school" },
      { target: "schrijven", en: "to write" },
      { target: "schoonmaken", en: "to clean" },
      { target: "misschien", en: "maybe" },
      { target: "geschiedenis", en: "history" },
      { target: "beterschap", en: "get well soon" },
    ],
    tongueTwister: "Misschien schrijft de school over geschiedenis.",
  },
  {
    id: "ig-lijk",
    symbol: "-ig / -lijk",
    name: "The weak endings",
    how: "These endings are never stressed and their vowel collapses to 'uh': -ig is 'ukh', -lijk is 'luk'. So 'aardig' is AAR-dukh and 'vrolijk' is VROA-luk.",
    trap: "Reading the spelling: 'ig' as in 'big', or 'lijk' with the full ij sound of 'tijd'. The full ij is only heard where the syllable is stressed, as in 'gelijk'.",
    words: [
      { target: "aardig", en: "nice / kind" },
      { target: "gezellig", en: "cosy / fun" },
      { target: "rustig", en: "calm" },
      { target: "vrolijk", en: "cheerful" },
      { target: "eerlijk", en: "honest" },
      { target: "natuurlijk", en: "of course" },
      { target: "moeilijk", en: "difficult" },
    ],
    tongueTwister: "Natuurlijk is het gezellig en rustig.",
  },
  {
    id: "eind-d",
    symbol: "-d / -b",
    name: "Hard endings",
    how: "At the end of a word, d is pronounced t and b is pronounced p. 'Hond' is said 'hont', 'heb' is said 'hep'. The spelling keeps the d or b because it returns in longer forms: honden, hebben.",
    trap: "Voicing the last consonant as English does in 'bed' or 'cab'. It is what makes participles like 'gebeld' and 'gewoond' end in a clear t sound.",
    words: [
      { target: "hond", en: "dog" },
      { target: "goed", en: "good" },
      { target: "tijd", en: "time" },
      { target: "gebeld", en: "called" },
      { target: "verhuisd", en: "moved house" },
      { target: "heb", en: "have" },
      { target: "avond", en: "evening" },
    ],
    tongueTwister: "Ik heb vanavond geen tijd voor de hond.",
  },
  {
    id: "ou-au",
    symbol: "ou / au",
    name: "Two spellings of 'ow'",
    how: "Start with an open 'ah' and glide to 'oo', close to English 'now' but with rounder lips at the end. 'ou' and 'au' sound exactly the same.",
    trap: "Reading 'ou' as in English 'you' or 'soup'. 'Zou' rhymes with 'now', not with 'zoo'.",
    words: [
      { target: "zou", en: "would" },
      { target: "koud", en: "cold" },
      { target: "oud", en: "old" },
      { target: "vrouw", en: "woman" },
      { target: "blauw", en: "blue" },
      { target: "pauze", en: "break" },
      { target: "verkouden", en: "having a cold" },
    ],
    tongueTwister: "De oude vrouw zou het koud hebben.",
  },
  {
    id: "en-uitgang",
    symbol: "-en",
    name: "The swallowed n",
    how: "In everyday speech the n of the ending -en is dropped: 'werken' is VER-kuh, 'gegeten' is ghuh-GHAY-tuh. What is left is a short neutral 'uh'.",
    trap: "Pronouncing a full, clear 'en' on every infinitive, plural and participle. It is not wrong, but it sounds like reading aloud — and it makes real speech harder to recognise.",
    words: [
      { target: "werken", en: "to work" },
      { target: "boeken", en: "books / to book" },
      { target: "gegeten", en: "eaten" },
      { target: "gekomen", en: "come" },
      { target: "mensen", en: "people" },
      { target: "buren", en: "neighbours" },
    ],
    tongueTwister: "De buren hebben met tien mensen gegeten.",
  },
];
