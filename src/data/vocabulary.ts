import { Briefcase, Bus, Hash, House, Palette, PersonStanding, Shirt, Smile, Trees, UsersRound, UtensilsCrossed, type LucideIcon } from 'lucide-react'
import type { LanguageCode } from './languages'
import type { LevelId } from './levels'

export type ThemeId = 'numbers' | 'colours' | 'family' | 'food' | 'body' | 'clothing' | 'home' | 'transport' | 'work' | 'nature' | 'emotions'

export interface VocabWord {
  text: string
  translation: string
}

export interface VocabTheme {
  id: ThemeId
  /** English name */
  title: string
  /** Name in the language being learned */
  name: string
  icon: LucideIcon
  /** CEFR level the theme is pitched at */
  level: LevelId
  tone: 'lilac' | 'peach'
  /** Empty while the theme is still being written */
  words: VocabWord[]
  sentences: VocabWord[]
}

/** Each theme is pitched at a CEFR level — work, nature and feelings come a step later. */
const META: { id: ThemeId; title: string; icon: LucideIcon; level: LevelId }[] = [
  { id: 'numbers', title: 'Numbers', icon: Hash, level: 'A1' },
  { id: 'colours', title: 'Colours', icon: Palette, level: 'A1' },
  { id: 'family', title: 'Family', icon: UsersRound, level: 'A1' },
  { id: 'food', title: 'Food and drink', icon: UtensilsCrossed, level: 'A1' },
  { id: 'body', title: 'The body', icon: PersonStanding, level: 'A1' },
  { id: 'clothing', title: 'Clothing', icon: Shirt, level: 'A1' },
  { id: 'home', title: 'At home', icon: House, level: 'A1' },
  { id: 'transport', title: 'Transport', icon: Bus, level: 'A1' },
  { id: 'work', title: 'At work', icon: Briefcase, level: 'A2' },
  { id: 'nature', title: 'Nature', icon: Trees, level: 'A2' },
  { id: 'emotions', title: 'Emotions', icon: Smile, level: 'A2' },
]

const NAMES: Record<LanguageCode, Record<ThemeId, string>> = {
  fr: { numbers: 'Nombres', colours: 'Couleurs', family: 'Famille', food: 'Manger et boire', body: 'Le corps', clothing: 'Vêtements', home: 'À la maison', transport: 'Transports', work: 'Au travail', nature: 'La nature', emotions: 'Émotions' },
  es: { numbers: 'Números', colours: 'Colores', family: 'Familia', food: 'Comida y bebida', body: 'El cuerpo', clothing: 'Ropa', home: 'En casa', transport: 'Transporte', work: 'En el trabajo', nature: 'Naturaleza', emotions: 'Emociones' },
  de: { numbers: 'Zahlen', colours: 'Farben', family: 'Familie', food: 'Essen und Trinken', body: 'Der Körper', clothing: 'Kleidung', home: 'Zu Hause', transport: 'Verkehr', work: 'Bei der Arbeit', nature: 'Natur', emotions: 'Gefühle' },
  sw: { numbers: 'Namba', colours: 'Rangi', family: 'Familia', food: 'Chakula na vinywaji', body: 'Mwili', clothing: 'Mavazi', home: 'Nyumbani', transport: 'Usafiri', work: 'Kazini', nature: 'Mazingira', emotions: 'Hisia' },
  nl: { numbers: 'Getallen', colours: 'Kleuren', family: 'Familie', food: 'Eten en drinken', body: 'Het lichaam', clothing: 'Kleding', home: 'In huis', transport: 'Vervoer', work: 'Op het werk', nature: 'De natuur', emotions: 'Emoties' },
  it: { numbers: 'Numeri', colours: 'Colori', family: 'Famiglia', food: 'Cibo e bevande', body: 'Il corpo', clothing: 'Vestiti', home: 'A casa', transport: 'Trasporti', work: 'Al lavoro', nature: 'Natura', emotions: 'Emozioni' },
}

/** "word|translation; word|translation" → VocabWord[] (compact authoring). */
const w = (s: string): VocabWord[] =>
  s.split(';').map((pair) => {
    const [text, translation] = pair.split('|').map((x) => x.trim())
    return { text, translation }
  })

type Content = Partial<Record<ThemeId, [words: string, sentences: string]>>

