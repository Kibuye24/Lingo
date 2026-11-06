import type { LanguageCode } from './languages'

type Line = [text: string, translation: string]

export type TopicId = 'smalltalk' | 'directions' | 'weather' | 'plans' | 'meeting' | 'cafe'

export interface SpeakTopic {
  id: TopicId
  title: string
  /** Big typographic hook on the topic card */
  hook: string
  /** Lingo's opening line */
  opener: Line
  /** Suggested replies for when the learner gets stuck */
  replies: Line[]
}

/** "Let's talk" in each language — the headline of the free-talk card. */
export const LETS_TALK: Record<LanguageCode, string> = { fr: 'Parlons.', es: 'Hablemos.', de: 'Reden wir.', it: 'Parliamo.', nl: 'Praat mee.', sw: 'Tuongee.' }

const T = (id: TopicId, title: string, hook: string, opener: Line, replies: Line[]): SpeakTopic => ({ id, title, hook, opener, replies })

/** Conversation starters. Static for now; an AI conversation partner would take over from the opener. */
export const SPEAK_TOPICS: Record<LanguageCode, SpeakTopic[]> = {
  fr: [
    T('smalltalk', 'Small talk', 'Ça va ?', ['Salut ! Ça va aujourd’hui ?', 'Hi! How’s it going today?'], [['Ça va bien, merci. Et toi ?', 'I’m good, thanks. And you?'], ['Pas mal, un peu fatigué.', 'Not bad, a bit tired.']]),
    T('directions', 'Asking for directions', 'Où est… ?', ['Bonjour ! Vous cherchez quelque chose ?', 'Hello! Are you looking for something?'], [['Oui, où est le métro ?', 'Yes, where is the metro?'], ['C’est loin d’ici ?', 'Is it far from here?']]),
    T('weather', 'The weather', 'Il fait beau !', ['Il fait beau aujourd’hui, non ?', 'Nice weather today, isn’t it?'], [['Oui, il fait chaud !', 'Yes, it’s hot!'], ['Oui, mais il y a du vent.', 'Yes, but it’s windy.']]),
    T('plans', 'Making plans', 'On se voit ?', ['Tu fais quoi ce soir ?', 'What are you doing tonight?'], [['Rien de spécial. On prend un verre ?', 'Nothing special. Shall we get a drink?'], ['Je travaille, mais demain ça va.', 'I’m working, but tomorrow works.']]),
    T('meeting', 'Meeting someone', 'Enchanté', ['Bonjour, je m’appelle Claire. Et vous ?', 'Hello, I’m Claire. And you?'], [['Enchanté, je m’appelle Sam.', 'Nice to meet you, I’m Sam.'], ['Je viens du Canada.', 'I’m from Canada.']]),
    T('cafe', 'At the café', 'Un café ?', ['Bonjour ! Qu’est-ce que je vous sers ?', 'Hello! What can I get you?'], [['Un café, s’il vous plaît.', 'A coffee, please.'], ['Un croissant aussi.', 'A croissant too.']]),
  ],
  es: [
    T('smalltalk', 'Small talk', '¿Qué tal?', ['¡Hola! ¿Qué tal el día?', 'Hi! How’s your day going?'], [['Muy bien, ¿y tú?', 'Very good, and you?'], ['Bien, un poco cansado.', 'Good, a bit tired.']]),
    T('directions', 'Asking for directions', '¿Dónde está…?', ['¡Hola! ¿Busca algo?', 'Hi! Are you looking for something?'], [['Sí, ¿dónde está el metro?', 'Yes, where is the metro?'], ['¿Está lejos de aquí?', 'Is it far from here?']]),
    T('weather', 'The weather', '¡Qué calor!', ['Hace buen tiempo hoy, ¿verdad?', 'Nice weather today, right?'], [['Sí, ¡hace mucho calor!', 'Yes, it’s very hot!'], ['Sí, pero hace viento.', 'Yes, but it’s windy.']]),
    T('plans', 'Making plans', '¿Quedamos?', ['¿Qué haces esta noche?', 'What are you doing tonight?'], [['Nada especial. ¿Tomamos algo?', 'Nothing special. Shall we get a drink?'], ['Trabajo, pero mañana sí.', 'I’m working, but tomorrow works.']]),
    T('meeting', 'Meeting someone', 'Mucho gusto', ['Hola, me llamo Lucía. ¿Y tú?', 'Hi, I’m Lucía. And you?'], [['Mucho gusto, me llamo Sam.', 'Nice to meet you, I’m Sam.'], ['Soy de Canadá.', 'I’m from Canada.']]),
    T('cafe', 'At the café', '¿Un café?', ['¡Hola! ¿Qué te pongo?', 'Hi! What can I get you?'], [['Un café con leche, por favor.', 'A coffee with milk, please.'], ['Y un vaso de agua.', 'And a glass of water.']]),
  ],
  de: [
    T('smalltalk', 'Small talk', 'Wie geht’s?', ['Hallo! Wie geht’s dir heute?', 'Hi! How are you today?'], [['Gut, danke. Und dir?', 'Good, thanks. And you?'], ['Nicht schlecht, ein bisschen müde.', 'Not bad, a bit tired.']]),
    T('directions', 'Asking for directions', 'Wo ist…?', ['Hallo! Suchen Sie etwas?', 'Hello! Are you looking for something?'], [['Ja, wo ist die U-Bahn?', 'Yes, where is the underground?'], ['Ist es weit von hier?', 'Is it far from here?']]),
    T('weather', 'The weather', 'Schön heute!', ['Schönes Wetter heute, oder?', 'Nice weather today, right?'], [['Ja, es ist warm!', 'Yes, it’s warm!'], ['Ja, aber es ist windig.', 'Yes, but it’s windy.']]),
    T('plans', 'Making plans', 'Treffen wir uns?', ['Was machst du heute Abend?', 'What are you doing tonight?'], [['Nichts Besonderes. Trinken wir was?', 'Nothing special. Shall we get a drink?'], ['Ich arbeite, aber morgen geht’s.', 'I’m working, but tomorrow works.']]),
    T('meeting', 'Meeting someone', 'Freut mich', ['Hallo, ich heiße Lena. Und Sie?', 'Hello, I’m Lena. And you?'], [['Freut mich, ich heiße Sam.', 'Nice to meet you, I’m Sam.'], ['Ich komme aus Kanada.', 'I’m from Canada.']]),
    T('cafe', 'At the café', 'Kaffee?', ['Hallo! Was darf’s sein?', 'Hello! What would you like?'], [['Einen Kaffee, bitte.', 'A coffee, please.'], ['Und ein Stück Kuchen.', 'And a piece of cake.']]),
  ],
  it: [
    T('smalltalk', 'Small talk', 'Come va?', ['Ciao! Come va oggi?', 'Hi! How’s it going today?'], [['Bene, grazie. E tu?', 'Good, thanks. And you?'], ['Non c’è male, un po’ stanco.', 'Not bad, a bit tired.']]),
    T('directions', 'Asking for directions', 'Dov’è…?', ['Buongiorno! Cerca qualcosa?', 'Good morning! Are you looking for something?'], [['Sì, dov’è la metro?', 'Yes, where is the metro?'], ['È lontano da qui?', 'Is it far from here?']]),
    T('weather', 'The weather', 'Che bel tempo!', ['Che bel tempo oggi, vero?', 'Lovely weather today, right?'], [['Sì, fa caldo!', 'Yes, it’s hot!'], ['Sì, ma c’è vento.', 'Yes, but it’s windy.']]),
    T('plans', 'Making plans', 'Ci vediamo?', ['Cosa fai stasera?', 'What are you doing tonight?'], [['Niente di speciale. Prendiamo qualcosa?', 'Nothing special. Shall we get a drink?'], ['Lavoro, ma domani sì.', 'I’m working, but tomorrow works.']]),
    T('meeting', 'Meeting someone', 'Piacere', ['Ciao, mi chiamo Giulia. E tu?', 'Hi, I’m Giulia. And you?'], [['Piacere, mi chiamo Sam.', 'Nice to meet you, I’m Sam.'], ['Sono del Canada.', 'I’m from Canada.']]),
    T('cafe', 'At the café', 'Un caffè?', ['Buongiorno! Cosa le porto?', 'Good morning! What can I bring you?'], [['Un caffè, per favore.', 'An espresso, please.'], ['E un cornetto.', 'And a croissant.']]),
  ],
  nl: [
    T('smalltalk', 'Small talk', 'Hoe gaat het?', ['Hoi! Hoe gaat het vandaag?', 'Hi! How’s it going today?'], [['Goed, dank je. En met jou?', 'Good, thanks. And you?'], ['Prima, een beetje moe.', 'Fine, a bit tired.']]),
    T('directions', 'Asking for directions', 'Waar is…?', ['Hallo! Zoekt u iets?', 'Hello! Are you looking for something?'], [['Ja, waar is het station?', 'Yes, where is the station?'], ['Is het ver van hier?', 'Is it far from here?']]),
    T('weather', 'The weather', 'Lekker weer!', ['Lekker weer vandaag, hè?', 'Lovely weather today, isn’t it?'], [['Ja, het is warm!', 'Yes, it’s warm!'], ['Ja, maar het waait.', 'Yes, but it’s windy.']]),
    T('plans', 'Making plans', 'Spreken we af?', ['Wat doe je vanavond?', 'What are you doing tonight?'], [['Niets bijzonders. Zullen we iets drinken?', 'Nothing special. Shall we get a drink?'], ['Ik werk, maar morgen kan ik.', 'I’m working, but tomorrow works.']]),
    T('meeting', 'Meeting someone', 'Aangenaam', ['Hallo, ik ben Sanne. En jij?', 'Hello, I’m Sanne. And you?'], [['Aangenaam, ik ben Sam.', 'Nice to meet you, I’m Sam.'], ['Ik kom uit Canada.', 'I’m from Canada.']]),
    T('cafe', 'At the café', 'Koffie?', ['Hallo! Wat mag het zijn?', 'Hello! What would you like?'], [['Een koffie, alstublieft.', 'A coffee, please.'], ['En een stuk appeltaart.', 'And a slice of apple pie.']]),
  ],
  sw: [
    T('smalltalk', 'Small talk', 'Habari?', ['Habari yako leo?', 'How are you today?'], [['Nzuri sana, asante. Na wewe?', 'Very good, thanks. And you?'], ['Salama, nimechoka kidogo.', 'Fine, I’m a little tired.']]),
    T('directions', 'Asking for directions', 'Iko wapi…?', ['Habari! Unatafuta nini?', 'Hello! What are you looking for?'], [['Kituo cha basi kiko wapi?', 'Where is the bus station?'], ['Ni mbali kutoka hapa?', 'Is it far from here?']]),
    T('weather', 'The weather', 'Jua kali!', ['Leo kuna jua kali, sivyo?', 'It’s very sunny today, isn’t it?'], [['Ndiyo, kuna joto sana!', 'Yes, it’s very hot!'], ['Ndiyo, lakini kuna upepo.', 'Yes, but it’s windy.']]),
    T('plans', 'Making plans', 'Tukutane?', ['Unafanya nini jioni hii?', 'What are you doing this evening?'], [['Hakuna kitu. Tunywe kitu?', 'Nothing. Shall we have a drink?'], ['Ninafanya kazi, lakini kesho inawezekana.', 'I’m working, but tomorrow works.']]),
    T('meeting', 'Meeting someone', 'Karibu!', ['Habari, jina langu ni Neema. Na wewe?', 'Hello, my name is Neema. And you?'], [['Nafurahi kukutana nawe, mimi ni Sam.', 'Nice to meet you, I’m Sam.'], ['Ninatoka Kanada.', 'I’m from Canada.']]),
    T('cafe', 'At the café', 'Chai?', ['Karibu! Unataka nini?', 'Welcome! What would you like?'], [['Chai na maziwa, tafadhali.', 'Tea with milk, please.'], ['Na mandazi mawili.', 'And two mandazi.']]),
  ],
}

