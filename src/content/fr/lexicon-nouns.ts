import type { LexiconEntry } from "@/lib/types";
import { nouns } from "./lexicon-build";

/**
 * Nouns. Columns: singular | gender (m/f) | english | plural | extra forms.
 *
 * `article` in the built entry is "le" or "la" by gender, also for nouns that
 * take l' in practice (l'ami, l'école) and for nouns only used in the plural
 * (les vacances) — it records the gender, which is what has to be learned.
 * Feminine counterparts of people (amie, voisine, directrice) are their own
 * entries so that "la directrice" is checked against a feminine noun.
 * The plural is left blank when it is regular; `-` means there is none.
 */
export const nounLexicon: LexiconEntry[] = nouns(`
  # ── Time ──
  an | m | year
  année | f | year (as a duration)
  heure | f | hour / o'clock
  minute | f | minute
  jour | m | day
  journée | f | day (as a duration)
  semaine | f | week
  mois | m | month
  matin | m | morning
  midi | m | midday | -
  minuit | m | midnight | -
  soir | m | evening
  soirée | f | evening (as a duration)
  nuit | f | night
  week-end | m | weekend | week-ends | week, end
  date | f | date
  anniversaire | m | birthday
  temps | m | time; weather
  moment | m | moment
  fois | f | time (occasion)
  quart | m | quarter
  retard | m | delay / lateness
  fin | f | end
  âge | m | age
  vacances | f | holidays (always plural: les vacances) | -
  lundi | m | Monday
  mardi | m | Tuesday
  mercredi | m | Wednesday
  jeudi | m | Thursday
  vendredi | m | Friday
  samedi | m | Saturday
  dimanche | m | Sunday
  janvier | m | January | -
  février | m | February | -
  mars | m | March | -
  avril | m | April | -
  mai | m | May | -
  juin | m | June | -
  juillet | m | July | -
  août | m | August | -
  septembre | m | September | -
  octobre | m | October | -
  novembre | m | November | -
  décembre | m | December | -
  printemps | m | spring
  été | m | summer
  automne | m | autumn
  hiver | m | winter
  saison | f | season

  # ── People ──
  famille | f | family
  ami | m | friend (male)
  amie | f | friend (female)
  frère | m | brother
  sœur | f | sister
  mère | f | mother
  père | m | father
  parent | m | parent
  enfant | m | child
  fille | f | daughter; girl
  fils | m | son
  mari | m | husband
  femme | f | wife; woman
  copain | m | boyfriend; mate
  copine | f | girlfriend; (female) friend
  garçon | m | boy
  homme | m | man
  personne | f | person
  gens | m | people (always plural: les gens) | -
  monde | m | world; (tout le monde) everyone; (du monde) people
  bébé | m | baby
  oncle | m | uncle
  tante | f | aunt
  cousin | m | cousin (male)
  cousine | f | cousin (female)
  voisin | m | neighbour (male)
  voisine | f | neighbour (female)
  collègue | m | colleague (le or la collègue)
  client | m | customer
  étudiant | m | student (male)
  étudiante | f | student (female)
  professeur | m | teacher
  médecin | m | doctor
  serveur | m | waiter
  serveuse | f | waitress
  infirmier | m | nurse (male)
  infirmière | f | nurse (female)
  ingénieur | m | engineer
  comptable | m | accountant (le or la comptable)
  vendeur | m | shop assistant (male)
  vendeuse | f | shop assistant (female)
  plombier | m | plumber
  locataire | m | tenant (le or la locataire)
  directeur | m | manager / director (male)
  directrice | f | manager / director (female)
  chef | m | boss; chef

  # ── Food and drink ──
  café | m | coffee; café
  thé | m | tea
  bière | f | beer
  vin | m | wine
  verre | m | glass
  eau | f | water
  carafe | f | jug / carafe
  croissant | m | croissant
  jus | m | juice
  orange | f | orange
  sucre | m | sugar
  lait | m | milk
  plat | m | dish; main course
  salade | f | salad
  poulet | m | chicken
  poisson | m | fish
  pizza | f | pizza
  fromage | m | cheese
  chocolat | m | chocolate
  soupe | f | soup
  fruit | m | fruit
  légume | m | vegetable
  viande | f | meat
  pain | m | bread
  confiture | f | jam
  beurre | m | butter
  œuf | m | egg
  tomate | f | tomato
  pomme | f | apple
  terre | f | earth; (pomme de terre) potato
  banane | f | banana
  fraise | f | strawberry
  carotte | f | carrot
  oignon | m | onion
  riz | m | rice
  pâte | f | paste; (les pâtes) pasta
  sel | m | salt
  gâteau | m | cake
  glace | f | ice cream; ice
  tarte | f | tart
  baguette | f | baguette
  bouteille | f | bottle
  kilo | m | kilo
  gramme | m | gram
  table | f | table
  réservation | f | reservation
  carte | f | menu; card; map
  entrée | f | starter; entrance
  dessert | m | dessert
  boisson | f | drink
  appétit | m | appetite
  addition | f | bill (in a restaurant)
  restaurant | m | restaurant
  repas | m | meal
  déjeuner | m | lunch; (petit déjeuner) breakfast
  dîner | m | dinner
  cuisine | f | kitchen; cooking
  course | f | race; (les courses) shopping
  vaisselle | f | washing-up; crockery
  ménage | m | housework
  cuillère | f | spoon / spoonful
  sirop | m | syrup

  # ── Town and transport ──
  gare | f | railway station
  station | f | station (metro)
  métro | m | metro / underground
  pharmacie | f | pharmacy
  poste | f | post office
  musée | m | museum
  hôtel | m | hotel
  toilettes | f | toilets (always plural: les toilettes) | -
  banque | f | bank
  supermarché | m | supermarket
  boulangerie | f | bakery
  distributeur | m | cash machine
  rue | f | street
  pied | m | foot
  côté | m | side; (à côté de) next to
  face | f | face; (en face de) opposite
  droite | f | right (direction)
  gauche | f | left (direction)
  cinéma | m | cinema
  église | f | church
  billet | m | ticket (train, plane); banknote
  aller | m | outward journey; (aller simple) single
  retour | m | return
  train | m | train
  voie | f | track / platform number
  quai | m | platform
  bus | m | bus
  centre | m | centre
  ville | f | town / city
  aéroport | m | airport
  arrêt | m | stop
  travail | m | work; job | travaux
  voiture | f | car
  vélo | m | bike
  avion | m | plane
  taxi | m | taxi
  place | f | seat; square; room
  marché | m | market
  plage | f | beach
  piscine | f | swimming pool
  théâtre | m | theatre
  concert | m | concert
  exposition | f | exhibition
  école | f | school
  hôpital | m | hospital
  bureau | m | office; desk
  université | f | university
  bibliothèque | f | library
  parc | m | park
  magasin | m | shop
  mairie | f | town hall
  pays | m | country
  étranger | m | foreigner; (à l'étranger) abroad
  sud | m | south | -
  nord | m | north | -

  # ── Home ──
  appartement | m | flat
  maison | f | house; home
  studio | m | studio flat
  campagne | f | countryside
  pièce | f | room; piece; (pièce d'identité) ID
  salon | m | living room
  chambre | f | bedroom; (hotel) room
  étage | m | floor / storey
  salle | f | room / hall; (salle de bains) bathroom
  bain | m | bath
  jardin | m | garden
  balcon | m | balcony
  quartier | m | neighbourhood
  immeuble | m | building / block of flats
  clé | f | key
  chaise | f | chair
  porte | f | door
  fenêtre | f | window
  canapé | m | sofa
  lit | m | bed
  lampe | f | lamp
  armoire | f | wardrobe
  douche | f | shower
  chat | m | cat
  rat | m | rat
  chien | m | dog
  adresse | f | address
  colis | m | parcel
  chauffage | m | heating
  ascenseur | m | lift
  machine | f | machine; (machine à laver) washing machine
  frigo | m | fridge
  fuite | f | leak
  panne | f | breakdown; (en panne) out of order
  poubelle | f | bin
  loyer | m | rent
  bruit | m | noise
  télé | f | TV
  ordinateur | m | computer
  téléphone | m | telephone
  tour | m | turn; walk round

  # ── Shopping and clothes ──
  sac | m | bag
  pull | m | jumper
  robe | f | dress
  chaussure | f | shoe
  basket | m | basketball; (les baskets, f.) trainers
  jean | m | jeans
  manteau | m | coat
  écharpe | f | scarf
  parapluie | m | umbrella
  vêtement | m | item of clothing
  chemise | f | shirt
  pantalon | m | trousers
  jupe | f | skirt
  veste | f | jacket
  chapeau | m | hat
  chaussette | f | sock
  lunettes | f | glasses (always plural: les lunettes) | -
  euro | m | euro
  argent | m | money; silver | -
  espèces | f | cash (always plural: en espèces) | -
  ticket | m | ticket (bus, metro); (ticket de caisse) receipt
  caisse | f | till / checkout
  taille | f | size; waist
  cabine | f | fitting room; cabin
  prix | m | price
  couleur | f | colour

  # ── Weather ──
  soleil | m | sun
  vent | m | wind
  nuage | m | cloud
  brouillard | m | fog
  degré | m | degree
  neige | f | snow
  pluie | f | rain
  chance | f | luck

  # ── Body and health ──
  tête | f | head
  dos | m | back
  ventre | m | stomach / belly
  gorge | f | throat
  dent | f | tooth
  genou | m | knee | genoux
  bras | m | arm
  jambe | f | leg
  main | f | hand
  œil | m | eye | yeux
  cheveu | m | hair (one strand; les cheveux: hair)
  nez | m | nose
  bouche | f | mouth
  oreille | f | ear
  épaule | f | shoulder
  cœur | m | heart
  corps | m | body
  santé | f | health
  fièvre | f | fever / temperature
  toux | f | cough
  rhume | m | cold
  mal | m | pain / ache | maux
  médicament | m | medicine
  comprimé | m | tablet
  aspirine | f | aspirin
  ordonnance | f | prescription
  cabinet | m | surgery / practice

  # ── Work, study, services ──
  entreprise | f | company
  mail | m | email
  réunion | f | meeting
  langue | f | language; tongue
  document | m | document
  logiciel | m | software
  pause | f | break
  examen | m | exam
  étude | f | study; (les études) studies
  compte | m | account
  formulaire | m | form
  identité | f | identity
  passeport | m | passport
  facture | f | bill / invoice
  timbre | m | stamp
  lettre | f | letter
  appareil | m | device; (à l'appareil) speaking, on the phone
  message | m | message
  nom | m | name; surname
  sujet | m | subject
  commande | f | order
  connexion | f | connection
  internet | m | internet | -
  service | m | service
  aide | f | help
  problème | m | problem
  numéro | m | number
  part | f | share; (de la part de) on behalf of
  rendez-vous | m | appointment; date | rendez-vous | rendez
  français | m | French (the language) | -
  anglais | m | English (the language) | -
  italien | m | Italian (the language) | -

  # ── Travel ──
  vue | f | view
  plan | m | map (of a town); plan
  mer | f | sea
  montagne | f | mountain / the mountains
  vol | m | flight
  correspondance | f | connection (train, plane)
  valise | f | suitcase
  portefeuille | m | wallet
  climatisation | f | air conditioning
  voyage | m | journey / trip
  trajet | m | journey (from A to B)
  paysage | m | scenery / landscape

  # ── Free time ──
  film | m | film
  match | m | match
  livre | m | book
  roman | m | novel
  sport | m | sport
  promenade | f | walk
  foot | m | football | -
  tennis | m | tennis
  échec | m | failure; (les échecs) chess
  guitare | f | guitar
  piano | m | piano
  natation | f | swimming
  yoga | m | yoga | -
  randonnée | f | hike / hiking
  danse | f | dance / dancing
  photographie | f | photography
  musique | f | music
  genre | m | kind / type
  comédie | f | comedy
  ambiance | f | atmosphere

  # ── Abstract and set phrases ──
  idée | f | idea
  avis | m | opinion
  raison | f | reason; (avoir raison) to be right
  plaisir | m | pleasure
  envie | f | desire; (avoir envie de) to feel like
  intention | f | intention
  peur | f | fear
  besoin | m | need
  air | m | air; (avoir l'air) to look / seem
  nouvelle | f | piece of news
  courage | m | courage
  accord | m | agreement; (d'accord) OK
  habitude | f | habit; (d'habitude) usually
  suite | f | continuation; (tout de suite) right away
  coup | m | blow; (tout à coup) suddenly
  exemple | m | example
  cause | f | cause; (à cause de) because of
  accueil | m | welcome; reception | -
  fait | m | fact; (au fait) by the way; (tout à fait) completely
  chose | f | thing
  vie | f | life
  rétablissement | m | recovery
  revoir | m | seeing again (only in "au revoir") | -
`);
