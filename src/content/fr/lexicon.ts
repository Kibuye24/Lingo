import type { LexiconEntry } from "@/lib/types";
import { words } from "./lexicon-build";
import { verbLexicon } from "./lexicon-verbs";
import { nounLexicon } from "./lexicon-nouns";
import { adjectiveLexicon } from "./lexicon-adjectives";

/**
 * Curated French lexicon, A1–A2.
 *
 * Same contract as the Dutch one: `article` carries le/la here where it carries
 * de/het there, so the validator and the dictionary UI need no per-language
 * special-casing.
 *
 * Elision: the validator splits an elided clitic from the word it leans on
 * ("j'habite" → "j'" + "habite"), so each clitic is listed once as a form of
 * its full word (je → j', le → l', de → d' …) and the word after it is checked
 * like any other.
 *
 * This file holds the function words and everything that is not a noun, verb
 * or adjective; those live in `lexicon-nouns.ts`, `lexicon-verbs.ts` and
 * `lexicon-adjectives.ts`.
 */
const functionWords = words(`
  # ── Articles and determiners ──
  le | det | the (masculine) | l'
  la | det | the (feminine)
  les | det | the (plural)
  un | det | a / one (masculine)
  une | det | a / one (feminine)
  des | det | some (plural of un/une); of the (de + les)
  du | det | some (masculine); of the (de + le)
  ce | det | this / that; it (c'est) | cet, cette, ces, c'
  mon | det | my | ma, mes
  ton | det | your (informal) | ta, tes
  son | det | his / her / its | sa, ses
  notre | det | our | nos
  votre | det | your (formal or plural) | vos
  leur | det | their; to them | leurs
  quel | det | which / what | quelle, quels, quelles
  quelque | det | some | quelques
  tout | det | all / every; everything | toute, tous, toutes
  chaque | det | each / every

  # ── Pronouns ──
  je | pron | I | j'
  tu | pron | you (informal)
  il | pron | he / it
  elle | pron | she / it; her (stressed)
  on | pron | we / one / people
  nous | pron | we / us
  vous | pron | you (formal or plural)
  ils | pron | they (masculine or mixed)
  elles | pron | they (feminine)
  me | pron | me / myself | m'
  te | pron | you / yourself (informal) | t'
  se | pron | himself / herself / themselves / each other | s'
  lui | pron | him (stressed); to him / to her
  eux | pron | them (stressed)
  moi | pron | me (stressed)
  toi | pron | you (stressed, informal)
  y | pron | there
  en | pron | some / of it / of them
  ça | pron | that / it
  qui | pron | who / which (subject)
  que | pron | what; that / which (object); than | qu'
  quoi | pron | what (stressed)
  où | pron | where
  rien | pron | nothing
  quelqu'un | pron | someone

  # ── Prepositions ──
  de | prep | of / from | d'
  à | prep | to / at / in
  au | prep | to the / at the (à + le)
  aux | prep | to the / at the (à + les)
  en | prep | in / to / by
  dans | prep | in / inside
  sur | prep | on
  sous | prep | under
  devant | prep | in front of
  derrière | prep | behind
  entre | prep | between
  chez | prep | at the home / business of
  avec | prep | with
  sans | prep | without
  pour | prep | for / in order to
  par | prep | by / per
  contre | prep | against
  vers | prep | around / towards
  depuis | prep | since / for
  pendant | prep | during / for
  avant | prep | before
  après | prep | after / afterwards
  près | prep | near (près de)
  comme | prep | as / like
  jusque | prep | until / as far as | jusqu'
  voici | prep | here is
  voilà | prep | there is / there you go

  # ── Conjunctions ──
  et | conj | and
  ou | conj | or
  mais | conj | but
  parce | conj | because (in "parce que")
  si | conj | if
  quand | conj | when
  alors | conj | so / then
  donc | conj | so / therefore
  puis | conj | then
  sinon | conj | otherwise

  # ── Adverbs ──
  ne | adv | not (first half of ne … pas) | n'
  pas | adv | not (second half of ne … pas)
  plus | adv | more; (ne … plus) no longer
  moins | adv | less; minus
  aussi | adv | also; as
  très | adv | very
  trop | adv | too / too much
  assez | adv | enough / quite
  beaucoup | adv | a lot
  peu | adv | little
  bien | adv | well
  mieux | adv | better
  mal | adv | badly
  vraiment | adv | really
  seulement | adv | only
  surtout | adv | especially
  plutôt | adv | rather
  ensemble | adv | together
  ici | adv | here
  là | adv | there
  bas | adv | low (in "là-bas": over there)
  loin | adv | far
  droit | adv | straight (in "tout droit")
  comment | adv | how
  pourquoi | adv | why
  combien | adv | how much / how many
  aujourd'hui | adv | today
  demain | adv | tomorrow
  hier | adv | yesterday
  maintenant | adv | now
  bientôt | adv | soon
  tôt | adv | early
  tard | adv | late
  déjà | adv | already
  encore | adv | again / still
  toujours | adv | always
  souvent | adv | often
  parfois | adv | sometimes
  jamais | adv | never
  longtemps | adv | a long time
  ensuite | adv | then / next
  abord | adv | first (only in "d'abord") | | bound
  finalement | adv | finally
  enfin | adv | at last
  lentement | adv | slowly
  exprès | adv | on purpose
  peut-être | adv | maybe

  # ── Interjections and set words ──
  oui | interj | yes
  non | interj | no
  bonjour | interj | hello / good morning
  bonsoir | interj | good evening
  salut | interj | hi / bye (informal)
  merci | interj | thank you
  pardon | interj | sorry / excuse me
  allô | interj | hello (on the phone only)
  ah | interj | ah
  oh | interj | oh
  bienvenue | interj | welcome
  dommage | interj | what a shame
  félicitations | interj | congratulations
  promis | interj | promise!
  monsieur | interj | sir / Mr
  madame | interj | madam / Mrs
  docteur | interj | doctor (form of address)

  # ── Numbers ──
  zéro | num | zero
  deux | num | two
  trois | num | three
  quatre | num | four
  cinq | num | five
  six | num | six
  sept | num | seven
  huit | num | eight
  neuf | num | nine
  dix | num | ten
  onze | num | eleven
  douze | num | twelve
  treize | num | thirteen
  quatorze | num | fourteen
  quinze | num | fifteen
  seize | num | sixteen
  vingt | num | twenty | vingts
  trente | num | thirty
  quarante | num | forty
  cinquante | num | fifty
  soixante | num | sixty
  cent | num | hundred | cents
  mille | num | thousand

  # ── Proper nouns ──
  josh | name | Josh
  claire | name | Claire
  paul | name | Paul
  martin | name | Martin
  paris | name | Paris
  lyon | name | Lyon
  marseille | name | Marseille
  londres | name | London
  madrid | name | Madrid
  angleterre | name | England
  france | name | France
  espagne | name | Spain
  italie | name | Italy
  ouganda | name | Uganda
  canada | name | Canada
  asie | name | Asia
  états | name | States (in États-Unis) | états-unis, unis
`);

export const lexicon: LexiconEntry[] = [
  ...functionWords,
  ...verbLexicon,
  ...nounLexicon,
  ...adjectiveLexicon,
];
