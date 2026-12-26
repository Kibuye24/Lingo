import type { LexiconEntry } from "@/lib/types";
import { adjectives } from "./lexicon-build";

/**
 * Adjectives. Columns: masculine | english | feminine | extra forms.
 * The feminine is written out whenever it is not simply masculine + e;
 * `=` marks an adjective that never changes.
 */
export const adjectiveLexicon: LexiconEntry[] = adjectives(`
  # ── Size, age, quality ──
  bon | good | bonne
  mauvais | bad
  meilleur | better
  petit | small / short
  grand | big / tall
  long | long | longue
  beau | beautiful / fine | belle | bel
  joli | pretty
  jeune | young
  vieux | old | vieille | vieil
  âgé | elderly
  nouveau | new | nouvelle | nouvel
  premier | first | première
  deuxième | second
  troisième | third
  dernier | last | dernière
  prochain | next
  suivant | following / next
  autre | other
  seul | alone / only
  même | same
  demi | half
  cher | expensive; dear | chère
  libre | free
  possible | possible
  simple | simple; (aller simple) single ticket
  double | double
  direct | direct
  complet | full | complète
  compris | included | comprise
  parfait | perfect
  super | great | =
  génial | great / brilliant
  excellent | excellent
  magnifique | magnificent
  agréable | pleasant
  calme | quiet / calm
  lent | slow
  grave | serious
  urgent | urgent
  spécial | special
  vrai | true
  sûr | sure
  prêt | ready
  facile | easy
  difficile | difficult
  important | important
  intéressant | interesting
  préféré | favourite
  quotidien | daily | quotidienne
  partiel | partial | partielle
  plein | full
  postal | postal
  policier | detective (novel, film) | policière

  # ── Weather and temperature ──
  chaud | hot / warm
  froid | cold
  doux | mild / soft | douce

  # ── People ──
  sympa | nice (informal) | sympa | sympas
  gentil | kind | gentille
  drôle | funny
  timide | shy
  intelligent | intelligent
  sérieux | serious | sérieuse
  généreux | generous | généreuse
  patient | patient
  têtu | stubborn
  paresseux | lazy | paresseuse
  content | happy / pleased
  heureux | happy | heureuse
  triste | sad
  fatigué | tired
  malade | ill
  stressé | stressed
  désolé | sorry
  enchanté | delighted / pleased to meet you
  occupé | busy
  allergique | allergic
  végétarien | vegetarian | végétarienne
  cassé | broken
  annulé | cancelled

  # ── Nationalities ──
  français | French
  anglais | English
  américain | American
  canadien | Canadian | canadienne
  espagnol | Spanish
  italien | Italian | italienne
  allemand | German

  # ── Colours ──
  blanc | white | blanche
  noir | black / dark
  gris | grey
  rouge | red
  bleu | blue
  vert | green
  jaune | yellow
  orange | orange | =
  rose | pink
  marron | brown | =
  brun | brown (hair)
  blond | blond
`);
