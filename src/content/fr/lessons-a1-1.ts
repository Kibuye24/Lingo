import type { Lesson } from "@/lib/types";
import { pat, ph, them, you } from "./build";

/**
 * A1, part 1: the rest of "contact", then numbers and time, then people.
 * The two original lessons live in `lessons.ts`; everything is concatenated in
 * `index.ts`.
 */
export const lessonsA1Part1: Lesson[] = [
  // ── Premiers contacts (suite) ─────────────────────────────────────────────
  {
    id: "politesse",
    unit: "contact",
    title: "Les mots magiques",
    titleEn: "Please, thank you, say that again",
    canDo: "Be polite, and rescue a conversation when you didn't catch something.",
    level: "A1",
    phrases: [
      ph("sil-vous-plait", "S'il vous plaît.", "Please.", "s'il|if it; vous|you; plaît|pleases", {
        say: "seel voo PLAY",
        note: "Literally 'if it pleases you'. With friends and children it becomes 's'il te plaît'.",
      }),
      ph("merci-beaucoup", "Merci beaucoup !", "Thank you very much!", "merci|thank you; beaucoup|a lot", {
        say: "mair-SEE bo-KOO — the p is silent",
      }),
      ph("de-rien", "De rien.", "You're welcome.", "de|of; rien|nothing", {
        say: "duh ree-AN — nasal ending, no n",
        note: "The everyday reply to 'merci'. In a shop or with strangers you will also hear the more formal 'Je vous en prie'.",
      }),
      ph("excusez-moi", "Excusez-moi, madame.", "Excuse me, madam.", "excusez-moi|excuse me; madame|madam", {
        register: "formal",
        say: "ex-ku-zay MWA, ma-DAM",
        note: "How you stop a stranger. Adding 'madame' or 'monsieur' is normal politeness in French, not stiffness.",
        pattern: pat("Excusez-moi, ___.", "Excuse me, ___.", [
          ["Excusez-moi, madame.", "madam"],
          ["Excusez-moi, monsieur.", "sir"],
          ["Pardon, monsieur.", "Sorry, sir (lighter — for squeezing past someone)"],
        ]),
      }),
      ph("pouvez-repeter", "Pardon, vous pouvez répéter ?", "Sorry, can you repeat that?", "pardon|sorry; vous pouvez|you can; répéter|repeat", {
        register: "formal",
        say: "par-DON, voo poo-vay ray-pay-TAY",
        note: "A statement with rising intonation is the normal spoken question. No word order change needed.",
      }),
      ph("plus-lentement", "Plus lentement, s'il vous plaît.", "More slowly, please.", "plus|more; lentement|slowly; s'il vous plaît|please", {
        say: "plu lahnt-MAHN, seel voo PLAY",
      }),
      ph("comment-dit-on", "Comment dit-on ça en français ?", "How do you say that in French?", "comment|how; dit-on|says one; ça|that; en français|in French", {
        say: "ko-MAHN dee-TON sa ahn frahn-SAY",
        note: "'On' means 'one / people'. Point at the thing and ask — it is the fastest way to collect words.",
      }),
      ph("parlez-anglais", "Vous parlez anglais ?", "Do you speak English?", "vous parlez|you speak; anglais|English", {
        register: "formal",
        say: "voo par-lay ahn-GLAY",
        note: "Ask it in French first. Opening in English without asking is what gets a cold reply.",
      }),
    ],
    dialogue: [
      them("Bonjour ! Je peux vous aider ?", "Hello! Can I help you?"),
      you("Excusez-moi, vous parlez anglais ?", "Excuse me, do you speak English?", "Politely ask whether they speak English."),
      them("Non, désolée. Je parle seulement français.", "No, sorry. I only speak French."),
      you("Pardon, vous pouvez répéter ? Plus lentement, s'il vous plaît.", "Sorry, can you repeat that? More slowly, please.", "You didn't catch it. Ask them to repeat, more slowly."),
      them("Bien sûr. Je ne parle pas anglais.", "Of course. I don't speak English."),
      you("Merci beaucoup !", "Thank you very much!", "Thank them warmly."),
      them("De rien. Bonne journée !", "You're welcome. Have a nice day!"),
    ],
    roleplay:
      "You work at the information desk of a French train station and speak only French. The learner approaches you. Speak a little too fast at first so they have to ask you to repeat or slow down, then be patient and kind. Keep everything very simple.",
  },

  // ── Les nombres et l'heure ────────────────────────────────────────────────
  {
    id: "compter",
    unit: "getallen",
    title: "Compter jusqu'à vingt",
    titleEn: "Counting to twenty",
    canDo: "Count to twenty, say your age and say how many you are.",
    level: "A1",
    phrases: [
      ph("un-cinq", "un, deux, trois, quatre, cinq", "one, two, three, four, five", "un|one; deux|two; trois|three; quatre|four; cinq|five", {
        say: "un, duh, trwa, katr, sank — 'un' is a nasal vowel",
      }),
      ph("six-dix", "six, sept, huit, neuf, dix", "six, seven, eight, nine, ten", "six|six; sept|seven; huit|eight; neuf|nine; dix|ten", {
        say: "seess, set, weet, nuhf, deess",
        note: "The p in 'sept' is silent. 'Six' and 'dix' end in an s sound when said alone, but lose it before a consonant: 'six jours' is 'see zhoor'.",
      }),
      ph("onze-seize", "onze, douze, treize, quatorze, quinze, seize", "eleven, twelve, thirteen, fourteen, fifteen, sixteen", "onze|eleven; douze|twelve; treize|thirteen; quatorze|fourteen; quinze|fifteen; seize|sixteen", {
        say: "onz, dooz, trez, ka-TORZ, kanz, sez",
      }),
      ph("dix-sept-vingt", "dix-sept, dix-huit, dix-neuf, vingt", "seventeen, eighteen, nineteen, twenty", "dix-sept|ten-seven; dix-huit|ten-eight; dix-neuf|ten-nine; vingt|twenty", {
        say: "dee-SET, dee-ZWEET, deez-NUHF, van",
        note: "From seventeen the numbers are built: ten-seven, ten-eight, ten-nine. 'Vingt' is just a nasal 'van' — g and t are both silent.",
      }),
      ph("tu-as-quel-age", "Tu as quel âge ?", "How old are you?", "tu as|you have; quel|what; âge|age", {
        register: "informal",
        say: "tu a kel AZH",
        note: "French has an age, it isn't one: the verb is 'avoir' (to have). Formal: 'Vous avez quel âge ?'",
      }),
      ph("jai-vingt-ans", "J'ai vingt ans.", "I'm twenty.", "j'ai|I have; vingt|twenty; ans|years", {
        say: "zhay van TAHN — the t of vingt links onto 'ans'",
        note: "You must say 'ans'. 'J'ai vingt' is not a sentence in French.",
        pattern: pat("J'ai ___ ans.", "I'm ___ years old.", [
          ["J'ai vingt ans.", "twenty"],
          ["J'ai dix-huit ans.", "eighteen"],
          ["Il a six ans.", "He is six."],
          ["Elle a seize ans.", "She is sixteen."],
        ]),
      }),
      ph("nous-sommes-quatre", "Nous sommes quatre.", "There are four of us.", "nous sommes|we are; quatre|four", {
        say: "noo som KATR",
        note: "The answer to the waiter's 'Vous êtes combien ?' (How many are you?).",
      }),
    ],
    dialogue: [
      them("Bonsoir ! Vous êtes combien ?", "Good evening! How many are you?"),
      you("Bonsoir. Nous sommes trois.", "Good evening. There are three of us.", "Greet them and say you are a party of three."),
      them("Trois personnes, très bien. Et le petit, il a quel âge ?", "Three people, very good. And the little one, how old is he?"),
      you("Il a six ans.", "He is six.", "Say he is six years old."),
      them("Six ans ! Venez, c'est la table numéro douze.", "Six! Come, it's table number twelve."),
    ],
    roleplay:
      "You are a waiter welcoming the learner at the door of a family restaurant. Ask how many they are, ask the ages of any children, and give them a table number between one and twenty. Use only small numbers and very simple French.",
  },
  {
    id: "grands-nombres",
    unit: "getallen",
    title: "De vingt à mille",
    titleEn: "Twenty to a thousand",
    canDo: "Give a phone number, understand a price, and survive seventy, eighty and ninety.",
    level: "A1",
    phrases: [
      ph("dizaines", "vingt, trente, quarante, cinquante, soixante", "twenty, thirty, forty, fifty, sixty", "vingt|twenty; trente|thirty; quarante|forty; cinquante|fifty; soixante|sixty", {
        say: "van, trahnt, ka-RAHNT, san-KAHNT, swa-SAHNT",
      }),
      ph("vingt-et-un", "vingt et un, vingt-deux, vingt-trois", "twenty-one, twenty-two, twenty-three", "vingt et un|twenty and one; vingt-deux|twenty-two; vingt-trois|twenty-three", {
        say: "van-tay-UN, vant-DUH, vant-TRWA",
        note: "Only the 'one' takes 'et': twenty AND one, thirty AND one. The rest are simply joined with a hyphen.",
        pattern: pat("___ et un / ___-___", "Tens + units", [
          ["trente et un", "31"],
          ["quarante-cinq", "45"],
          ["cinquante-deux", "52"],
          ["soixante-huit", "68"],
        ]),
      }),
      ph("soixante-dix", "soixante-dix, soixante et onze, soixante-douze", "seventy, seventy-one, seventy-two", "soixante-dix|sixty-ten; soixante et onze|sixty and eleven; soixante-douze|sixty-twelve", {
        say: "swa-sahnt-DEESS, swa-sahn-tay-ONZ, swa-sahnt-DOOZ",
        note: "There is no word for seventy in France: you say sixty-ten, then keep counting through the teens — sixty-eleven, sixty-twelve … sixty-nineteen (79).",
      }),
      ph("quatre-vingts", "quatre-vingts, quatre-vingt-un, quatre-vingt-dix", "eighty, eighty-one, ninety", "quatre-vingts|four twenties; quatre-vingt-un|four-twenty-one; quatre-vingt-dix|four-twenty-ten", {
        say: "katr-VAN, katr-van-UN, katr-van-DEESS",
        note: "Eighty is four twenties; ninety is four-twenty-ten, and it runs on to 'quatre-vingt-dix-neuf' (99). No 'et' in 81 or 91.",
        pattern: pat("quatre-vingt-___", "80 + ___", [
          ["quatre-vingt-cinq", "85"],
          ["quatre-vingt-onze", "91"],
          ["quatre-vingt-quinze", "95"],
          ["quatre-vingt-dix-neuf", "99"],
        ]),
      }),
      ph("cent-mille", "cent, deux cents, mille", "a hundred, two hundred, a thousand", "cent|hundred; deux cents|two hundreds; mille|thousand", {
        say: "sahn, duh sahn, meel",
        note: "Never 'un cent' or 'un mille' — just 'cent', 'mille'.",
      }),
      ph("quel-numero", "Quel est ton numéro de téléphone ?", "What's your phone number?", "quel est|what is; ton numéro|your number; de téléphone|of telephone", {
        register: "informal",
        say: "kel ay ton nu-may-RO duh tay-lay-FON",
      }),
      ph("mon-numero", "Mon numéro, c'est le zéro six, douze, trente-quatre.", "My number is oh six, twelve, thirty-four.", "mon numéro|my number; c'est|it is; le|the; zéro six|zero six; douze|twelve; trente-quatre|thirty-four", {
        say: "mon nu-may-RO, say luh zay-ro SEESS, dooz, trahnt-KATR",
        note: "French phone numbers are read in pairs: 06 12 34 56 78 is five two-digit numbers. Mobile numbers start 06 or 07.",
      }),
      ph("ca-fait", "Ça fait quinze euros cinquante.", "That comes to fifteen euros fifty.", "ça fait|that makes; quinze euros|fifteen euros; cinquante|fifty", {
        say: "sa fay kan-ZUH-ro san-KAHNT",
        note: "What you hear at every till. The cents come straight after 'euros' with no extra word.",
      }),
    ],
    dialogue: [
      them("Quel est ton numéro de téléphone ?", "What's your phone number?"),
      you("C'est le zéro six, quatre-vingts, soixante-dix, vingt et un, quinze.", "It's oh six, eighty, seventy, twenty-one, fifteen.", "Give the number 06 80 70 21 15, pair by pair."),
      them("Zéro six, quatre-vingts, soixante-dix… et après ?", "Oh six, eighty, seventy… and then?"),
      you("Vingt et un, quinze.", "Twenty-one, fifteen.", "Repeat the last two pairs: 21, 15."),
      them("Parfait, merci !", "Perfect, thanks!"),
    ],
    roleplay:
      "You are a new French friend swapping phone numbers with the learner. Ask for their number, repeat it back in pairs (get one pair wrong so they have to correct you), then give yours slowly, using numbers in the seventies, eighties and nineties.",
  },
  {
    id: "heure",
    unit: "getallen",
    title: "Quelle heure est-il ?",
    titleEn: "Telling the time",
    canDo: "Ask and tell the time, and say what time something happens.",
    level: "A1",
    phrases: [
      ph("quelle-heure", "Quelle heure est-il ?", "What time is it?", "quelle heure|what hour; est-il|is it", {
        say: "kel UR ay-TEEL",
        note: "A fixed question with the verb and subject swapped. In casual speech you will also hear 'Il est quelle heure ?'",
      }),
      ph("il-est-trois-heures", "Il est trois heures.", "It's three o'clock.", "il est|it is; trois heures|three hours", {
        say: "eel ay trwa ZUR — the s of trois links onto 'heures'",
        note: "French never drops the word 'heures'. One o'clock is singular: 'une heure'.",
        pattern: pat("Il est ___.", "It's ___.", [
          ["Il est une heure.", "one o'clock"],
          ["Il est neuf heures.", "nine o'clock"],
          ["Il est midi.", "midday"],
          ["Il est minuit.", "midnight"],
        ]),
      }),
      ph("et-demie", "Il est trois heures et demie.", "It's half past three.", "il est|it is; trois heures|three hours; et demie|and half", {
        say: "eel ay trwa ZUR ay duh-MEE",
      }),
      ph("et-quart", "Il est quatre heures et quart.", "It's quarter past four.", "il est|it is; quatre heures|four hours; et quart|and quarter", {
        say: "eel ay katr UR ay KAR",
      }),
      ph("moins-le-quart", "Il est cinq heures moins le quart.", "It's quarter to five.", "il est|it is; cinq heures|five hours; moins le quart|minus the quarter", {
        say: "eel ay sank UR mwan luh KAR",
        note: "Minutes to the hour are subtracted: 'cinq heures moins dix' is ten to five.",
      }),
      ph("a-quelle-heure", "À quelle heure ça commence ?", "What time does it start?", "à quelle heure|at what hour; ça|it; commence|starts", {
        say: "a kel UR sa ko-MAHNSS",
      }),
      ph("train-dix-huit-heures", "Le train part à dix-huit heures vingt.", "The train leaves at 6.20 pm.", "le train|the train; part|leaves; à|at; dix-huit heures|eighteen hours; vingt|twenty", {
        say: "luh tran par a dee-zwee-TUR van",
        note: "Timetables, shops and appointments use the 24-hour clock, with plain minutes: no 'et quart' or 'et demie' after thirteen.",
      }),
      ph("huit-heures-du-matin", "Je commence à huit heures du matin.", "I start at eight in the morning.", "je commence|I start; à|at; huit heures|eight hours; du matin|of the morning", {
        say: "zhuh ko-MAHNSS a wee-TUR du ma-TAN",
        pattern: pat("à ___ heures ___", "at ___ o'clock ___", [
          ["à huit heures du matin", "at eight in the morning"],
          ["à trois heures de l'après-midi", "at three in the afternoon"],
          ["à neuf heures du soir", "at nine in the evening"],
        ]),
      }),
    ],
    dialogue: [
      them("Excusez-moi, quelle heure est-il ?", "Excuse me, what time is it?"),
      you("Il est deux heures et demie.", "It's half past two.", "Tell them it's half past two."),
      them("Merci. Et le film, il commence à quelle heure ?", "Thanks. And the film, what time does it start?"),
      you("Il commence à trois heures moins le quart.", "It starts at quarter to three.", "Say it starts at quarter to three."),
      them("Parfait, nous avons le temps.", "Perfect, we have time."),
    ],
    roleplay:
      "You are waiting with the learner outside a cinema in France and you have no watch. Ask them the time, ask when the film starts and when it ends, and react to the answers. Use both the everyday clock (et quart, et demie, moins le quart) and one 24-hour time.",
  },
  {
    id: "jours-mois",
    unit: "getallen",
    title: "Les jours et les mois",
    titleEn: "Days, months and dates",
    canDo: "Name the days and months, give a date and say when something happens.",
    level: "A1",
    phrases: [
      ph("lundi-jeudi", "lundi, mardi, mercredi, jeudi", "Monday, Tuesday, Wednesday, Thursday", "lundi|Monday; mardi|Tuesday; mercredi|Wednesday; jeudi|Thursday", {
        say: "lun-DEE, mar-DEE, mair-kruh-DEE, zhuh-DEE",
        note: "Days and months take no capital letter in French.",
      }),
      ph("vendredi-dimanche", "vendredi, samedi, dimanche", "Friday, Saturday, Sunday", "vendredi|Friday; samedi|Saturday; dimanche|Sunday", {
        say: "vahn-druh-DEE, sam-DEE, dee-MAHNSH",
      }),
      ph("on-est-quel-jour", "On est quel jour aujourd'hui ?", "What day is it today?", "on est|we are; quel jour|what day; aujourd'hui|today", {
        say: "on ay kel ZHOOR oh-zhoor-DWEE",
        note: "'On' is the everyday word for 'we'. It always takes the il/elle verb form: 'on est', never 'on sommes'.",
      }),
      ph("on-est-lundi", "Aujourd'hui, on est lundi.", "Today is Monday.", "aujourd'hui|today; on est|we are; lundi|Monday", {
        say: "oh-zhoor-DWEE, on ay lun-DEE",
      }),
      ph("le-lundi", "Le lundi, je travaille.", "On Mondays I work.", "le lundi|the Monday; je travaille|I work", {
        say: "luh lun-DEE, zhuh tra-VIE",
        note: "'Le lundi' means every Monday. Plain 'lundi' means this coming Monday: 'Lundi, je travaille' — I'm working on Monday.",
      }),
      ph("le-quatorze-juillet", "C'est le quatorze juillet.", "It's the fourteenth of July.", "c'est|it is; le quatorze|the fourteen; juillet|July", {
        say: "say luh ka-TORZ zhwee-YAY",
        note: "Dates use plain numbers — the fourteen July — except the first: 'le premier mai'.",
        pattern: pat("C'est le ___.", "It's the ___.", [
          ["C'est le premier mai.", "the first of May"],
          ["C'est le trois mars.", "the third of March"],
          ["C'est le vingt-cinq décembre.", "the twenty-fifth of December"],
        ]),
      }),
      ph("cest-quand", "C'est quand, ton anniversaire ?", "When is your birthday?", "c'est|it is; quand|when; ton anniversaire|your birthday", {
        register: "informal",
        say: "say KAHN, ton a-nee-vair-SAIR",
      }),
      ph("anniversaire-en", "Mon anniversaire est en janvier.", "My birthday is in January.", "mon anniversaire|my birthday; est|is; en janvier|in January", {
        say: "mon a-nee-vair-SAIR ay ahn zhahn-vee-AY",
        pattern: pat("en ___", "in ___ (month)", [
          ["en janvier", "in January"],
          ["en février", "in February"],
          ["en avril", "in April"],
          ["en juin", "in June"],
          ["en août", "in August"],
          ["en septembre", "in September"],
          ["en octobre", "in October"],
          ["en novembre", "in November"],
        ]),
      }),
    ],
    dialogue: [
      them("C'est quand, ton anniversaire ?", "When is your birthday?"),
      you("C'est le dix mars. Et toi ?", "It's the tenth of March. And you?", "Say it's the tenth of March and ask back."),
      them("Moi, c'est en août, le vingt et un août.", "Mine is in August, the twenty-first of August."),
      them("On est quel jour aujourd'hui ?", "What day is it today?"),
      you("Aujourd'hui, on est vendredi.", "Today is Friday.", "Tell them today is Friday."),
      them("Déjà ! Alors à lundi !", "Already! See you Monday, then!"),
    ],
    roleplay:
      "You are a colleague chatting with the learner on a Friday afternoon. Ask what day and date it is, when their birthday is, and which days they work. Tell them your own birthday. Keep to days, months and simple dates.",
  },

  // ── La famille et les gens ────────────────────────────────────────────────
  {
    id: "famille",
    unit: "mensen",
    title: "Ma famille",
    titleEn: "My family",
    canDo: "Say who is in your family, what they are called and how old they are.",
    level: "A1",
    phrases: [
      ph("jai-un-frere", "J'ai un frère et une sœur.", "I have a brother and a sister.", "j'ai|I have; un frère|a brother; et|and; une sœur|a sister", {
        say: "zhay un FRAIR ay une SUR",
        note: "Every French noun is masculine (un) or feminine (une). With people it follows the person; with things you simply have to learn it with the word.",
        pattern: pat("J'ai ___.", "I have ___.", [
          ["J'ai deux frères.", "two brothers"],
          ["J'ai une fille.", "a daughter"],
          ["J'ai un fils.", "a son"],
          ["J'ai trois enfants.", "three children"],
        ]),
      }),
      ph("voici-ma-mere", "Voici ma mère et mon père.", "This is my mother and my father.", "voici|here is; ma mère|my mother; et|and; mon père|my father", {
        say: "vwa-SEE ma MAIR ay mon PAIR",
        note: "'My' agrees with the thing owned, not the owner: 'mon' before a masculine noun, 'ma' before a feminine one, 'mes' before a plural.",
      }),
      ph("mes-parents", "Mes parents habitent à Lyon.", "My parents live in Lyon.", "mes parents|my parents; habitent|live; à Lyon|in Lyon", {
        say: "may pa-RAHN a-BEET a lee-ON",
        note: "The -ent ending of 'ils habitent' is silent. It sounds exactly like 'il habite'.",
      }),
      ph("tu-as-des-enfants", "Tu as des enfants ?", "Do you have children?", "tu as|you have; des enfants|some children", {
        register: "informal",
        say: "tu a day zahn-FAHN",
        note: "'Des' is the plural of un/une. English often says nothing here; French always says 'des'.",
      }),
      ph("pas-denfants", "Je n'ai pas d'enfants.", "I don't have any children.", "je n'ai pas|I don't have; d'enfants|any children", {
        say: "zhuh nay pa dahn-FAHN",
        note: "After 'pas', un / une / des all collapse to 'de' (or d' before a vowel): 'J'ai un frère' → 'Je n'ai pas de frère'.",
      }),
      ph("frere-sappelle", "Mon frère s'appelle Paul.", "My brother is called Paul.", "mon frère|my brother; s'appelle|calls himself; Paul|Paul", {
        say: "mon FRAIR sa-PELL pol",
      }),
      ph("soeur-a-ans", "Ma sœur a vingt-cinq ans.", "My sister is twenty-five.", "ma sœur|my sister; a|has; vingt-cinq ans|twenty-five years", {
        say: "ma SUR a vant-SANK ahn",
      }),
      ph("cest-mon-mari", "C'est mon mari.", "This is my husband.", "c'est|this is; mon mari|my husband", {
        say: "say mon ma-REE",
        pattern: pat("C'est ___.", "This is ___.", [
          ["C'est mon mari.", "my husband"],
          ["C'est ma femme.", "my wife"],
          ["C'est mon copain.", "my boyfriend"],
          ["C'est ma copine.", "my girlfriend"],
          ["C'est mon amie Claire.", "my friend Claire"],
        ]),
        note: "Before a feminine word starting with a vowel, 'ma' becomes 'mon' so it can be pronounced: 'mon amie', not 'ma amie'.",
      }),
    ],
    dialogue: [
      them("Tu as des frères et sœurs ?", "Do you have brothers and sisters?"),
      you("Oui, j'ai un frère et une sœur.", "Yes, I have a brother and a sister.", "Say yes: one brother and one sister."),
      them("Ils habitent où ?", "Where do they live?"),
      you("Mon frère habite à Paris et ma sœur habite à Lyon.", "My brother lives in Paris and my sister lives in Lyon.", "Brother in Paris, sister in Lyon."),
      them("Et tes parents ?", "And your parents?"),
      you("Mes parents habitent en Angleterre.", "My parents live in England.", "Say your parents live in England."),
    ],
    roleplay:
      "You are a friendly French colleague having lunch with the learner. Ask about their family: brothers and sisters, their names and ages, where their parents live, whether they have children. Share a little about your own family in simple sentences.",
  },
  {
    id: "decrire",
    unit: "mensen",
    title: "Il est comment ?",
    titleEn: "Describing someone",
    canDo: "Describe what someone looks like and what they are like.",
    level: "A1",
    phrases: [
      ph("il-est-comment", "Il est comment, ton frère ?", "What's your brother like?", "il est|he is; comment|how; ton frère|your brother", {
        register: "informal",
        say: "eel ay ko-MAHN, ton FRAIR",
      }),
      ph("grand-petite", "Il est grand et elle est petite.", "He is tall and she is short.", "il est|he is; grand|tall; et|and; elle est|she is; petite|short", {
        say: "eel ay GRAHN ay el ay puh-TEET",
        note: "Adjectives agree. The feminine usually adds -e, and that -e wakes up the consonant before it: 'grand' ends on the vowel, 'grande' ends on a d.",
      }),
      ph("cheveux-longs", "Elle a les cheveux longs.", "She has long hair.", "elle a|she has; les cheveux|the hair; longs|long", {
        say: "el a lay shuh-VUH lon",
        note: "Hair is plural in French, and you say 'the hair', not 'her hair'. Adjectives add -s in the plural, which you don't hear.",
      }),
      ph("yeux-bleus", "Il a les yeux bleus.", "He has blue eyes.", "il a|he has; les yeux|the eyes; bleus|blue", {
        say: "eel a lay zyuh BLUH",
        pattern: pat("Il a les yeux ___.", "He has ___ eyes.", [
          ["Il a les yeux bleus.", "blue"],
          ["Il a les yeux verts.", "green"],
          ["Il a les yeux noirs.", "dark"],
        ]),
      }),
      ph("tres-sympa", "Elle est très sympa.", "She's really nice.", "elle est|she is; très|very; sympa|nice", {
        register: "informal",
        say: "el ay tray sam-PA",
        note: "Short for 'sympathique', and it never changes form.",
      }),
      ph("grand-mere-drole", "Ma grand-mère est âgée, mais elle est très drôle.", "My grandmother is elderly, but she's very funny.", "ma grand-mère|my grandmother; est|is; âgée|elderly; mais|but; elle est|she is; très drôle|very funny", {
        say: "ma grahn-MAIR ay ta-ZHAY, may el ay tray DROHL",
      }),
      ph("petit-garcon-timide", "C'est un petit garçon timide.", "He's a shy little boy.", "c'est|it is; un petit garçon|a little boy; timide|shy", {
        say: "say tun puh-tee gar-SON tee-MEED",
        note: "Most adjectives come after the noun (un garçon timide). A handful of short, common ones come before: petit, grand, bon, jeune, vieux, beau, joli, nouveau.",
      }),
      ph("porte-lunettes", "Il porte des lunettes.", "He wears glasses.", "il porte|he wears; des lunettes|glasses", {
        say: "eel port day lu-NET",
      }),
    ],
    dialogue: [
      them("Il est comment, ton frère ?", "What's your brother like?"),
      you("Il est grand et il a les cheveux noirs.", "He's tall and he has dark hair.", "Say he's tall and has dark hair."),
      them("Il porte des lunettes ?", "Does he wear glasses?"),
      you("Oui, il porte des lunettes. Il est très sympa.", "Yes, he wears glasses. He's really nice.", "Confirm the glasses and add that he's really nice."),
      them("Ah, je vois ! C'est lui, là-bas ?", "Ah, I see! Is that him, over there?"),
      you("Oui, c'est lui !", "Yes, that's him!", "Confirm: yes, that's him."),
    ],
    roleplay:
      "You are meeting the learner's brother or sister at a busy station and have never seen them. Ask the learner to describe them — height, hair, eyes, glasses, personality — and check your understanding by pointing out possible people.",
  },
  {
    id: "metier",
    unit: "mensen",
    title: "Qu'est-ce que tu fais dans la vie ?",
    titleEn: "Where you're from and what you do",
    canDo: "Say your nationality and your job, and ask others about theirs.",
    level: "A1",
    phrases: [
      ph("tu-viens-dou", "Tu viens d'où ?", "Where are you from?", "tu viens|you come; d'où|from where", {
        register: "informal",
        say: "tu vee-AN DOO",
        note: "Formal: 'Vous venez d'où ?' The careful written form is 'D'où venez-vous ?'",
      }),
      ph("je-suis-anglais", "Je suis anglais.", "I'm English.", "je suis|I am; anglais|English", {
        say: "zhuh swee ahn-GLAY",
        note: "A woman says and writes 'anglaise' (ahn-GLEZ). Nationalities are adjectives, so they agree — and they take no capital letter.",
        pattern: pat("Je suis ___.", "I'm ___.", [
          ["Je suis anglais.", "English (man)"],
          ["Je suis anglaise.", "English (woman)"],
          ["Je suis américain.", "American (man)"],
          ["Je suis américaine.", "American (woman)"],
          ["Je suis canadienne.", "Canadian (woman)"],
        ]),
      }),
      ph("elle-est-espagnole", "Elle est espagnole, elle vient de Madrid.", "She's Spanish, she comes from Madrid.", "elle est|she is; espagnole|Spanish; elle vient|she comes; de Madrid|from Madrid", {
        say: "el ay tess-pa-NYOL, el vee-AN duh ma-DREED",
      }),
      ph("vous-etes-dici", "Vous êtes d'ici ?", "Are you from here?", "vous êtes|you are; d'ici|from here", {
        register: "formal",
        say: "voo zet dee-SEE",
      }),
      ph("que-fais-tu-vie", "Qu'est-ce que tu fais dans la vie ?", "What do you do for a living?", "qu'est-ce que|what is it that; tu fais|you do; dans la vie|in life", {
        register: "informal",
        say: "kess-kuh tu FAY dahn la VEE",
        note: "'Qu'est-ce que' is the everyday way to ask 'what'. It is said as one block: kess-kuh.",
      }),
      ph("je-suis-professeur", "Je suis professeur.", "I'm a teacher.", "je suis|I am; professeur|teacher", {
        say: "zhuh swee pro-feh-SUR",
        note: "No 'un' or 'une' before a job: 'Je suis professeur', never 'Je suis un professeur'.",
        pattern: pat("Je suis ___.", "I'm a ___.", [
          ["Je suis étudiant.", "student (man)"],
          ["Je suis étudiante.", "student (woman)"],
          ["Je suis médecin.", "doctor"],
          ["Je suis serveur.", "waiter"],
          ["Je suis infirmière.", "nurse (woman)"],
        ]),
      }),
      ph("je-travaille-dans", "Je travaille dans un bureau.", "I work in an office.", "je travaille|I work; dans|in; un bureau|an office", {
        say: "zhuh tra-VIE dahn zun bu-RO",
        pattern: pat("Je travaille ___.", "I work ___.", [
          ["Je travaille dans un restaurant.", "in a restaurant"],
          ["Je travaille dans un hôpital.", "in a hospital"],
          ["Je travaille dans une école.", "in a school"],
          ["Je travaille à la maison.", "at home"],
        ]),
      }),
      ph("amis-etudiants", "Mes amis sont étudiants.", "My friends are students.", "mes amis|my friends; sont|are; étudiants|students", {
        say: "may za-MEE son tay-tu-dee-AHN",
      }),
    ],
    dialogue: [
      them("Bonjour ! Vous êtes d'ici ?", "Hello! Are you from here?"),
      you("Non, je viens d'Angleterre.", "No, I come from England.", "Say no, you come from England."),
      them("Et qu'est-ce que vous faites dans la vie ?", "And what do you do for a living?"),
      you("Je suis professeur. Je travaille dans une école.", "I'm a teacher. I work in a school.", "Say you're a teacher and work in a school."),
      them("Ah, très bien ! Moi, je suis médecin.", "Ah, very good! I'm a doctor."),
      you("Vous travaillez dans un hôpital ?", "Do you work in a hospital?", "Ask whether they work in a hospital."),
      them("Oui, ici, à Lyon.", "Yes, here, in Lyon."),
    ],
    roleplay:
      "You are sitting next to the learner on a long train journey through France. Make polite small talk using 'vous': where they are from, their nationality, what they do and where they work. Answer the same questions about yourself.",
  },
];
