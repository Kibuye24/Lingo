import type { LanguageCode } from './languages'
import type { LevelId } from './levels'

type Example = [text: string, translation: string]

export interface GrammarTopic {
  id: string
  /** CEFR level this guide belongs to. Defaults to A1. */
  level?: LevelId
  title: string
  summary: string
  points: string[]
  examples: Example[]
}

export interface SoundGuide {
  id: string
  /** CEFR level this guide belongs to. Defaults to A1. */
  level?: LevelId
  title: string
  tip: string
  examples: Example[]
}

/** Short, beginner-friendly grammar notes — the "why" behind the phrases in lessons. */
export const GRAMMAR: Record<LanguageCode, GrammarTopic[]> = {
  fr: [
    {
      id: 'tu-vous', title: 'Tu or vous?', summary: 'French has two ways to say “you”.',
      points: ['Use vous with strangers, in shops and at work — and for more than one person.', 'Use tu with friends, family, children and people your age who use it with you.', 'If you’re unsure, start with vous. People will tell you when to switch.'],
      examples: [['Comment vous appelez-vous ?', 'What’s your name? (polite)'], ['Tu t’appelles comment ?', 'What’s your name? (casual)']],
    },
    {
      id: 'gender', title: 'Every noun has a gender', summary: 'Nouns are masculine or feminine, and the little words around them change.',
      points: ['Masculine: le / un. Feminine: la / une. Plural for both: les / des.', 'Learn each new noun together with its article — “une baguette”, not just “baguette”.', 'Before a vowel, le and la shorten to l’ — l’addition, l’aéroport.'],
      examples: [['Un café', 'A coffee (masculine)'], ['Une baguette', 'A baguette (feminine)'], ['L’addition', 'The bill']],
    },
    {
      id: 'questions', title: 'Asking questions', summary: 'The easiest way to ask: say a statement and raise your voice at the end.',
      points: ['Everyday speech: C’est loin ? — just rising intonation.', 'A little more careful: put Est-ce que in front — Est-ce que c’est loin ?', 'Question words usually go first or last: Où est le métro ? / Tu vas où ?'],
      examples: [['C’est loin ?', 'Is it far?'], ['Où est le métro ?', 'Where is the metro?']],
    },
    {
      id: 'etre-avoir', title: 'Être and avoir', summary: 'To be and to have — the two verbs you’ll use most.',
      points: ['Je suis, tu es, il/elle est, nous sommes, vous êtes, ils sont.', 'J’ai, tu as, il/elle a, nous avons, vous avez, ils ont.', 'French uses avoir for age and some feelings: j’ai 30 ans (I am 30).'],
      examples: [['Je suis en vacances', 'I’m on holiday'], ['J’ai une réservation', 'I have a reservation']],
    },
    {
      id: 'negation', title: 'Saying no: ne … pas', summary: 'Wrap the verb with ne and pas.',
      points: ['Je comprends → Je ne comprends pas.', 'Before a vowel, ne becomes n’: Je n’ai pas de réservation.', 'In casual speech people often drop the ne: Je comprends pas.'],
      examples: [['Je ne comprends pas', 'I don’t understand']],
    },
  ],
  es: [
    {
      id: 'tu-usted', title: 'Tú or usted?', summary: 'Spanish has a casual and a polite “you”.',
      points: ['Tú is used widely in Spain, even with people you’ve just met.', 'Usted is for formal situations and older people, and is more common in parts of Latin America.', 'Verbs change: ¿Cómo te llamas? (tú) vs ¿Cómo se llama? (usted).'],
      examples: [['¿Cómo te llamas?', 'What’s your name? (casual)']],
    },
    {
      id: 'gender', title: 'Masculine and feminine', summary: 'Nouns have a gender: el / un for masculine, la / una for feminine.',
      points: ['Most nouns ending in -o are masculine, most ending in -a are feminine.', 'Learn the article with the noun: la llave, el tren.', 'Plurals: los / las.'],
      examples: [['La llave, por favor', 'The key, please'], ['Un café con leche', 'A coffee with milk']],
    },
    {
      id: 'ser-estar', title: 'Ser and estar', summary: 'Two verbs for “to be”.',
      points: ['Ser for identity and origin: Soy de Canadá.', 'Estar for location and temporary states: ¿Dónde está el metro?', 'A useful rule of thumb: where something is always uses estar.'],
      examples: [['Soy de Canadá', 'I’m from Canada'], ['¿Está lejos?', 'Is it far?']],
    },
  ],
  de: [
    {
      id: 'du-sie', title: 'Du or Sie?', summary: 'German has a casual and a polite “you”.',
      points: ['Sie (always capitalised) for strangers, shops and work.', 'Du for friends, family and children.', 'Wait for the other person to offer du.'],
      examples: [['Wie heißen Sie?', 'What’s your name? (polite)']],
    },
    {
      id: 'nouns', title: 'Nouns: capital letters and three genders', summary: 'Every German noun starts with a capital letter and is der, die or das.',
      points: ['der = masculine, die = feminine, das = neuter. Plural is always die.', 'Learn each noun with its article: der Zug, die Rechnung, das Frühstück.', 'Words for “a”: ein (der/das) and eine (die).'],
      examples: [['Die Rechnung, bitte', 'The bill, please'], ['Eine Brezel', 'A pretzel']],
    },
    {
      id: 'verb-second', title: 'The verb comes second', summary: 'In a normal sentence, the verb sits in second place.',
      points: ['Ich komme aus Kanada — verb second.', 'Start with something else and the subject moves after the verb: Heute komme ich.', 'In yes/no questions the verb goes first: Ist es weit?'],
      examples: [['Ich komme aus Kanada', 'I’m from Canada'], ['Ist es weit?', 'Is it far?']],
    },
  ],
  it: [
    {
      id: 'tu-lei', title: 'Tu or Lei?', summary: 'Italian has a casual and a polite “you”.',
      points: ['Tu with friends, family and people your age.', 'Lei (it looks like “she”) is the polite form for strangers and shops.', 'Mi scusi is the polite “excuse me”; scusa is casual.'],
      examples: [['Mi scusi', 'Excuse me (polite)'], ['Come ti chiami?', 'What’s your name? (casual)']],
    },
    {
      id: 'gender', title: 'Masculine and feminine', summary: 'Nouns are masculine (il / un) or feminine (la / una).',
      points: ['Most nouns ending in -o are masculine, most ending in -a are feminine.', 'Learn the article with the noun: il treno, la chiave.', 'Plurals often change the ending: un biglietto → due biglietti.'],
      examples: [['La chiave, per favore', 'The key, please'], ['Un tavolo per due', 'A table for two']],
    },
    {
      id: 'pronouns', title: 'You can drop “I”', summary: 'The verb ending already tells you who is speaking.',
      points: ['Sono del Canada — no need for “io”.', 'Use io only for emphasis: Io prendo la pasta (I’ll have the pasta).', 'The same goes for tu, lui and lei.'],
      examples: [['Sono del Canada', 'I’m from Canada'], ['Prendo la pasta', 'I’ll have the pasta']],
    },
  ],
  nl: [
    {
      id: 'jij-u', title: 'Jij or u?', summary: 'Dutch has a casual and a polite “you”.',
      points: ['Use u with strangers, in shops and with older people.', 'Use jij (or je) with friends, family and people your age.', 'People in the Netherlands switch to jij quickly — follow their lead.'],
      examples: [['Hoe heet u?', 'What’s your name? (polite)'], ['Hoe heet jij?', 'What’s your name? (casual)']],
    },
    {
      id: 'de-het', title: 'De or het?', summary: 'Two words for “the”.',
      points: ['Most nouns take de; about a third take het.', 'All plurals take de: het kaartje → de kaartjes.', 'Small things ending in -je always take het.'],
      examples: [['De sleutel, alstublieft', 'The key, please'], ['Waar is het station?', 'Where is the station?']],
    },
    {
      id: 'verb-second', title: 'The verb comes second', summary: 'Like German, the verb sits in second place.',
      points: ['Ik kom uit Canada — verb second.', 'Start with time or place and the subject moves after the verb: Morgen kom ik.', 'In yes/no questions the verb goes first: Is het ver?'],
      examples: [['Ik kom uit Canada', 'I’m from Canada'], ['Is het ver?', 'Is it far?']],
    },
  ],
  sw: [
    {
      id: 'classes', title: 'Noun classes', summary: 'Instead of gender, Swahili sorts nouns into classes.',
      points: ['Each class has its own prefixes: m-/wa- for people (mtu, watu).', 'Adjectives agree with the class: mtoto mzuri (a good child), watoto wazuri.', 'Learn nouns in singular/plural pairs: kitabu / vitabu (book / books).'],
      examples: [['Mtu mmoja', 'One person'], ['Watu wawili', 'Two people']],
    },
    {
      id: 'verbs', title: 'Building a verb', summary: 'Verbs are made from small pieces.',
      points: ['Subject + tense + verb: ni-na-penda = I like.', 'ni- = I, u- = you, a- = he/she, tu- = we.', 'na = now, li = past, ta = future: nilipenda (I liked), nitapenda (I will like).'],
      examples: [['Ninapenda kahawa', 'I like coffee'], ['Nitakuja kesho', 'I will come tomorrow']],
    },
    {
      id: 'questions', title: 'Asking questions', summary: 'Raise your voice, or add a question word at the end.',
      points: ['Ni mbali? — rising intonation is enough.', 'Question words usually come last: Unaenda wapi? (Where are you going?)', 'Je at the start marks a polite yes/no question: Je, ni mbali?'],
      examples: [['Unaenda wapi?', 'Where are you going?'], ['Je, ni mbali?', 'Is it far?']],
    },
  ],
}

