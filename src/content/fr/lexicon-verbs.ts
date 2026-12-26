import type { LexiconEntry } from "@/lib/types";
import { erVerbs, verbs, words } from "./lexicon-build";

/**
 * Verbs. Reflexive verbs are listed under the plain infinitive (lever, not
 * "se lever"): the validator sees "je me lève" as je + me + lève, and the
 * reflexive meaning is given in the gloss.
 */

/** Regular -er verbs. Columns: infinitive | english | strong stem | future stem | extra forms */
const regularEr = erVerbs(`
  parler | to speak
  habiter | to live / reside
  regarder | to watch / look at
  aimer | to like / love
  adorer | to love / adore
  détester | to hate
  chercher | to look for; (venir chercher) to pick up
  trouver | to find; (se retrouver) to meet up
  retrouver | to find again; (se retrouver) to meet up
  tourner | to turn
  travailler | to work
  manger | to eat
  commencer | to begin / start
  changer | to change
  déjeuner | to have lunch
  dîner | to have dinner
  rentrer | to go / come home
  rester | to stay; (il reste) there is … left
  arriver | to arrive
  entrer | to go in
  monter | to go up
  tomber | to fall
  visiter | to visit (a place)
  porter | to wear / carry
  coûter | to cost
  désirer | to wish / desire
  emporter | to take away
  excuser | to excuse
  coucher | to put to bed; (se coucher) to go to bed
  marcher | to walk; (of a machine) to work
  passer | to pass / spend (time); (se passer) to happen
  tousser | to cough
  reposer | to put down; (se reposer) to rest
  occuper | to occupy; (s'occuper de) to deal with / look after
  utiliser | to use
  donner | to give
  aider | to help
  écouter | to listen to
  jouer | to play
  intéresser | to interest; (s'intéresser à) to be interested in
  énerver | to annoy
  manquer | to be missed / lacking
  rater | to miss / fail
  annuler | to cancel
  durer | to last
  réserver | to book / reserve
  penser | to think
  signer | to sign
  retirer | to withdraw
  laisser | to leave / let
  quitter | to leave; (ne quittez pas) hold the line
  vérifier | to check
  expliquer | to explain
  commander | to order
  fonctionner | to work / function
  casser | to break
  fermer | to close
  déménager | to move house
  voyager | to travel
  cuisiner | to cook
  rêver | to dream
  oublier | to forget
  étudier | to study
  téléphoner | to phone
  noter | to note down
  demander | to ask
  neiger | to snow
  danser | to dance
  nager | to swim
  chanter | to sing
  laver | to wash
  ranger | to tidy
  nettoyer | to clean | nettoi | nettoier
  répéter | to repeat | répèt | répéter
  préférer | to prefer | préfèr | préférer
  espérer | to hope | espèr | espérer
  libérer | to free / vacate | libèr | libérer
  inquiéter | to worry; (s'inquiéter) to be worried | inquièt | inquiéter
  appeler | to call; (s'appeler) to be called | appell
  rappeler | to call back; to remind | rappell
  épeler | to spell | épell
  acheter | to buy | achèt
  lever | to lift; (se lever) to get up | lèv
  envoyer | to send | envoi | enverr
  payer | to pay | pai | paier | paye, payes, payent
  essayer | to try / try on | essai | essaier | essaye, essayes, essayent
`);

/**
 * All other verbs.
 * Columns: infinitive | english | participle | present (je tu il nous vous ils) | imparfait stem | future stem | extra forms | flags
 */