const CONTENT: Record<LanguageCode, Content> = {
  sw: {
    numbers: ['moja|one; mbili|two; tatu|three; nne|four; tano|five; sita|six; saba|seven; nane|eight; tisa|nine; kumi|ten',
      'Chai moja, tafadhali.|One tea, please.; Nina watoto wawili.|I have two children.; Ni saa tatu asubuhi.|It’s 9 a.m. (Swahili time counts from 6 a.m.)'],
    colours: ['nyekundu|red; bluu|blue; kijani|green; njano|yellow; nyeusi|black; nyeupe|white; kijivu|grey; pinki|pink; machungwa|orange; zambarau|purple',
      'Ninatafuta shati la bluu.|I’m looking for a blue shirt.; Bendera ina rangi nyingi.|The flag has many colours.; Anga ni la kijivu leo.|The sky is grey today.'],
    family: ['mama|mother; baba|father; kaka|brother; dada|sister; mtoto wa kiume|son; binti|daughter; mume|husband; mke|wife; bibi na babu|grandparents; binamu|cousin',
      'Dada yangu anaishi Nairobi.|My sister lives in Nairobi.; Huyu ni mume wangu.|This is my husband.; Bibi na babu yangu ni wapole sana.|My grandparents are very kind.'],
    food: ['mkate|bread; jibini|cheese; maji|water; divai|wine; kuku|chicken; samaki|fish; tufaha|apple; mboga|vegetables; keki|cake; sukari|sugar',
      'Naomba mkate.|I’d like some bread, please.; Chupa ya maji, tafadhali.|A bottle of water, please.; Samaki ni mtamu sana.|The fish is very tasty.'],
  },
  nl: {
    numbers: ['een|one; twee|two; drie|three; vier|four; vijf|five; zes|six; zeven|seven; acht|eight; negen|nine; tien|ten',
      'Een koffie, alstublieft.|One coffee, please.; Ik heb twee katten.|I have two cats.; Er zijn drie stoelen.|There are three chairs.'],
    colours: ['rood|red; blauw|blue; groen|green; geel|yellow; zwart|black; wit|white; grijs|grey; roze|pink; oranje|orange; paars|purple',
      'Ik zoek een blauwe jas.|I’m looking for a blue coat.; Oranje is de kleur van Nederland.|Orange is the colour of the Netherlands.; De lucht is grijs vandaag.|The sky is grey today.'],
    family: ['de moeder|mother; de vader|father; de broer|brother; de zus|sister; de zoon|son; de dochter|daughter; de man|husband; de vrouw|wife; de grootouders|grandparents; de neef|cousin',
      'Mijn zus woont in Amsterdam.|My sister lives in Amsterdam.; Dit is mijn man.|This is my husband.; Mijn grootouders zijn heel lief.|My grandparents are very sweet.'],
    food: ['het brood|bread; de kaas|cheese; het water|water; de wijn|wine; de kip|chicken; de vis|fish; de appel|apple; de groente|vegetables; de taart|cake; de suiker|sugar',
      'Ik wil graag brood.|I’d like some bread.; Een fles water, alstublieft.|A bottle of water, please.; De kaas is heerlijk.|The cheese is delicious.'],
  },
  fr: {
    numbers: ['un|one; deux|two; trois|three; quatre|four; cinq|five; six|six; sept|seven; huit|eight; neuf|nine; dix|ten',
      'Un café, s’il vous plaît.|One coffee, please.; J’ai deux enfants.|I have two children.; Il est trois heures.|It’s three o’clock.'],
    colours: ['rouge|red; bleu|blue; vert|green; jaune|yellow; noir|black; blanc|white; gris|grey; rose|pink; orange|orange; violet|purple',
      'Je cherche une veste bleue.|I’m looking for a blue jacket.; J’aime le vin rouge.|I like red wine.; Le ciel est gris aujourd’hui.|The sky is grey today.'],
    family: ['la mère|mother; le père|father; le frère|brother; la sœur|sister; le fils|son; la fille|daughter; le mari|husband; la femme|wife; les grands-parents|grandparents; le cousin|cousin',
      'Ma sœur habite à Lyon.|My sister lives in Lyon.; Voici mon mari.|This is my husband.; Mes grands-parents sont très gentils.|My grandparents are very kind.'],
    food: ['le pain|bread; le fromage|cheese; l’eau|water; le vin|wine; le poulet|chicken; le poisson|fish; la pomme|apple; les légumes|vegetables; le gâteau|cake; le sucre|sugar',
      'Je voudrais du pain, s’il vous plaît.|I’d like some bread, please.; Une bouteille d’eau, s’il vous plaît.|A bottle of water, please.; Le fromage est délicieux.|The cheese is delicious.'],
    body: ['la tête|head; le bras|arm; la main|hand; la jambe|leg; le pied|foot; les yeux|eyes; la bouche|mouth; le dos|back; le ventre|stomach; la dent|tooth',
      'J’ai mal à la tête.|I have a headache.; Je me suis fait mal au pied.|I hurt my foot.; Lavez-vous les mains.|Wash your hands.'],
    clothing: ['la chemise|shirt; le pantalon|trousers; la robe|dress; la veste|jacket; les chaussures|shoes; le manteau|coat; la jupe|skirt; le pull|jumper; le chapeau|hat; les chaussettes|socks',
      'Je peux essayer cette robe ?|Can I try on this dress?; Il fait froid, prends ton manteau.|It’s cold, take your coat.; Ces chaussures sont trop petites.|These shoes are too small.'],
    home: ['la maison|house; la cuisine|kitchen; la chambre|bedroom; la salle de bain|bathroom; le salon|living room; la porte|door; la fenêtre|window; la table|table; le lit|bed; la clé|key',
      'La cuisine est à droite.|The kitchen is on the right.; Fermez la fenêtre, s’il vous plaît.|Close the window, please.; J’ai perdu ma clé.|I’ve lost my key.'],
    transport: ['le train|train; le bus|bus; le métro|metro; la voiture|car; le vélo|bike; l’avion|plane; le taxi|taxi; la gare|station; l’arrêt|stop; le billet|ticket',
      'Le train part à huit heures.|The train leaves at eight.; Où est l’arrêt de bus ?|Where is the bus stop?; Je prends le métro tous les jours.|I take the metro every day.'],
    work: ['le bureau|office; la réunion|meeting; le collègue|colleague; le patron|boss; l’ordinateur|computer; le projet|project; l’e-mail|email; le salaire|salary; la pause|break; le rendez-vous|appointment',
      'J’ai une réunion à dix heures.|I have a meeting at ten.; Mon collègue est en vacances.|My colleague is on holiday.; On fait une pause ?|Shall we take a break?'],
    nature: ['la mer|sea; la montagne|mountain; la forêt|forest; la plage|beach; le soleil|sun; la pluie|rain; l’arbre|tree; la fleur|flower; le lac|lake; le ciel|sky',
      'On va à la plage ?|Shall we go to the beach?; Le soleil brille.|The sun is shining.; La montagne est magnifique.|The mountain is beautiful.'],
    emotions: ['content|happy; triste|sad; fatigué|tired; en colère|angry; surpris|surprised; nerveux|nervous; calme|calm; fier|proud; inquiet|worried; amoureux|in love',
      'Je suis très content.|I’m very happy.; Tu as l’air fatigué.|You look tired.; Ne sois pas inquiet.|Don’t worry.'],
  },
  es: {
    numbers: ['uno|one; dos|two; tres|three; cuatro|four; cinco|five; seis|six; siete|seven; ocho|eight; nueve|nine; diez|ten',
      'Un café, por favor.|One coffee, please.; Tengo dos hermanos.|I have two brothers.; Son las tres.|It’s three o’clock.'],
    colours: ['rojo|red; azul|blue; verde|green; amarillo|yellow; negro|black; blanco|white; gris|grey; rosa|pink; naranja|orange; morado|purple',
      'Busco una chaqueta azul.|I’m looking for a blue jacket.; Me gusta el vino tinto.|I like red wine.; El cielo está gris hoy.|The sky is grey today.'],
    family: ['la madre|mother; el padre|father; el hermano|brother; la hermana|sister; el hijo|son; la hija|daughter; el marido|husband; la mujer|wife; los abuelos|grandparents; el primo|cousin',
      'Mi hermana vive en Madrid.|My sister lives in Madrid.; Este es mi marido.|This is my husband.; Mis abuelos son muy simpáticos.|My grandparents are very nice.'],
    food: ['el pan|bread; el queso|cheese; el agua|water; el vino|wine; el pollo|chicken; el pescado|fish; la manzana|apple; las verduras|vegetables; el pastel|cake; el azúcar|sugar',
      'Quiero pan, por favor.|I’d like some bread, please.; Una botella de agua, por favor.|A bottle of water, please.; El queso está delicioso.|The cheese is delicious.'],
  },
  de: {
    numbers: ['eins|one; zwei|two; drei|three; vier|four; fünf|five; sechs|six; sieben|seven; acht|eight; neun|nine; zehn|ten',
      'Einen Kaffee, bitte.|One coffee, please.; Ich habe zwei Kinder.|I have two children.; Es ist drei Uhr.|It’s three o’clock.'],
    colours: ['rot|red; blau|blue; grün|green; gelb|yellow; schwarz|black; weiß|white; grau|grey; rosa|pink; orange|orange; lila|purple',
      'Ich suche eine blaue Jacke.|I’m looking for a blue jacket.; Ich mag Rotwein.|I like red wine.; Der Himmel ist heute grau.|The sky is grey today.'],
    family: ['die Mutter|mother; der Vater|father; der Bruder|brother; die Schwester|sister; der Sohn|son; die Tochter|daughter; der Mann|husband; die Frau|wife; die Großeltern|grandparents; der Cousin|cousin',
      'Meine Schwester wohnt in Berlin.|My sister lives in Berlin.; Das ist mein Mann.|This is my husband.; Meine Großeltern sind sehr nett.|My grandparents are very kind.'],
    food: ['das Brot|bread; der Käse|cheese; das Wasser|water; der Wein|wine; das Hähnchen|chicken; der Fisch|fish; der Apfel|apple; das Gemüse|vegetables; der Kuchen|cake; der Zucker|sugar',
      'Ich möchte Brot, bitte.|I’d like some bread, please.; Eine Flasche Wasser, bitte.|A bottle of water, please.; Der Käse ist lecker.|The cheese is tasty.'],
  },
  it: {
    numbers: ['uno|one; due|two; tre|three; quattro|four; cinque|five; sei|six; sette|seven; otto|eight; nove|nine; dieci|ten',
      'Un caffè, per favore.|One coffee, please.; Ho due figli.|I have two children.; Sono le tre.|It’s three o’clock.'],
    colours: ['rosso|red; blu|blue; verde|green; giallo|yellow; nero|black; bianco|white; grigio|grey; rosa|pink; arancione|orange; viola|purple',
      'Cerco una giacca blu.|I’m looking for a blue jacket.; Mi piace il vino rosso.|I like red wine.; Il cielo è grigio oggi.|The sky is grey today.'],
    family: ['la madre|mother; il padre|father; il fratello|brother; la sorella|sister; il figlio|son; la figlia|daughter; il marito|husband; la moglie|wife; i nonni|grandparents; il cugino|cousin',
      'Mia sorella abita a Roma.|My sister lives in Rome.; Questo è mio marito.|This is my husband.; I miei nonni sono molto gentili.|My grandparents are very kind.'],
    food: ['il pane|bread; il formaggio|cheese; l’acqua|water; il vino|wine; il pollo|chicken; il pesce|fish; la mela|apple; le verdure|vegetables; la torta|cake; lo zucchero|sugar',
      'Vorrei del pane, per favore.|I’d like some bread, please.; Una bottiglia d’acqua, per favore.|A bottle of water, please.; Il formaggio è buonissimo.|The cheese is delicious.'],
  },
}

/** Vocabulary themes for a language, in a fixed order. Content API integration point. */
export function vocabThemes(lang: LanguageCode): VocabTheme[] {
  return META.map((m, i) => {
    const c = CONTENT[lang][m.id]
    return { ...m, name: NAMES[lang][m.id], tone: i % 2 ? 'peach' : 'lilac', words: c ? w(c[0]) : [], sentences: c ? w(c[1]) : [] }
  })
}

export const getTheme = (lang: LanguageCode, id: string) => vocabThemes(lang).find((t) => t.id === id)

/** Themes pitched at one level. */
export const vocabThemesFor = (lang: LanguageCode, level: LevelId) => vocabThemes(lang).filter((t) => t.level === level)