/** The sounds that most often trip up English speakers. */
export const SOUNDS: Record<LanguageCode, SoundGuide[]> = {
  fr: [
    { id: 'silent', title: 'Silent endings', tip: 'Most final consonants aren’t pronounced. “Paris” ends on the i; “petit” ends on the i too.', examples: [['Salut', 'Hi'], ['Pas mal', 'Not bad'], ['Il fait froid', 'It’s cold']] },
    { id: 'u', title: 'The French “u”', tip: 'Say “ee”, then round your lips as if to whistle — without moving your tongue.', examples: [['Salut', 'Hi'], ['Une table pour deux', 'A table for two']] },
    { id: 'nasal', title: 'Nasal vowels', tip: 'In “on”, “an” and “in”, don’t pronounce the n — let the vowel resonate through your nose.', examples: [['Bonjour', 'Hello'], ['Enchanté', 'Nice to meet you'], ['Un vin rouge', 'A red wine']] },
    { id: 'r', title: 'The French “r”', tip: 'It comes from the back of the throat, close to a soft gargle. Keep it light.', examples: [['Merci', 'Thank you'], ['Au revoir', 'Goodbye']] },
    { id: 'liaison', title: 'Linking words', tip: 'A silent final consonant often comes back to life before a vowel: “vous‿avez”.', examples: [['Vous avez', 'You have'], ['Deux enfants', 'Two children']] },
  ],
  es: [
    { id: 'vowels', title: 'Five pure vowels', tip: 'a, e, i, o, u always sound the same — short and clear, never gliding.', examples: [['Hola', 'Hello'], ['Muchas gracias', 'Thank you very much']] },
    { id: 'r', title: 'Tapped and rolled r', tip: 'A single r is a quick tap (like the tt in “butter”). rr and an r at the start of a word are rolled.', examples: [['Perdón', 'Sorry'], ['Siga recto', 'Go straight on']] },
    { id: 'j', title: 'The “j” sound', tip: 'J (and g before e/i) is a breathy sound from the back of the throat, like a strong h.', examples: [['Hasta luego', 'See you later'], ['Gire a la izquierda', 'Turn left']] },
    { id: 'h', title: 'Silent h', tip: 'The h is never pronounced.', examples: [['Hola', 'Hello'], ['Hasta luego', 'See you later']] },
  ],
  de: [
    { id: 'ch', title: 'The “ch” sound', tip: 'After a, o, u it’s throaty (like Scottish “loch”). After e, i it’s softer — like a whispered “h” in “huge”.', examples: [['Ich', 'I'], ['Danke schön', 'Thank you very much']] },
    { id: 'umlaut', title: 'Umlauts ü and ö', tip: 'For ü, say “ee” and round your lips. For ö, say “eh” and round your lips.', examples: [['Tschüss', 'Bye'], ['Brötchen', 'Bread rolls']] },
    { id: 'w', title: 'W sounds like v', tip: 'German w is pronounced like English v.', examples: [['Wie heißen Sie?', 'What’s your name?'], ['Wo ist die U-Bahn?', 'Where is the underground?']] },
    { id: 'final', title: 'Hard endings', tip: 'At the end of a word, b, d and g harden to p, t and k.', examples: [['Und', 'And'], ['Guten Tag', 'Good day']] },
  ],
  it: [
    { id: 'double', title: 'Double consonants', tip: 'Hold doubled letters a little longer — “notte” (night) vs “note” (notes).', examples: [['Arrivederci', 'Goodbye'], ['Grazie mille', 'Thanks a lot']] },
    { id: 'c', title: 'Hard and soft c', tip: 'c before e or i sounds like “ch” in “cheese”. Before a, o, u — or written ch — it’s a hard k.', examples: [['Ciao', 'Hi'], ['Che ora', 'What time']] },
    { id: 'gli', title: 'gli and gn', tip: 'gli is like the “lli” in “million”; gn is like the “ny” in “canyon”.', examples: [['Biglietto', 'Ticket'], ['Buongiorno', 'Good morning']] },
    { id: 'vowels', title: 'Clear, open vowels', tip: 'Every vowel is pronounced fully, including the last one.', examples: [['Per favore', 'Please'], ['Piacere', 'Nice to meet you']] },
  ],
  nl: [
    { id: 'g', title: 'The Dutch g', tip: 'A soft, raspy sound from the back of the throat — like gently clearing it.', examples: [['Goedemorgen', 'Good morning'], ['Graag gedaan', 'You’re welcome']] },
    { id: 'ui', title: 'The “ui” sound', tip: 'Between “ow” and “oy”: round your lips while you smile.', examples: [['Ik kom uit Canada', 'I’m from Canada'], ['Thuis', 'At home']] },
    { id: 'ij', title: '“ij” and “ei”', tip: 'Both sound like the “ay” in “day”, just a little more open.', examples: [['Fijn', 'Nice'], ['Een glas wijn', 'A glass of wine']] },
    { id: 'oe', title: 'The “oe” sound', tip: 'Like the “oo” in “book”, held a little longer.', examples: [['Goedemorgen', 'Good morning'], ['Hoe heet u?', 'What’s your name?']] },
  ],
  sw: [
    { id: 'vowels', title: 'Five pure vowels', tip: 'Like Spanish or Italian: a, e, i, o, u are short and clear, and every vowel is pronounced.', examples: [['Asante', 'Thank you'], ['Karibu', 'Welcome']] },
    { id: 'stress', title: 'Stress the second-to-last syllable', tip: 'Almost every word is stressed on its second-to-last syllable: ha-BA-ri, ta-fa-DHA-li.', examples: [['Habari', 'Hello'], ['Tafadhali', 'Please']] },
    { id: 'ng', title: 'ng and ng’', tip: 'ng’ is the “ng” in “singer”; ng without the apostrophe is the “ng” in “finger”.', examples: [['Ng’ombe', 'Cow'], ['Ngoma', 'Drum']] },
    { id: 'dh', title: 'dh and th', tip: 'dh is the “th” in “this”; th is the “th” in “think”.', examples: [['Tafadhali', 'Please'], ['Thelathini', 'Thirty']] },
  ],
}

/** Grammar guides for one level. Content API integration point. */
export const grammarFor = (lang: LanguageCode, level: LevelId) => GRAMMAR[lang].filter((t) => (t.level ?? 'A1') === level)

/** Pronunciation guides for one level. */
export const soundsFor = (lang: LanguageCode, level: LevelId) => SOUNDS[lang].filter((t) => (t.level ?? 'A1') === level)