const otherVerbs = verbs(`
  # ── The four pillars ──
  être | to be | été | suis es est sommes êtes sont | ét | ser | sois, soyons, soyez | irregular
  avoir | to have | eu | ai as a avons avez ont | av | aur | aie, ayons, ayez | irregular
  aller | to go | allé | vais vas va allons allez vont | all | ir | | irregular
  faire | to do / make | fait | fais fais fait faisons faites font | fais | fer | | irregular

  # ── Regular -ir (the finir type, with -iss-) ──
  finir | to finish | fini | finis finis finit finissons finissez finissent | finiss | finir
  choisir | to choose | choisi | choisis choisis choisit choisissons choisissez choisissent | choisiss | choisir
  remplir | to fill / fill in | rempli | remplis remplis remplit remplissons remplissez remplissent | rempliss | remplir
  réussir | to succeed / pass | réussi | réussis réussis réussit réussissons réussissez réussissent | réussiss | réussir

  # ── Regular -re ──
  attendre | to wait (for) | attendu | attends attends attend attendons attendez attendent | attend | attendr
  répondre | to answer | répondu | réponds réponds répond répondons répondez répondent | répond | répondr
  descendre | to go down / get off | descendu | descends descends descend descendons descendez descendent | descend | descendr
  perdre | to lose | perdu | perds perds perd perdons perdez perdent | perd | perdr
  vendre | to sell | vendu | vends vends vend vendons vendez vendent | vend | vendr
  dépendre | to depend | dépendu | dépends dépends dépend dépendons dépendez dépendent | dépend | dépendr
  rendre | to give back | rendu | rends rends rend rendons rendez rendent | rend | rendr

  # ── Irregular ──
  venir | to come | venu | viens viens vient venons venez viennent | ven | viendr | | irregular
  revenir | to come back | revenu | reviens reviens revient revenons revenez reviennent | reven | reviendr | | irregular
  devenir | to become | devenu | deviens deviens devient devenons devenez deviennent | deven | deviendr | | irregular
  prendre | to take | pris | prends prends prend prenons prenez prennent | pren | prendr | | irregular
  apprendre | to learn | appris | apprends apprends apprend apprenons apprenez apprennent | appren | apprendr | | irregular
  comprendre | to understand; (compris) included | compris | comprends comprends comprend comprenons comprenez comprennent | compren | comprendr | | irregular
  reprendre | to take up again | repris | reprends reprends reprend reprenons reprenez reprennent | repren | reprendr | | irregular
  pouvoir | can / to be able to | pu | peux peux peut pouvons pouvez peuvent | pouv | pourr | | irregular, modal
  vouloir | to want | voulu | veux veux veut voulons voulez veulent | voul | voudr | | irregular, modal
  devoir | must / to have to | dû | dois dois doit devons devez doivent | dev | devr | due, dus, dues | irregular, modal
  savoir | to know (a fact / how to) | su | sais sais sait savons savez savent | sav | saur | | irregular
  connaître | to know (a person / place) | connu | connais connais connaît connaissons connaissez connaissent | connaiss | connaîtr | | irregular
  voir | to see | vu | vois vois voit voyons voyez voient | voy | verr | | irregular
  croire | to believe / think | cru | crois crois croit croyons croyez croient | croy | croir | | irregular
  dire | to say | dit | dis dis dit disons dites disent | dis | dir | | irregular
  lire | to read | lu | lis lis lit lisons lisez lisent | lis | lir | | irregular
  écrire | to write | écrit | écris écris écrit écrivons écrivez écrivent | écriv | écrir | | irregular
  mettre | to put / put on | mis | mets mets met mettons mettez mettent | mett | mettr | | irregular
  promettre | to promise | promis | promets promets promet promettons promettez promettent | promett | promettr | | irregular
  partir | to leave | parti | pars pars part partons partez partent | part | partir | | irregular
  sortir | to go out; to take out | sorti | sors sors sort sortons sortez sortent | sort | sortir | | irregular
  dormir | to sleep | dormi | dors dors dort dormons dormez dorment | dorm | dormir | | irregular
  sentir | to feel / smell; (se sentir) to feel | senti | sens sens sent sentons sentez sentent | sent | sentir | | irregular
  boire | to drink | bu | bois bois boit buvons buvez boivent | buv | boir | | irregular
  vivre | to live | vécu | vis vis vit vivons vivez vivent | viv | vivr | | irregular
  ouvrir | to open | ouvert | ouvre ouvres ouvre ouvrons ouvrez ouvrent | ouvr | ouvrir | | irregular
  recevoir | to receive | reçu | reçois reçois reçoit recevons recevez reçoivent | recev | recevr | | irregular
  plaire | to please | plu | plais plais plaît plaisons plaisez plaisent | plais | plair | | irregular
`);

/** Verbs that only exist in a handful of forms. */
const defective = words(`
  pleuvoir | verb | to rain | pleut, pleuvait, pleuvra, plu | irregular, impersonal
  falloir | verb | to be necessary (il faut) | faut, fallait, faudra, faudrait, fallu | irregular, impersonal
  naître | verb | to be born | né, née, nés, nées | irregular
`);

export const verbLexicon: LexiconEntry[] = [...regularEr, ...otherVerbs, ...defective];
