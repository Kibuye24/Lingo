import type { GrammarPoint } from "@/lib/types";

/**
 * Explicit grammar for A1 Spanish.
 *
 * The lessons are phrase-first, but Spanish packs the person into the verb
 * ending and the gender into every noun — rules you have to be told once and
 * then meet a thousand times.
 *
 * Verb tables live here, as grammar tables, with all six persons. The app's
 * verb-conjugation and sentence-builder pages are currently hard-wired to
 * Dutch conjugation, so Spanish verbs are not offered there yet.
 */

const PERSONS = ["yo", "tú", "él / ella / usted", "nosotros / nosotras", "vosotros / vosotras", "ellos / ellas / ustedes"];

/** Six present-tense forms, in the conventional order, as table rows. */
function conjugation(forms: [string, string, string, string, string, string], notes: Record<number, string> = {}) {
  return forms.map((form, index) => ({
    cells: [PERSONS[index], form],
    ...(notes[index] ? { note: notes[index] } : {}),
  }));
}

const VOSOTROS_NOTE = "Spain only. Latin America uses the 'ustedes' form for every plural 'you'.";

export const grammar: GrammarPoint[] = [
  {
    id: "pronombres",
    title: "Los pronombres personales",
    titleEn: "Subject pronouns",
    level: "A1",
    icon: "👤",
    canDo: "Know who a verb is about — and when to leave the pronoun out.",
    explanation: [
      "Spanish verbs change their ending for each person, so the ending already tells you who is doing the action. 'Hablo' can only be 'I speak'. That is why the subject pronoun is normally dropped: saying 'yo hablo' every time sounds as heavy as stressing 'I' in every English sentence.",
      "You add the pronoun for contrast or emphasis ('Yo quiero té, ella quiere café'), or to clear up a form that is shared, as with 'él', 'ella' and 'usted'.",
      "There are two words for a single 'you'. 'Tú' is for friends, family, children and, increasingly, anyone your own age. 'Usted' shows respect or distance — older strangers, officials, customers — and takes the same verb form as 'he' and 'she'.",
      "For plural 'you', Latin America uses 'ustedes' for everyone. Spain keeps 'ustedes' for formal use and has an extra informal plural, 'vosotros'. This course uses 'ustedes'; you will see 'vosotros' in verb tables so you can recognise it.",
      "There is no word for 'it' as a subject. 'It's raining' is just 'Llueve'; 'It's expensive' is just 'Es caro'.",
    ],
    tables: [
      {
        caption: "Subject pronouns",
        headers: ["Spanish", "English"],
        rows: [
          { cells: ["yo", "I"] },
          { cells: ["tú", "you (one person, informal)"] },
          { cells: ["usted", "you (one person, formal)"], note: "Takes the he / she verb form. Often written Ud." },
          { cells: ["él", "he"] },
          { cells: ["ella", "she"] },
          { cells: ["nosotros / nosotras", "we"], note: "'Nosotras' only when everyone in the group is female." },
          { cells: ["vosotros / vosotras", "you (several people, informal)"], note: VOSOTROS_NOTE },
          { cells: ["ustedes", "you (several people)"], note: "Takes the 'they' verb form. Often written Uds." },
          { cells: ["ellos / ellas", "they"], note: "'Ellas' only for an all-female group." },
        ],
      },
    ],
    trap: "Saying 'yo' in front of every verb. It isn't wrong, but it sounds insistent — as if you were correcting someone. Let the ending do the work.",
    examples: [
      { target: "Hablo un poco de español.", en: "I speak a little Spanish." },
      { target: "¿Hablas inglés?", en: "Do you speak English?" },
      { target: "¿Cómo está usted?", en: "How are you? (formal)" },
      { target: "Yo quiero té y ella quiere café.", en: "I want tea and she wants coffee." },
      { target: "¿Ustedes viven aquí?", en: "Do you (all) live here?" },
      { target: "Ellos son mis padres.", en: "They are my parents." },
    ],
  },
  {
    id: "genero-y-articulos",
    title: "El género y los artículos",
    titleEn: "Gender and articles",
    level: "A1",
    icon: "🏷️",
    canDo: "Choose el or la, un or una — and guess the gender of a new noun.",
    explanation: [
      "Every Spanish noun is masculine or feminine, including things. The article has to match: 'el' and 'un' for masculine nouns, 'la' and 'una' for feminine ones. In the plural: 'los / unos' and 'las / unas'.",
      "The ending is a good guide. Nouns in -o are nearly all masculine; nouns in -a are nearly all feminine. Nouns in -ción, -sión, -dad and -tad are feminine. Nouns in -ma that come from Greek (el problema, el idioma, el clima) are masculine. For everything else — nouns in -e or a consonant — learn the article with the word.",
      "A few everyday exceptions are worth knowing now: el día, el mapa and el sofá are masculine; la mano, la foto and la moto are feminine.",
      "Feminine nouns that begin with a stressed a-sound take 'el' and 'un' in the singular, purely to avoid 'la a-': el agua, un agua. They are still feminine — 'el agua fría', 'las aguas'.",
      "Two contractions are compulsory: a + el becomes 'al', and de + el becomes 'del'. Nothing happens with la, los or las.",
      "Spanish uses the definite article more than English: for things in general ('Me gusta el café'), with days ('el lunes'), with titles when talking about someone ('la señora García'), and with parts of the body ('Tiene los ojos azules').",
    ],
    tables: [
      {
        caption: "Articles",
        headers: ["", "Masculine", "Feminine"],
        rows: [
          { cells: ["the (singular)", "el libro", "la mesa"] },
          { cells: ["the (plural)", "los libros", "las mesas"] },
          { cells: ["a / an", "un libro", "una mesa"] },
          { cells: ["some", "unos libros", "unas mesas"] },
        ],
      },
      {
        caption: "Guessing gender from the ending",
        headers: ["Ending", "Usually", "Examples"],
        rows: [
          { cells: ["-o", "masculine", "el banco, el vino, el año"], note: "Exceptions: la mano, la foto, la moto." },
          { cells: ["-a", "feminine", "la casa, la playa, la semana"], note: "Exceptions: el día, el mapa, and Greek -ma words like el problema." },
          { cells: ["-ción / -sión", "feminine", "la estación, la habitación"] },
          { cells: ["-dad / -tad", "feminine", "la ciudad, la universidad"] },
          { cells: ["-e or consonant", "either — learn it", "el café, la leche, el hospital, la sal"] },
        ],
      },
      {
        caption: "Contractions",
        headers: ["Combination", "Becomes", "Example"],
        rows: [
          { cells: ["a + el", "al", "Voy al banco."] },
          { cells: ["de + el", "del", "Está al lado del cine."] },
        ],
      },
    ],
    trap: "Leaving the article off general statements. English says 'I like coffee'; Spanish must say 'Me gusta el café'. And don't trust the final -a blindly: 'el día', 'el problema'.",
    examples: [
      { target: "El banco está cerca.", en: "The bank is nearby." },
      { target: "La estación está lejos.", en: "The station is far." },
      { target: "Tengo un hermano y una hermana.", en: "I have a brother and a sister." },
      { target: "Voy al supermercado.", en: "I'm going to the supermarket." },
      { target: "El baño está al lado de la cocina.", en: "The bathroom is next to the kitchen." },
      { target: "Buenos días.", en: "Good morning. (día is masculine)" },
    ],
  },
  {
    id: "plurales",
    title: "El plural",
    titleEn: "Plurals",
    level: "A1",
    icon: "📚",
    canDo: "Make any noun or adjective plural.",
    explanation: [
      "Spanish plurals are regular. If the word ends in a vowel, add -s. If it ends in a consonant, add -es.",
      "Two spelling adjustments keep the sound and the stress where they were. A final -z becomes -c- before -es (vez → veces, luz → luces). And a word with an accent on its last syllable loses the accent when -es adds a syllable (estación → estaciones, inglés → ingleses, jardín → jardines).",
      "Words of more than one syllable that already end in an unstressed -s don't change at all: el lunes, los lunes; el paraguas, los paraguas; el cumpleaños, los cumpleaños.",
      "Everything attached to the noun becomes plural with it: the article, the adjective, the possessive. 'Mi amigo alto' → 'mis amigos altos'.",
      "The masculine plural also covers mixed groups: 'los padres' are the parents, 'los hermanos' brothers and sisters, 'los hijos' the children.",
    ],
    tables: [
      {
        caption: "Forming the plural",
        headers: ["Ends in", "Add", "Singular", "Plural"],
        rows: [
          { cells: ["a vowel", "-s", "la casa", "las casas"] },
          { cells: ["a vowel", "-s", "el café", "los cafés"] },
          { cells: ["a consonant", "-es", "el hotel", "los hoteles"] },
          { cells: ["a consonant", "-es", "la ciudad", "las ciudades"] },
          { cells: ["-z", "-ces", "la vez", "las veces"], note: "z never stands before e — it turns into c." },
          { cells: ["-ón / -ción / -és", "-es, drop the accent", "la estación", "las estaciones"] },
          { cells: ["unstressed -s", "nothing", "el lunes", "los lunes"], note: "Only the article shows the plural." },
        ],
      },
    ],
    trap: "Making the noun plural and forgetting its adjective: 'los zapatos negro'. Every word in the group takes the plural — 'los zapatos negros'.",
    examples: [
      { target: "Tengo dos hermanos.", en: "I have two brothers / siblings." },
      { target: "Mi casa tiene tres habitaciones.", en: "My house has three bedrooms." },
      { target: "Tiene los ojos azules.", en: "He / she has blue eyes." },
      { target: "Los lunes trabajo desde casa.", en: "On Mondays I work from home." },
      { target: "Voy al gimnasio dos veces a la semana.", en: "I go to the gym twice a week." },
    ],
  },
  {
    id: "adjetivos",
    title: "Los adjetivos",
    titleEn: "Adjective agreement and position",
    level: "A1",
    icon: "🎨",
    canDo: "Describe things and people with adjectives that agree — and put them in the right place.",
    explanation: [
      "An adjective copies the gender and number of the noun it describes. Adjectives ending in -o have four forms: alto, alta, altos, altas. Adjectives ending in -e or in a consonant have only two — singular and plural — and don't change for gender: grande, grandes; azul, azules.",
      "Nationalities ending in a consonant are the exception: they do add -a for the feminine (inglés, inglesa; español, española).",
      "Most adjectives come after the noun: 'una casa grande', 'un vino blanco', 'la comida mexicana'. Colours and nationalities always do.",
      "A few very common ones can come before, and some shorten when they stand before a masculine singular noun: bueno → buen (un buen amigo), malo → mal (mal tiempo), primero → primer, tercero → tercer. 'Grande' shortens to 'gran' before any singular noun and then means 'great' rather than 'big'.",
      "'Very' is 'muy' before an adjective (muy caro). 'Mucho' goes with nouns and agrees with them: mucho calor, mucha gente, muchos amigos, muchas gracias.",
    ],
    tables: [
      {
        caption: "Four-form and two-form adjectives",
        headers: ["", "Masculine", "Feminine"],
        rows: [
          { cells: ["singular", "un amigo alto", "una amiga alta"] },
          { cells: ["plural", "unos amigos altos", "unas amigas altas"] },
          { cells: ["singular", "un abrigo grande", "una casa grande"], note: "-e adjectives don't change for gender." },
          { cells: ["plural", "unos abrigos azules", "unas camisas azules"] },
        ],
      },
      {
        caption: "Short forms before a masculine singular noun",
        headers: ["Full form", "Short form", "Example"],
        rows: [
          { cells: ["bueno", "buen", "Hace buen tiempo."] },
          { cells: ["malo", "mal", "Hace mal tiempo."] },
          { cells: ["primero", "primer", "el primer piso"] },
          { cells: ["tercero", "tercer", "el tercer día"] },
        ],
      },
    ],
    trap: "Putting the adjective first, English-style ('una blanca camisa'), and using 'muy' with nouns ('muy calor'). It's 'una camisa blanca' and 'mucho calor'.",
    examples: [
      { target: "Mi hermano es alto.", en: "My brother is tall." },
      { target: "Mi hermana es alta.", en: "My sister is tall." },
      { target: "Tengo una camisa blanca.", en: "I have a white shirt." },
      { target: "Los zapatos negros son caros.", en: "The black shoes are expensive." },
      { target: "Es una ciudad muy bonita.", en: "It's a very pretty city." },
      { target: "Hace buen tiempo.", en: "The weather is nice." },
    ],
  },
  {
    id: "ser-y-estar",
    title: "Ser y estar",
    titleEn: "Ser and estar — two verbs for 'to be'",
    level: "A1",
    icon: "⚖️",
    canDo: "Pick the right 'to be' for identity, description, location and condition.",
    explanation: [
      "Spanish splits 'to be' in two. 'Ser' says what something is: its identity, origin, profession, character, and also the time and date. 'Estar' says how or where something is: location, mood, health, and any state that is the result of a change.",
      "A quick test: if you can ask 'what is it?' or 'what is it like, by nature?', use 'ser'. If you can ask 'where is it?' or 'how is it right now?', use 'estar'.",
      "Location always takes 'estar', even when it will never change: 'Madrid está en España'. (The one exception is events — 'La clase es en la escuela' — because an event takes place rather than sits somewhere.)",
      "Many adjectives work with both verbs and change meaning. 'Es aburrido' — he is boring. 'Está aburrido' — he is bored. 'La sopa es buena' — soup is good for you. 'La sopa está buena' — this soup tastes good.",
      "Marital status goes with 'estar' in most of the Spanish-speaking world ('Estoy casado'); 'ser' is also heard. Being dead, logically or not, is 'estar' too.",
    ],
    tables: [
      {
        caption: "ser — what something is",
        headers: ["Person", "Form"],
        rows: conjugation(["soy", "eres", "es", "somos", "sois", "son"], { 4: VOSOTROS_NOTE }),
      },
      {
        caption: "estar — where and how something is",
        headers: ["Person", "Form"],
        rows: conjugation(["estoy", "estás", "está", "estamos", "estáis", "están"], {
          1: "The written accents matter: 'esta' without one means 'this'.",
          4: VOSOTROS_NOTE,
        }),
      },
      {
        caption: "Which one?",
        headers: ["Use", "Verb", "Example"],
        rows: [
          { cells: ["name, identity", "ser", "Soy Ana."] },
          { cells: ["origin, nationality", "ser", "Soy de Irlanda."] },
          { cells: ["profession", "ser", "Es profesora."] },
          { cells: ["character, appearance", "ser", "Es alto y simpático."] },
          { cells: ["time and date", "ser", "Son las dos. Hoy es lunes."] },
          { cells: ["location", "estar", "El banco está cerca."], note: "Always estar, however permanent." },
          { cells: ["mood, health", "estar", "Estoy muy bien."] },
          { cells: ["temporary state, result", "estar", "Estoy perdido. Está nublado."] },
          { cells: ["doing right now", "estar", "Está lloviendo."] },
        ],
      },
    ],
    trap: "Using 'ser' for location ('El baño es allí') and 'estar' for professions ('Estoy profesor'). Where → estar. What → ser.",
    examples: [
      { target: "Soy de Canadá.", en: "I'm from Canada." },
      { target: "Estoy en casa.", en: "I'm at home." },
      { target: "Mi madre es médica.", en: "My mother is a doctor." },
      { target: "¿Cómo estás?", en: "How are you?" },
      { target: "¿Dónde está el baño?", en: "Where is the bathroom?" },
      { target: "Son las tres y media.", en: "It's half past three." },
      { target: "La sopa está muy rica.", en: "The soup is delicious." },
    ],
  },
  {
    id: "presente-regular",
    title: "El presente: verbos regulares",
    titleEn: "Present tense — regular verbs",
    level: "A1",
    icon: "⚙️",
    canDo: "Conjugate any regular -ar, -er or -ir verb in the present.",
    explanation: [
      "Every Spanish infinitive ends in -ar, -er or -ir. To conjugate a regular verb, remove that ending and add the ending for the person. Because each person has its own ending, the pronoun becomes optional.",
      "The three groups are closer than they look. -er and -ir verbs share every ending except 'nosotros' and 'vosotros'. And in all three groups the 'yo' form ends in -o.",
      "The Spanish present covers three English tenses: 'hablo' is 'I speak', 'I do speak' and often 'I am speaking'. It is also used for fixed plans in the near future: 'Mañana trabajo' — I'm working tomorrow.",
      "Questions and negatives need no helper verb. '¿Hablas inglés?' is a statement with rising intonation; 'No hablo inglés' just puts 'no' in front.",
    ],
    tables: [
      {
        caption: "hablar (to speak) — -ar verbs",
        headers: ["Person", "Form"],
        rows: conjugation(["hablo", "hablas", "habla", "hablamos", "habláis", "hablan"], { 4: VOSOTROS_NOTE }),
      },
      {
        caption: "comer (to eat) — -er verbs",
        headers: ["Person", "Form"],
        rows: conjugation(["como", "comes", "come", "comemos", "coméis", "comen"], { 4: VOSOTROS_NOTE }),
      },
      {
        caption: "vivir (to live) — -ir verbs",
        headers: ["Person", "Form"],
        rows: conjugation(["vivo", "vives", "vive", "vivimos", "vivís", "viven"], {
          3: "The only place -ir differs from -er: -imos, not -emos.",
          4: VOSOTROS_NOTE,
        }),
      },
      {
        caption: "The endings side by side",
        headers: ["Person", "-ar", "-er", "-ir"],
        rows: [
          { cells: ["yo", "-o", "-o", "-o"] },
          { cells: ["tú", "-as", "-es", "-es"] },
          { cells: ["él / ella / usted", "-a", "-e", "-e"] },
          { cells: ["nosotros", "-amos", "-emos", "-imos"] },
          { cells: ["vosotros", "-áis", "-éis", "-ís"], note: VOSOTROS_NOTE },
          { cells: ["ellos / ustedes", "-an", "-en", "-en"] },
        ],
      },
      {
        caption: "Regular verbs from this level",
        headers: ["-ar", "-er", "-ir"],
        rows: [
          { cells: ["hablar (speak)", "comer (eat)", "vivir (live)"] },
          { cells: ["trabajar (work)", "beber (drink)", "abrir (open)"] },
          { cells: ["estudiar (study)", "leer (read)", "escribir (write)"] },
          { cells: ["tomar (take, drink)", "vender (sell)", "recibir (receive)"] },
          { cells: ["necesitar (need)", "aprender (learn)", "subir (go up)"] },
          { cells: ["comprar (buy)", "correr (run)", ""] },
          { cells: ["llevar (carry, wear)", "", ""] },
          { cells: ["cenar, desayunar", "", ""] },
        ],
      },
    ],
    trap: "Using the infinitive as if it were the verb — 'yo hablar español' — or carrying the 'he' form everywhere. Each person has an ending; the -o of 'yo' is the one to nail first.",
    examples: [
      { target: "Hablo español e inglés.", en: "I speak Spanish and English." },
      { target: "¿Dónde trabajas?", en: "Where do you work?" },
      { target: "Mi hermana estudia en Madrid.", en: "My sister studies in Madrid." },
      { target: "Comemos a las dos.", en: "We eat at two." },
      { target: "Mis padres viven en Londres.", en: "My parents live in London." },
      { target: "No bebo café por la noche.", en: "I don't drink coffee in the evening." },
    ],
  },
  {
    id: "verbos-irregulares",
    title: "Verbos irregulares clave",
    titleEn: "Key irregular verbs",
    level: "A1",
    icon: "⚡",
    canDo: "Use tener, ir, hacer and the other everyday verbs that don't follow the pattern.",
    explanation: [
      "The most-used verbs are the least regular — in every language. These few carry a huge share of everyday Spanish, so they are worth knowing cold. (Ser and estar have their own guide.)",
      "'Tener' (to have) is used for possession, for age ('Tengo treinta años'), for a set of physical states that English expresses with 'to be' ('Tengo hambre, sed, frío, calor, sueño'), and with 'que' for obligation ('Tengo que trabajar').",
      "'Ir' (to go) is irregular in every form. It is followed by 'a' for a destination ('Voy a la playa') and by 'a' plus an infinitive for the future ('Voy a estudiar').",
      "'Hacer' (to do, to make) is only irregular in the 'yo' form — 'hago' — and it is the verb the weather uses: 'Hace calor'.",
      "A whole family of verbs is regular except for a -g- in the 'yo' form: hago, salgo, pongo, tengo, vengo, digo, traigo. A few others have their own odd 'yo' form: sé (saber), veo (ver), doy (dar).",
    ],
    tables: [
      {
        caption: "tener (to have)",
        headers: ["Person", "Form"],
        rows: conjugation(["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"], {
          0: "The -g- appears only here.",
          4: VOSOTROS_NOTE,
        }),
      },
      {
        caption: "ir (to go)",
        headers: ["Person", "Form"],
        rows: conjugation(["voy", "vas", "va", "vamos", "vais", "van"], {
          3: "'Vamos' on its own also means 'let's go'.",
          4: VOSOTROS_NOTE,
        }),
      },
      {
        caption: "hacer (to do, to make)",
        headers: ["Person", "Form"],
        rows: conjugation(["hago", "haces", "hace", "hacemos", "hacéis", "hacen"], { 4: VOSOTROS_NOTE }),
      },
      {
        caption: "venir (to come)",
        headers: ["Person", "Form"],
        rows: conjugation(["vengo", "vienes", "viene", "venimos", "venís", "vienen"], { 4: VOSOTROS_NOTE }),
      },
      {
        caption: "decir (to say)",
        headers: ["Person", "Form"],
        rows: conjugation(["digo", "dices", "dice", "decimos", "decís", "dicen"], { 4: VOSOTROS_NOTE }),
      },
      {
        caption: "Irregular only in the 'yo' form",
        headers: ["Infinitive", "yo", "tú (regular from here on)"],
        rows: [
          { cells: ["hacer (do, make)", "hago", "haces"] },
          { cells: ["salir (go out, leave)", "salgo", "sales"] },
          { cells: ["poner (put)", "pongo", "pones"] },
          { cells: ["traer (bring)", "traigo", "traes"] },
          { cells: ["saber (know a fact)", "sé", "sabes"] },
          { cells: ["ver (see)", "veo", "ves"] },
          { cells: ["dar (give)", "doy", "das"] },
        ],
      },
    ],
    trap: "Saying 'soy treinta años' or 'estoy hambre'. Age, hunger, thirst, cold and heat are all things you have: 'Tengo treinta años', 'Tengo hambre'.",
    examples: [
      { target: "Tengo dos hijos.", en: "I have two children." },
      { target: "¿Cuántos años tienes?", en: "How old are you?" },
      { target: "Voy al trabajo en metro.", en: "I go to work by metro." },
      { target: "¿Qué haces los sábados?", en: "What do you do on Saturdays?" },
      { target: "No sé.", en: "I don't know." },
      { target: "Salgo de casa a las ocho.", en: "I leave home at eight." },
      { target: "¿Vienes a mi casa mañana?", en: "Are you coming to my place tomorrow?" },
    ],
  },
  {
    id: "cambio-de-raiz",
    title: "Verbos con cambio de raíz",
    titleEn: "Stem-changing verbs",
    level: "A1",
    icon: "🥾",
    canDo: "Conjugate querer, poder, empezar, volver and their kind.",
    explanation: [
      "In a large group of verbs the last vowel of the stem changes whenever the stress falls on it. The endings stay perfectly regular. There are three patterns: e → ie (querer → quiero), o → ue (poder → puedo), and e → i (pedir → pido).",
      "The stress falls on the stem in four of the six forms: yo, tú, él and ellos. In the 'nosotros' and 'vosotros' forms the stress moves to the ending, so the stem relaxes back to normal: queremos, podemos, pedimos. Draw a line round the four changed forms in a table and you get a boot shape — which is why they are called boot verbs.",
      "'Querer' and 'poder' are followed directly by an infinitive: 'Quiero comer', 'No puedo ir'. So is 'preferir'. 'Empezar' needs 'a' first: 'Empiezo a trabajar'.",
      "You cannot tell from the infinitive whether a verb changes; it has to be learned with the verb. Dictionaries show it in brackets: querer (ie), volver (ue).",
    ],
    tables: [
      {
        caption: "querer (to want) — e → ie",
        headers: ["Person", "Form"],
        rows: conjugation(["quiero", "quieres", "quiere", "queremos", "queréis", "quieren"], {
          3: "No change: the stress is on the ending.",
          4: VOSOTROS_NOTE,
        }),
      },
      {
        caption: "poder (to be able to, can) — o → ue",
        headers: ["Person", "Form"],
        rows: conjugation(["puedo", "puedes", "puede", "podemos", "podéis", "pueden"], {
          3: "No change: the stress is on the ending.",
          4: VOSOTROS_NOTE,
        }),
      },
      {
        caption: "pedir (to ask for, to order) — e → i",
        headers: ["Person", "Form"],
        rows: conjugation(["pido", "pides", "pide", "pedimos", "pedís", "piden"], { 4: VOSOTROS_NOTE }),
      },
      {
        caption: "Common stem-changing verbs",
        headers: ["e → ie", "o → ue", "e → i"],
        rows: [
          { cells: ["querer → quiero (want)", "poder → puedo (can)", "pedir → pido (ask for)"] },
          { cells: ["empezar → empiezo (start)", "volver → vuelvo (return)", "repetir → repito (repeat)"] },
          { cells: ["entender → entiendo (understand)", "dormir → duermo (sleep)", "seguir → sigo (continue)"] },
          { cells: ["preferir → prefiero (prefer)", "almorzar → almuerzo (have lunch)", ""] },
          { cells: ["pensar → pienso (think)", "costar → cuesta (cost)", ""] },
          { cells: ["cerrar → cierro (close)", "acostarse → me acuesto (go to bed)", ""] },
          { cells: ["nevar → nieva (snow)", "llover → llueve (rain)", ""] },
        ],
      },
    ],
    trap: "Changing the stem in the 'nosotros' form: 'quieremos', 'puedemos'. The change only happens under stress — it's 'queremos', 'podemos'.",
    examples: [
      { target: "Quiero un café, por favor.", en: "I want a coffee, please." },
      { target: "¿Puedes repetir?", en: "Can you repeat?" },
      { target: "No entiendo.", en: "I don't understand." },
      { target: "Empiezo a trabajar a las nueve.", en: "I start work at nine." },
      { target: "¿Cuánto cuesta?", en: "How much does it cost?" },
      { target: "Queremos una mesa para cuatro.", en: "We want a table for four." },
      { target: "Vuelvo a casa a las seis.", en: "I get back home at six." },
    ],
  },
  {
    id: "verbos-reflexivos",
    title: "Los verbos reflexivos",
    titleEn: "Reflexive verbs",
    level: "A1",
    icon: "🪞",
    canDo: "Talk about your daily routine with verbs like levantarse and llamarse.",
    explanation: [
      "A reflexive verb is one where the person does the action to themselves. In the dictionary its infinitive ends in -se: levantarse (to get oneself up), llamarse (to call oneself), acostarse (to put oneself to bed).",
      "To conjugate it, take off the -se, conjugate the verb as normal, and put the matching pronoun in front: me, te, se, nos, os, se. 'Me levanto', 'te levantas', 'se levanta'.",
      "Much of the daily routine is reflexive in Spanish where English uses 'get': levantarse (get up), ducharse (have a shower), vestirse (get dressed), acostarse (go to bed).",
      "When the reflexive verb is an infinitive after another verb, the pronoun may be attached to the end of it or placed before the first verb — both are correct: 'Tengo que levantarme' or 'Me tengo que levantar'.",
    ],
    tables: [
      {
        caption: "levantarse (to get up)",
        headers: ["Person", "Form"],
        rows: conjugation(
          ["me levanto", "te levantas", "se levanta", "nos levantamos", "os levantáis", "se levantan"],
          { 4: VOSOTROS_NOTE }
        ),
      },
      {
        caption: "llamarse (to be called)",
        headers: ["Person", "Form"],
        rows: conjugation(
          ["me llamo", "te llamas", "se llama", "nos llamamos", "os llamáis", "se llaman"],
          { 4: VOSOTROS_NOTE }
        ),
      },
    ],
    trap: "Dropping the pronoun — 'Levanto a las siete' — or translating it as 'myself'. 'Me levanto' is simply 'I get up'.",
    examples: [
      { target: "Me llamo Ana.", en: "My name is Ana." },
      { target: "¿Cómo se llama usted?", en: "What is your name? (formal)" },
      { target: "Me levanto a las siete.", en: "I get up at seven." },
      { target: "¿A qué hora te acuestas?", en: "What time do you go to bed?" },
      { target: "Mi hijo se levanta a las ocho.", en: "My son gets up at eight." },
    ],
  },
  {
    id: "gustar",
    title: "Gustar",
    titleEn: "Gustar — saying what you like",
    level: "A1",
    icon: "❤️",
    canDo: "Say what you and other people like and don't like.",
    explanation: [
      "'Gustar' doesn't mean 'to like' — it means 'to be pleasing'. So the sentence is built the other way round from English: the thing liked is the subject, and the person who likes it is an indirect object. 'Me gusta el café' is literally 'Coffee is pleasing to me'.",
      "Because of that, you only ever need two forms. 'Gusta' when the thing liked is singular or a verb: 'Me gusta el vino', 'Me gusta cocinar'. 'Gustan' when it is plural: 'Me gustan las manzanas'.",
      "The person is shown by a pronoun in front: me, te, le, nos, os, les. 'Le' and 'les' are ambiguous — to him, to her, to you (formal), to them — so you can add 'a' plus the person to make it clear or to add emphasis: 'A María le gusta el té', 'A mí me gusta, a él no'.",
      "The thing liked always keeps its article: 'Me gusta la música', never 'Me gusta música'.",
      "'Encantar' (to love, of things) works identically: 'Me encanta el chocolate', 'Me encantan las frutas'.",
    ],
    tables: [
      {
        caption: "Who likes it",
        headers: ["For emphasis (optional)", "Pronoun", "Verb", "English"],
        rows: [
          { cells: ["a mí", "me", "gusta / gustan", "I like"] },
          { cells: ["a ti", "te", "gusta / gustan", "you like (informal)"] },
          { cells: ["a él / a ella / a usted", "le", "gusta / gustan", "he / she likes, you like (formal)"] },
          { cells: ["a nosotros", "nos", "gusta / gustan", "we like"] },
          { cells: ["a vosotros", "os", "gusta / gustan", "you (plural) like"], note: VOSOTROS_NOTE },
          { cells: ["a ellos / a ustedes", "les", "gusta / gustan", "they like, you (plural) like"] },
        ],
      },
      {
        caption: "gusta or gustan?",
        headers: ["What is liked", "Form", "Example"],
        rows: [
          { cells: ["one thing", "gusta", "Me gusta el queso."] },
          { cells: ["an activity (infinitive)", "gusta", "Me gusta cocinar."] },
          { cells: ["several things", "gustan", "Me gustan los tomates."] },
        ],
      },
    ],
    trap: "'Yo gusto el café'. The person is never the subject. And the agreeing answer is 'A mí también' (me too) or 'A mí tampoco' (me neither) — not 'Yo también'.",
    examples: [
      { target: "Me gusta el té.", en: "I like tea." },
      { target: "Me gustan las naranjas.", en: "I like oranges." },
      { target: "¿Te gusta cocinar?", en: "Do you like cooking?" },
      { target: "No me gusta el invierno.", en: "I don't like winter." },
      { target: "A mi madre le gusta el vino.", en: "My mother likes wine." },
      { target: "Nos gusta mucho la playa.", en: "We really like the beach." },
      { target: "Me encanta el verano.", en: "I love summer." },
    ],
  },
  {
    id: "negacion",
    title: "La negación",
    titleEn: "Negation",
    level: "A1",
    icon: "🚫",
    canDo: "Make any sentence negative, and use never, nothing and nobody.",
    explanation: [
      "To make a sentence negative, put 'no' directly before the verb. That is all — there is no equivalent of 'do' or 'does'. 'Hablo' → 'No hablo'.",
      "If there are pronouns in front of the verb (me, te, se, lo, la…), 'no' goes before them too: 'No me gusta', 'No lo sé', 'No me levanto'.",
      "'No' also means 'no' as an answer, so a negative reply often has two: 'No, no tengo hermanos'.",
      "Spanish uses double negatives, and they are correct. Negative words — nada (nothing), nunca (never), nadie (nobody), tampoco (neither) — can go before the verb on their own, or after the verb with 'no' in front: 'Nunca desayuno' or 'No desayuno nunca'. What you cannot do is put one after the verb without 'no'.",
      "After a negative, the indefinite article is usually dropped: 'No tengo coche', 'No necesito bolsa'.",
    ],
    tables: [
      {
        caption: "Negative words",
        headers: ["Positive", "Negative", "Example"],
        rows: [
          { cells: ["algo (something)", "nada (nothing)", "No quiero nada."] },
          { cells: ["siempre (always)", "nunca (never)", "Nunca tomo café."] },
          { cells: ["alguien (someone)", "nadie (nobody)", "No hay nadie."] },
          { cells: ["también (also)", "tampoco (neither)", "Yo tampoco."] },
        ],
      },
    ],
    trap: "Leaving out 'no' when the negative word follows the verb: 'Quiero nada'. It must be 'No quiero nada'.",
    examples: [
      { target: "No hablo inglés.", en: "I don't speak English." },
      { target: "No me gusta el pescado.", en: "I don't like fish." },
      { target: "No, no tengo hermanos.", en: "No, I don't have any brothers or sisters." },
      { target: "Nunca desayuno.", en: "I never have breakfast." },
      { target: "No quiero nada, gracias.", en: "I don't want anything, thanks." },
      { target: "No puedo, tengo que trabajar.", en: "I can't, I have to work." },
    ],
  },
  {
    id: "preguntas",
    title: "Las preguntas",
    titleEn: "Asking questions",
    level: "A1",
    icon: "❓",
    canDo: "Ask yes/no questions and questions with what, where, when, how and why.",
    explanation: [
      "A yes/no question is just a statement said with a rising voice. Nothing is added and the word order need not change: 'Hablas inglés.' → '¿Hablas inglés?'. In writing, the opening ¿ warns you from the first word that a question is coming.",
      "Question words always carry a written accent: qué, quién, cómo, dónde, cuándo, cuánto, cuál, por qué. Without the accent they are different words — 'que' (that), 'como' (like, as), 'donde' (where, in a statement), 'porque' (because).",
      "After a question word, the verb comes before the subject: '¿Dónde vive tu hermano?', '¿A qué hora sale el tren?'.",
      "A preposition can never be left at the end. It goes in front of the question word: '¿De dónde eres?' (Where are you from?), '¿Con quién vives?' (Who do you live with?), '¿Para quién es?' (Who is it for?).",
      "'Qué' asks for a definition or goes directly before a noun ('¿Qué hora es?', '¿Qué significa?'). 'Cuál' picks from a set of possible answers and is what Spanish uses with 'ser' for names, numbers and addresses: '¿Cuál es tu número?'. 'Cuánto' agrees with its noun: cuánto, cuánta, cuántos, cuántas.",
    ],
    tables: [
      {
        caption: "Question words",
        headers: ["Spanish", "English", "Example"],
        rows: [
          { cells: ["¿qué?", "what?", "¿Qué hora es?"] },
          { cells: ["¿quién? / ¿quiénes?", "who?", "¿Quién es?"] },
          { cells: ["¿cómo?", "how?", "¿Cómo te llamas?"] },
          { cells: ["¿dónde?", "where?", "¿Dónde vives?"] },
          { cells: ["¿de dónde?", "where from?", "¿De dónde eres?"] },
          { cells: ["¿adónde?", "where to?", "¿Adónde vas?"] },
          { cells: ["¿cuándo?", "when?", "¿Cuándo es tu cumpleaños?"] },
          { cells: ["¿cuánto? / ¿cuánta?", "how much?", "¿Cuánto cuesta?"] },
          { cells: ["¿cuántos? / ¿cuántas?", "how many?", "¿Cuántos años tienes?"] },
          { cells: ["¿cuál? / ¿cuáles?", "which? / what?", "¿Cuál es tu dirección?"] },
          { cells: ["¿por qué?", "why?", "¿Por qué no vamos al cine?"], note: "Two words. The answer, 'porque' (because), is one." },
        ],
      },
    ],
    trap: "'¿Qué es tu número de teléfono?' — English 'what' is often 'cuál' in Spanish. And don't strand the preposition: '¿Dónde eres de?' is impossible.",
    examples: [
      { target: "¿Hablas español?", en: "Do you speak Spanish?" },
      { target: "¿Qué significa esta palabra?", en: "What does this word mean?" },
      { target: "¿De dónde eres?", en: "Where are you from?" },
      { target: "¿Cuándo es la clase?", en: "When is the class?" },
      { target: "¿Cuál es tu número de teléfono?", en: "What's your phone number?" },
      { target: "¿Cuántas habitaciones tiene tu casa?", en: "How many bedrooms does your house have?" },
      { target: "¿Con quién vives?", en: "Who do you live with?" },
    ],
  },
  {
    id: "posesivos",
    title: "Los posesivos",
    titleEn: "Possessives",
    level: "A1",
    icon: "🔑",
    canDo: "Say my, your, his, her, our and their.",
    explanation: [
      "Possessives go before the noun and agree with the thing owned, not with the owner. 'Mi', 'tu' and 'su' only add -s for a plural noun: mi libro, mis libros. They don't change for gender.",
      "'Nuestro' (our) and 'vuestro' (your, in Spain) behave like ordinary -o adjectives and have four forms: nuestro hijo, nuestra casa, nuestros hijos, nuestras casas.",
      "'Su' is the tricky one: it means his, her, its, their, and also your when you are speaking to 'usted' or 'ustedes'. Context normally makes it clear; when it doesn't, Spanish says 'de' plus the person instead: 'la casa de ella', 'el libro de usted'.",
      "There is no apostrophe-s. Possession by a named person is always 'de': 'la casa de María' (María's house), 'el hermano de mi amigo' (my friend's brother).",
      "'Tu' (your) has no accent; 'tú' (you) does. Same with 'mi' (my) and 'mí' (me, after a preposition).",
    ],
    tables: [
      {
        caption: "Possessive adjectives",
        headers: ["Owner", "Singular noun", "Plural noun"],
        rows: [
          { cells: ["yo", "mi", "mis"] },
          { cells: ["tú", "tu", "tus"] },
          { cells: ["él / ella / usted", "su", "sus"], note: "his, her, its, your (formal)" },
          { cells: ["nosotros", "nuestro / nuestra", "nuestros / nuestras"], note: "Agrees in gender with the thing owned." },
          { cells: ["vosotros", "vuestro / vuestra", "vuestros / vuestras"], note: VOSOTROS_NOTE },
          { cells: ["ellos / ellas / ustedes", "su", "sus"], note: "their, your (plural)" },
        ],
      },
    ],
    trap: "Making the possessive agree with the owner: 'sus casa' for 'their house'. One house → 'su casa', whoever owns it. Several houses → 'sus casas'.",
    examples: [
      { target: "Mi madre se llama Elena.", en: "My mother is called Elena." },
      { target: "Mis padres viven en Madrid.", en: "My parents live in Madrid." },
      { target: "¿Cuál es tu dirección?", en: "What's your address?" },
      { target: "Nuestra casa es pequeña.", en: "Our house is small." },
      { target: "Aquí tiene su cambio.", en: "Here is your change. (formal)" },
      { target: "Es la casa de María.", en: "It's María's house." },
    ],
  },
  {
    id: "hay-y-estar",
    title: "Hay y está",
    titleEn: "Hay versus está — there is, and where it is",
    level: "A1",
    icon: "📍",
    canDo: "Say what exists somewhere, and say where a specific thing is.",
    explanation: [
      "'Hay' means both 'there is' and 'there are'. It never changes: 'Hay un banco', 'Hay dos bancos'. It introduces something new — you are saying that it exists.",
      "'Está' and 'están' locate something specific that both speakers already have in mind: 'El banco está en la plaza'.",
      "The words that follow tell you which to use. After 'hay' come un / una, numbers, mucho, or a bare noun: 'Hay una farmacia', 'Hay tres habitaciones', 'Hay mucha gente', 'No hay leche'. After 'está' come el / la, mi / tu / su, or a name: 'La farmacia está allí', '¿Dónde está María?'.",
      "So the natural pair when you're lost is: '¿Hay un banco cerca de aquí?' — 'Sí, hay uno. Está al lado del supermercado.'",
      "Positions are given with estar plus a place word, and most place words need 'de' before a noun: cerca de, lejos de, al lado de, encima de, debajo de, delante de, detrás de, entre, en.",
    ],
    tables: [
      {
        caption: "hay or está?",
        headers: ["", "hay", "está / están"],
        rows: [
          { cells: ["Meaning", "there is / there are", "it is / they are (located)"] },
          { cells: ["Followed by", "un, una, dos, mucho, no article", "el, la, mi, tu, a name"] },
          { cells: ["Example", "Hay un cine en la plaza.", "El cine está en la plaza."] },
          { cells: ["Question", "¿Hay un baño aquí?", "¿Dónde está el baño?"] },
        ],
      },
      {
        caption: "Where things are",
        headers: ["Spanish", "English"],
        rows: [
          { cells: ["en", "in / on / at"] },
          { cells: ["cerca de", "near"] },
          { cells: ["lejos de", "far from"] },
          { cells: ["al lado de", "next to"] },
          { cells: ["encima de", "on top of"] },
          { cells: ["debajo de", "under"] },
          { cells: ["delante de", "in front of"] },
          { cells: ["detrás de", "behind"] },
          { cells: ["entre", "between"] },
          { cells: ["a la derecha / a la izquierda", "on the right / on the left"] },
        ],
      },
    ],
    trap: "'Hay el banco en la plaza.' 'Hay' cannot take el / la. Either 'Hay un banco en la plaza' or 'El banco está en la plaza'.",
    examples: [
      { target: "¿Hay un banco cerca de aquí?", en: "Is there a bank near here?" },
      { target: "Hay una farmacia en la plaza.", en: "There's a pharmacy in the square." },
      { target: "La farmacia está al lado del banco.", en: "The pharmacy is next to the bank." },
      { target: "No hay leche.", en: "There's no milk." },
      { target: "¿Dónde están mis llaves?", en: "Where are my keys?" },
      { target: "El gato está debajo de la mesa.", en: "The cat is under the table." },
    ],
  },
  {
    id: "ir-a-infinitivo",
    title: "Ir a + infinitivo",
    titleEn: "The future with ir a",
    level: "A1",
    icon: "🔮",
    canDo: "Say what you are going to do.",
    explanation: [
      "The everyday way to talk about the future is exactly like English 'going to': the present of 'ir', then 'a', then an infinitive. 'Voy a estudiar' — I'm going to study.",
      "Only 'ir' is conjugated. The second verb stays in the infinitive whoever the subject is: voy a comer, vas a comer, va a comer.",
      "The 'a' is compulsory and easy to swallow, especially before a verb beginning with a-: 'Voy a hacer', 'Va a abrir'.",
      "It works for plans ('Mañana voy a visitar a mis padres'), for predictions ('Va a llover') and for intentions ('Voy a aprender español').",
      "For something fixed and soon, the plain present tense is also normal, usually with a time word: 'Mañana trabajo', 'Nos vemos a las ocho'.",
      "'Vamos a' plus an infinitive is also how you say 'let's': 'Vamos a comer' — we're going to eat, or let's eat.",
    ],
    tables: [
      {
        caption: "ir a + infinitive",
        headers: ["Person", "Form"],
        rows: conjugation(
          ["voy a cenar", "vas a cenar", "va a cenar", "vamos a cenar", "vais a cenar", "van a cenar"],
          { 4: VOSOTROS_NOTE }
        ),
      },
      {
        caption: "Time words for the future",
        headers: ["Spanish", "English"],
        rows: [
          { cells: ["hoy", "today"] },
          { cells: ["esta noche", "tonight"] },
          { cells: ["mañana", "tomorrow"] },
          { cells: ["el sábado", "on Saturday"] },
          { cells: ["este fin de semana", "this weekend"] },
          { cells: ["la próxima semana", "next week"] },
        ],
      },
    ],
    trap: "Dropping the 'a' ('Voy comer') or conjugating both verbs ('Voy a como'). Conjugated ir + a + untouched infinitive.",
    examples: [
      { target: "Voy a estudiar español.", en: "I'm going to study Spanish." },
      { target: "¿Qué vas a hacer mañana?", en: "What are you going to do tomorrow?" },
      { target: "Mañana va a llover.", en: "It's going to rain tomorrow." },
      { target: "Vamos a cenar en un restaurante.", en: "We're going to have dinner in a restaurant." },
      { target: "Voy a pagar con tarjeta.", en: "I'm going to pay by card." },
      { target: "Mis padres van a venir el sábado.", en: "My parents are going to come on Saturday." },
    ],
  },
];