// ── Translate (travel companion) ────────────────────────────────────────────

/** A sample result so the translate screen can show what a real result will look like. */
export const DEMO_TRANSLATION: { source: string; target: Record<LanguageCode, string> } = {
  source: 'Where is the nearest metro station?',
  target: {
    fr: 'Où est la station de métro la plus proche ?',
    es: '¿Dónde está la estación de metro más cercana?',
    de: 'Wo ist die nächste U-Bahn-Station?',
    it: 'Dov’è la stazione della metro più vicina?',
    nl: 'Waar is het dichtstbijzijnde metrostation?',
    sw: 'Kituo cha treni kilicho karibu zaidi kiko wapi?',
  },
}

export type TravelCategory = 'around' | 'eating' | 'hotel' | 'emergency'

export const TRAVEL_CATEGORIES: { id: TravelCategory; label: string }[] = [
  { id: 'around', label: 'Getting around' },
  { id: 'eating', label: 'Eating out' },
  { id: 'hotel', label: 'Hotel' },
  { id: 'emergency', label: 'Emergency' },
]

/** Ready-made phrases a traveller can play or show — no typing needed. */
export const TRAVEL_PHRASES: Record<LanguageCode, Record<TravelCategory, Line[]>> = {
  fr: {
    around: [['Où est le métro ?', 'Where is the metro?'], ['Un billet, s’il vous plaît', 'One ticket, please'], ['C’est loin ?', 'Is it far?'], ['Arrêtez-vous ici', 'Stop here']],
    eating: [['Une table pour deux', 'A table for two'], ['La carte, s’il vous plaît', 'The menu, please'], ['Je suis allergique aux noix', 'I’m allergic to nuts'], ['L’addition, s’il vous plaît', 'The bill, please']],
    hotel: [['J’ai une réservation', 'I have a reservation'], ['Le petit-déjeuner est inclus ?', 'Is breakfast included?'], ['Le Wi-Fi, c’est quoi le code ?', 'What’s the Wi-Fi code?'], ['La clé, s’il vous plaît', 'The key, please']],
    emergency: [['Au secours !', 'Help!'], ['J’ai besoin d’un médecin', 'I need a doctor'], ['Appelez la police', 'Call the police'], ['Où est l’hôpital ?', 'Where is the hospital?']],
  },
  es: {
    around: [['¿Dónde está el metro?', 'Where is the metro?'], ['Un billete, por favor', 'One ticket, please'], ['¿Está lejos?', 'Is it far?'], ['Pare aquí', 'Stop here']],
    eating: [['Una mesa para dos', 'A table for two'], ['La carta, por favor', 'The menu, please'], ['Soy alérgico a los frutos secos', 'I’m allergic to nuts'], ['La cuenta, por favor', 'The bill, please']],
    hotel: [['Tengo una reserva', 'I have a reservation'], ['¿El desayuno está incluido?', 'Is breakfast included?'], ['¿Cuál es la clave del wifi?', 'What’s the Wi-Fi code?'], ['La llave, por favor', 'The key, please']],
    emergency: [['¡Socorro!', 'Help!'], ['Necesito un médico', 'I need a doctor'], ['Llame a la policía', 'Call the police'], ['¿Dónde está el hospital?', 'Where is the hospital?']],
  },
  de: {
    around: [['Wo ist die U-Bahn?', 'Where is the underground?'], ['Eine Fahrkarte, bitte', 'One ticket, please'], ['Ist es weit?', 'Is it far?'], ['Halten Sie hier', 'Stop here']],
    eating: [['Einen Tisch für zwei', 'A table for two'], ['Die Speisekarte, bitte', 'The menu, please'], ['Ich bin allergisch gegen Nüsse', 'I’m allergic to nuts'], ['Die Rechnung, bitte', 'The bill, please']],
    hotel: [['Ich habe eine Reservierung', 'I have a reservation'], ['Ist das Frühstück inklusive?', 'Is breakfast included?'], ['Wie ist das WLAN-Passwort?', 'What’s the Wi-Fi password?'], ['Den Schlüssel, bitte', 'The key, please']],
    emergency: [['Hilfe!', 'Help!'], ['Ich brauche einen Arzt', 'I need a doctor'], ['Rufen Sie die Polizei', 'Call the police'], ['Wo ist das Krankenhaus?', 'Where is the hospital?']],
  },
  it: {
    around: [['Dov’è la metro?', 'Where is the metro?'], ['Un biglietto, per favore', 'One ticket, please'], ['È lontano?', 'Is it far?'], ['Si fermi qui', 'Stop here']],
    eating: [['Un tavolo per due', 'A table for two'], ['Il menù, per favore', 'The menu, please'], ['Sono allergico alle noci', 'I’m allergic to nuts'], ['Il conto, per favore', 'The bill, please']],
    hotel: [['Ho una prenotazione', 'I have a reservation'], ['La colazione è inclusa?', 'Is breakfast included?'], ['Qual è la password del wifi?', 'What’s the Wi-Fi password?'], ['La chiave, per favore', 'The key, please']],
    emergency: [['Aiuto!', 'Help!'], ['Ho bisogno di un medico', 'I need a doctor'], ['Chiami la polizia', 'Call the police'], ['Dov’è l’ospedale?', 'Where is the hospital?']],
  },
  nl: {
    around: [['Waar is het station?', 'Where is the station?'], ['Een kaartje, alstublieft', 'One ticket, please'], ['Is het ver?', 'Is it far?'], ['Stop hier, alstublieft', 'Stop here, please']],
    eating: [['Een tafel voor twee', 'A table for two'], ['De kaart, alstublieft', 'The menu, please'], ['Ik ben allergisch voor noten', 'I’m allergic to nuts'], ['Mag ik de rekening?', 'Can I have the bill?']],
    hotel: [['Ik heb een reservering', 'I have a reservation'], ['Is het ontbijt inbegrepen?', 'Is breakfast included?'], ['Wat is het wifi-wachtwoord?', 'What’s the Wi-Fi password?'], ['De sleutel, alstublieft', 'The key, please']],
    emergency: [['Help!', 'Help!'], ['Ik heb een dokter nodig', 'I need a doctor'], ['Bel de politie', 'Call the police'], ['Waar is het ziekenhuis?', 'Where is the hospital?']],
  },
  sw: {
    around: [['Kituo cha basi kiko wapi?', 'Where is the bus station?'], ['Tiketi moja, tafadhali', 'One ticket, please'], ['Ni mbali?', 'Is it far?'], ['Simama hapa, tafadhali', 'Stop here, please']],
    eating: [['Meza kwa watu wawili', 'A table for two'], ['Naomba menyu', 'The menu, please'], ['Nina mzio wa karanga', 'I’m allergic to peanuts'], ['Naomba bili', 'The bill, please']],
    hotel: [['Nimeweka nafasi', 'I have a reservation'], ['Kifungua kinywa kimejumuishwa?', 'Is breakfast included?'], ['Nenosiri la Wi-Fi ni nini?', 'What’s the Wi-Fi password?'], ['Ufunguo, tafadhali', 'The key, please']],
    emergency: [['Msaada!', 'Help!'], ['Ninahitaji daktari', 'I need a doctor'], ['Piga simu polisi', 'Call the police'], ['Hospitali iko wapi?', 'Where is the hospital?']],
  },
}

/** 112 reaches emergency services across the EU, and also works in Kenya and Tanzania. */
export const EMERGENCY_NUMBER = '112'
