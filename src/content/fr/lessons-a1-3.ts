import type { Lesson } from "@/lib/types";
import { pat, ph, them, you } from "./build";

/** A1, part 3: shopping, daily routine, weather and seasons, making plans. */
export const lessonsA1Part3: Lesson[] = [
  // ── Les courses et l'argent ───────────────────────────────────────────────
  {
    id: "combien",
    unit: "winkelen",
    title: "Ça coûte combien ?",
    titleEn: "Prices and paying",
    canDo: "Ask what something costs, decide, pay and get a receipt.",
    level: "A1",
    phrases: [
      ph("ca-coute-combien", "Ça coûte combien ?", "How much does it cost?", "ça coûte|it costs; combien|how much", {
        say: "sa KOOT kom-bee-AN",
        note: "You will hear 'C'est combien ?' just as often. Both are fine anywhere.",
      }),
      ph("combien-coute-ce-pull", "Combien coûte ce pull ?", "How much is this jumper?", "combien|how much; coûte|costs; ce pull|this jumper", {
        say: "kom-bee-AN KOOT suh PUL",
        note: "'This / that' agrees with the noun: ce (masculine), cette (feminine), ces (plural) — and 'cet' before a masculine vowel, as in 'cet hôtel'.",
        pattern: pat("Combien coûte ___ ?", "How much is ___?", [
          ["Combien coûte ce sac ?", "this bag"],
          ["Combien coûte cette robe ?", "this dress"],
          ["Combien coûte cet ordinateur ?", "this computer"],
          ["Combien coûtent ces chaussures ?", "How much are these shoes?"],
        ]),
      }),
      ph("vingt-cinq-euros", "Ça coûte vingt-cinq euros.", "It costs twenty-five euros.", "ça coûte|it costs; vingt-cinq euros|twenty-five euros", {
        say: "sa KOOT vant-san-KUH-ro",
      }),
      ph("trop-cher", "C'est trop cher.", "It's too expensive.", "c'est|it is; trop|too; cher|expensive", {
        say: "say tro SHAIR",
        pattern: pat("C'est ___.", "It's ___.", [
          ["C'est cher.", "expensive"],
          ["Ce n'est pas cher.", "not expensive"],
          ["C'est trop petit.", "too small"],
          ["C'est parfait.", "perfect"],
        ]),
      }),
      ph("je-le-prends", "Je le prends.", "I'll take it.", "je|I; le|it; prends|take", {
        say: "zhuh luh PRAHN",
        note: "'It' goes before the verb, and it has a gender: 'je le prends' for le pull, 'je la prends' for la robe, 'je les prends' for the shoes.",
      }),
      ph("vous-avez-un-sac", "Vous avez un sac ?", "Do you have a bag?", "vous avez|you have; un sac|a bag", {
        register: "formal",
        say: "voo za-vay un SAK",
      }),
      ph("en-especes", "Je paie en espèces.", "I'm paying in cash.", "je paie|I pay; en espèces|in cash", {
        say: "zhuh pay ahn ness-PESS",
        note: "By card is 'par carte'. In cash is 'en espèces' — or, more casually, 'en liquide'.",
      }),
      ph("ticket-de-caisse", "Je peux avoir le ticket de caisse ?", "Can I have the receipt?", "je peux|I can; avoir|have; le ticket de caisse|the till receipt", {
        say: "zhuh puh a-VWAR luh tee-KAY duh KESS",
      }),
    ],
    dialogue: [
      them("Bonjour ! Je peux vous aider ?", "Hello! Can I help you?"),
      you("Oui. Combien coûte ce sac ?", "Yes. How much is this bag?", "Say yes and ask the price of this bag."),
      them("Il coûte quarante euros.", "It costs forty euros."),
      you("C'est trop cher. Et ce petit sac ?", "It's too expensive. And this small bag?", "Say that's too expensive and ask about the small one."),
      them("Vingt euros.", "Twenty euros."),
      you("Très bien, je le prends. Je peux payer par carte ?", "Very good, I'll take it. Can I pay by card?", "Say you'll take it and ask to pay by card."),
      them("Bien sûr. Voici le ticket de caisse.", "Of course. Here is the receipt."),
    ],
    roleplay:
      "You run a small shop in a French town. The learner wants to buy something. Tell them prices when asked, offer a cheaper alternative if they say it is too expensive, ask whether they pay by card or in cash, and offer a bag and the receipt.",
  },
  {
    id: "taille-couleur",
    unit: "winkelen",
    title: "Taille, couleur, quantité",
    titleEn: "Size, colour and quantity",
    canDo: "Ask for a size, a colour or an amount of something.",
    level: "A1",
    phrases: [
      ph("je-regarde", "Je regarde seulement, merci.", "I'm just looking, thanks.", "je regarde|I look; seulement|only; merci|thanks", {
        say: "zhuh ruh-GARD suhl-MAHN, mair-SEE",
      }),
      ph("jaime-bien-robe", "J'aime bien cette robe verte.", "I quite like this green dress.", "j'aime bien|I like; cette robe|this dress; verte|green", {
        say: "zhem bee-AN set rob VAIRT",
        note: "Colours come after the noun and agree with it: un pull vert, une robe verte. 'J'aime bien' is a little lighter than 'j'aime'.",
      }),
      ph("vous-lavez-en-bleu", "Vous l'avez en bleu ?", "Do you have it in blue?", "vous|you; l'avez|have it; en bleu|in blue", {
        register: "formal",
        say: "voo la-vay ahn BLUH",
        pattern: pat("Vous l'avez en ___ ?", "Do you have it in ___?", [
          ["Vous l'avez en rouge ?", "red"],
          ["Vous l'avez en noir ?", "black"],
          ["Vous l'avez en blanc ?", "white"],
          ["Vous l'avez en vert ?", "green"],
        ]),
      }),
      ph("quelle-taille", "Vous faites quelle taille ?", "What size are you?", "vous faites|you make; quelle taille|what size", {
        register: "formal",
        say: "voo fet kel TIE",
        note: "For shoes the word is different: 'Quelle pointure ?'",
      }),
      ph("je-fais-du", "Je fais du trente-huit.", "I'm a thirty-eight.", "je fais|I make; du|of the; trente-huit|thirty-eight", {
        say: "zhuh fay du trahnt-WEET",
      }),
      ph("je-peux-essayer", "Je peux essayer ?", "Can I try it on?", "je peux|I can; essayer|try", {
        say: "zhuh puh ay-say-YAY",
      }),
      ph("taille-plus-grande", "Vous avez une taille plus grande ?", "Do you have a bigger size?", "vous avez|you have; une taille|a size; plus grande|bigger", {
        register: "formal",
        say: "voo za-vay une TIE plu GRAHND",
        note: "'Plus' + adjective makes 'more / -er': plus grand, plus petit, plus cher.",
      }),
      ph("un-kilo-de", "Un kilo de tomates, s'il vous plaît.", "A kilo of tomatoes, please.", "un kilo|a kilo; de tomates|of tomatoes; s'il vous plaît|please", {
        say: "un kee-LO duh to-MAT, seel voo PLAY",
        note: "After any quantity it's plain 'de' — never 'des' or 'du': un kilo de tomates, beaucoup de pain.",
        pattern: pat("___ de ___, s'il vous plaît.", "___ of ___, please.", [
          ["Une bouteille d'eau, s'il vous plaît.", "a bottle of water"],
          ["Deux cents grammes de fromage, s'il vous plaît.", "200 grams of cheese"],
          ["Un peu de pain, s'il vous plaît.", "a little bread"],
          ["Six œufs, s'il vous plaît.", "six eggs (no 'de' after a number)"],
        ]),
      }),
    ],
    dialogue: [
      them("Bonjour ! Je peux vous aider ?", "Hello! Can I help you?"),
      you("Oui. J'aime bien ce pull. Vous l'avez en bleu ?", "Yes. I like this jumper. Do you have it in blue?", "Say you like this jumper and ask for it in blue."),
      them("Oui, bien sûr. Vous faites quelle taille ?", "Yes, of course. What size are you?"),
      you("Je fais du quarante. Je peux essayer ?", "I'm a forty. Can I try it on?", "Say you're a size forty and ask to try it on."),
      them("Bien sûr, les cabines sont là-bas.", "Of course, the fitting rooms are over there."),
      you("C'est trop petit. Vous avez une taille plus grande ?", "It's too small. Do you have a bigger size?", "It's too small — ask for a bigger size."),
      them("Voilà un quarante-deux.", "Here's a forty-two."),
    ],
    roleplay:
      "You are a shop assistant in a French clothes shop. Help the learner find a jumper, a dress or a pair of shoes: ask their size, offer colours, point them to the fitting rooms, and fetch a bigger or smaller size when they ask.",
  },

  // ── La vie quotidienne ────────────────────────────────────────────────────
  {
    id: "journee",
    unit: "routine",
    title: "Ma journée",
    titleEn: "A normal day",
    canDo: "Describe your day from getting up to going to bed.",
    level: "A1",
    phrases: [
      ph("je-me-leve", "Je me lève à sept heures.", "I get up at seven.", "je me lève|I get myself up; à sept heures|at seven o'clock", {
        say: "zhuh muh LEV a set UR",
        note: "Daily-routine verbs are reflexive: you get yourself up. The little word changes with the person: je me lève, tu te lèves, il se lève.",
      }),
      ph("petit-dejeuner", "Je prends le petit déjeuner à la maison.", "I have breakfast at home.", "je prends|I take; le petit déjeuner|the breakfast; à la maison|at home", {
        say: "zhuh prahn luh puh-tee day-zhuh-NAY a la may-ZON",
      }),
      ph("je-commence-le-travail", "Je commence le travail à neuf heures.", "I start work at nine.", "je commence|I start; le travail|the work; à neuf heures|at nine o'clock", {
        say: "zhuh ko-MAHNSS luh tra-VIE a nuh VUR",
        note: "Before 'heures', the f of 'neuf' is pronounced v: nuh-VUR.",
      }),
      ph("je-dejeune", "À midi, je déjeune avec mes collègues.", "At midday I have lunch with my colleagues.", "à midi|at midday; je déjeune|I lunch; avec|with; mes collègues|my colleagues", {
        say: "a mee-DEE, zhuh day-ZHUHN a-vek may ko-LEG",
      }),
      ph("je-finis", "Je finis à dix-huit heures.", "I finish at 6 pm.", "je finis|I finish; à dix-huit heures|at eighteen hours", {
        say: "zhuh fee-NEE a dee-zwee-TUR",
        note: "'Finir' is an -ir verb: je finis, tu finis, il finit — then an extra -iss- in the plural: nous finissons.",
      }),
      ph("le-soir-cuisine", "Le soir, je fais la cuisine.", "In the evening I cook.", "le soir|the evening; je fais|I do; la cuisine|the cooking", {
        say: "luh SWAR, zhuh fay la kwee-ZEEN",
        note: "'Faire' (to do / make) covers most household and leisure activities.",
        pattern: pat("Je fais ___.", "I do ___.", [
          ["Je fais les courses.", "the shopping"],
          ["Je fais le ménage.", "the housework"],
          ["Je fais du sport.", "sport"],
          ["Je fais la vaisselle.", "the washing-up"],
        ]),
      }),
      ph("je-regarde-la-tele", "Après le dîner, je regarde la télé.", "After dinner I watch TV.", "après|after; le dîner|the dinner; je regarde|I watch; la télé|the TV", {
        say: "a-PRAY luh dee-NAY, zhuh ruh-GARD la tay-LAY",
      }),
      ph("je-me-couche", "Je me couche vers onze heures.", "I go to bed around eleven.", "je me couche|I put myself to bed; vers|around; onze heures|eleven o'clock", {
        say: "zhuh muh KOOSH vair on ZUR",
      }),
    ],
    dialogue: [
      them("Tu te lèves à quelle heure ?", "What time do you get up?"),
      you("Je me lève à sept heures.", "I get up at seven.", "Say you get up at seven."),
      them("C'est tôt ! Et tu commences à quelle heure ?", "That's early! And what time do you start?"),
      you("Je commence le travail à neuf heures.", "I start work at nine.", "Say you start work at nine."),
      them("Et le soir, qu'est-ce que tu fais ?", "And in the evening, what do you do?"),
      you("Le soir, je fais la cuisine et je regarde la télé.", "In the evening I cook and watch TV.", "Say you cook and watch TV."),
    ],
    roleplay:
      "You are the learner's new flatmate in France, working out how your days fit together. Ask what time they get up, have breakfast, start and finish work, and what they do in the evening. Tell them about your own day too.",
  },
  {
    id: "frequence",
    unit: "routine",
    title: "Souvent ou jamais ?",
    titleEn: "How often, and work or study",
    canDo: "Say how often you do things and talk simply about work or study.",
    level: "A1",
    phrases: [
      ph("du-lundi-au-vendredi", "Je travaille du lundi au vendredi.", "I work from Monday to Friday.", "je travaille|I work; du lundi|from Monday; au vendredi|to Friday", {
        say: "zhuh tra-VIE du lun-DEE oh vahn-druh-DEE",
      }),
      ph("souvent-du-sport", "Je fais souvent du sport.", "I often do sport.", "je fais|I do; souvent|often; du sport|sport", {
        say: "zhuh fay soo-VAHN du SPOR",
        note: "Frequency words go straight after the verb, not before it as in English: 'je fais souvent', never 'je souvent fais'.",
      }),
      ph("parfois-maison", "Parfois, je travaille à la maison.", "Sometimes I work from home.", "parfois|sometimes; je travaille|I work; à la maison|at home", {
        say: "par-FWA, zhuh tra-VIE a la may-ZON",
      }),
      ph("ne-jamais-tele", "Je ne regarde jamais la télé.", "I never watch TV.", "je ne regarde jamais|I never watch; la télé|the TV", {
        say: "zhuh nuh ruh-GARD zha-MAY la tay-LAY",
        note: "'Never' is built like 'not': ne … jamais takes the place of ne … pas.",
      }),
      ph("une-fois-par-semaine", "Je vais à la piscine une fois par semaine.", "I go to the swimming pool once a week.", "je vais|I go; à la piscine|to the pool; une fois|one time; par semaine|per week", {
        say: "zhuh vay a la pee-SEEN une FWA par suh-MEN",
        pattern: pat("___ par ___", "___ times a ___", [
          ["une fois par semaine", "once a week"],
          ["deux fois par semaine", "twice a week"],
          ["une fois par mois", "once a month"],
          ["tous les jours", "every day"],
        ]),
      }),
      ph("dhabitude", "D'habitude, je rentre vers dix-huit heures.", "Usually I get home around 6 pm.", "d'habitude|usually; je rentre|I come home; vers|around; dix-huit heures|eighteen hours", {
        say: "da-bee-TUD, zhuh RAHNTR vair dee-zwee-TUR",
      }),
      ph("japprends-le-francais", "J'apprends le français depuis trois mois.", "I've been learning French for three months.", "j'apprends|I learn; le français|French; depuis|since; trois mois|three months", {
        say: "zha-PRAHN luh frahn-SAY duh-PWEE trwa MWA",
        note: "Something that started in the past and is still going takes 'depuis' with the present tense: 'I learn since three months'.",
      }),
      ph("toujours-en-retard", "Il est toujours en retard.", "He is always late.", "il est|he is; toujours|always; en retard|late", {
        say: "eel ay too-ZHOOR ahn ruh-TAR",
      }),
    ],
    dialogue: [
      them("Tu fais souvent du sport ?", "Do you often do sport?"),
      you("Oui, je vais à la piscine une fois par semaine.", "Yes, I go to the pool once a week.", "Say yes: you go to the pool once a week."),
      them("Et tu travailles le week-end ?", "And do you work at the weekend?"),
      you("Non, je travaille du lundi au vendredi.", "No, I work from Monday to Friday.", "Say no: Monday to Friday."),
      them("Et qu'est-ce que tu fais le week-end, d'habitude ?", "And what do you usually do at the weekend?"),
      you("D'habitude, je fais les courses et je vois des amis.", "Usually I do the shopping and see friends.", "Say you usually do the shopping and see friends."),
    ],
    roleplay:
      "You are a French language-exchange partner getting to know the learner's habits. Ask how often they do sport, cook, watch TV and go out, which days they work or study, and how long they have been learning French. Use 'souvent', 'parfois', 'jamais', 'tous les jours' in your own answers.",
  },

  // ── Le temps et les saisons ───────────────────────────────────────────────
  {
    id: "meteo",
    unit: "weer",
    title: "Quel temps fait-il ?",
    titleEn: "Talking about the weather",
    canDo: "Say what the weather is like and what it is going to do.",
    level: "A1",
    phrases: [
      ph("quel-temps", "Quel temps fait-il ?", "What's the weather like?", "quel temps|what weather; fait-il|makes it", {
        say: "kel TAHN fay-TEEL",
        note: "'Le temps' is both time and weather. Here the verb is 'faire': the weather 'makes' fine or cold.",
      }),
      ph("il-fait-beau", "Il fait beau aujourd'hui.", "The weather is nice today.", "il fait|it makes; beau|fine; aujourd'hui|today", {
        say: "eel fay BO oh-zhoor-DWEE",
        pattern: pat("Il fait ___.", "It's ___.", [
          ["Il fait chaud.", "hot"],
          ["Il fait froid.", "cold"],
          ["Il fait mauvais.", "bad weather"],
          ["Il fait vingt degrés.", "twenty degrees"],
        ]),
      }),
      ph("il-fait-tres-froid", "Il fait très froid ce matin.", "It's very cold this morning.", "il fait|it makes; très froid|very cold; ce matin|this morning", {
        say: "eel fay tray FRWA suh ma-TAN",
      }),
      ph("il-pleut-encore", "Il pleut encore !", "It's raining again!", "il pleut|it rains; encore|again", {
        say: "eel PLUH ahn-KOR",
      }),
      ph("du-soleil", "Il y a du soleil.", "It's sunny.", "il y a|there is; du soleil|some sun", {
        say: "eel ya du so-LAY",
        pattern: pat("Il y a ___.", "There is ___.", [
          ["Il y a du vent.", "wind — it's windy"],
          ["Il y a des nuages.", "clouds — it's cloudy"],
          ["Il y a du brouillard.", "fog — it's foggy"],
        ]),
      }),
      ph("jai-froid", "J'ai froid.", "I'm cold.", "j'ai|I have; froid|cold", {
        say: "zhay FRWA",
        note: "People 'have' cold or heat: j'ai froid, j'ai chaud. 'Il fait froid' is for the weather; 'je suis froid' means something else entirely.",
      }),
      ph("il-va-pleuvoir", "Demain, il va pleuvoir.", "Tomorrow it's going to rain.", "demain|tomorrow; il va|it is going; pleuvoir|to rain", {
        say: "duh-MAN, eel va pluh-VWAR",
        note: "'Aller' + infinitive is the easy future: il va pleuvoir, il va faire beau.",
      }),
      ph("quel-beau-temps", "Quel beau temps !", "What lovely weather!", "quel|what; beau temps|fine weather", {
        say: "kel bo TAHN",
      }),
    ],
    dialogue: [
      them("Quel temps fait-il chez toi ?", "What's the weather like where you are?"),
      you("Il fait beau. Il y a du soleil.", "It's nice. It's sunny.", "Say the weather is nice and sunny."),
      them("Tu as de la chance ! Ici, il pleut et il fait froid.", "Lucky you! Here it's raining and it's cold."),
      you("Demain, il va pleuvoir ici aussi.", "Tomorrow it's going to rain here too.", "Say it's going to rain where you are tomorrow as well."),
      them("Alors on reste à la maison !", "Then we're staying at home!"),
    ],
    roleplay:
      "You are a French friend on the phone with the learner, who lives in another town. Compare the weather today in both places, complain or be pleased about it, and ask what it is going to do tomorrow and at the weekend.",
  },
  {
    id: "saisons",
    unit: "weer",
    title: "Les saisons et les vêtements",
    titleEn: "Seasons and what you wear",
    canDo: "Name the seasons, say what you do in them and what you're wearing.",
    level: "A1",
    phrases: [
      ph("quatre-saisons", "le printemps, l'été, l'automne, l'hiver", "spring, summer, autumn, winter", "le printemps|the spring; l'été|the summer; l'automne|the autumn; l'hiver|the winter", {
        say: "luh pran-TAHN, lay-TAY, lo-TON, lee-VAIR",
        note: "All four seasons are masculine. In 'automne' the m is silent.",
      }),
      ph("en-ete-plage", "En été, je vais à la plage.", "In summer I go to the beach.", "en été|in summer; je vais|I go; à la plage|to the beach", {
        say: "ahn nay-TAY, zhuh vay a la PLAZH",
      }),
      ph("au-printemps-velo", "Au printemps, je fais du vélo.", "In spring I go cycling.", "au printemps|in the spring; je fais|I do; du vélo|cycling", {
        say: "oh pran-TAHN, zhuh fay du vay-LO",
        note: "Three seasons take 'en' — en été, en automne, en hiver — but spring takes 'au': au printemps.",
      }),
      ph("en-hiver-neige", "En hiver, il neige souvent.", "In winter it often snows.", "en hiver|in winter; il neige|it snows; souvent|often", {
        say: "ahn nee-VAIR, eel NEZH soo-VAHN",
      }),
      ph("saison-preferee", "Ma saison préférée, c'est l'été.", "My favourite season is summer.", "ma saison|my season; préférée|favourite; c'est|it is; l'été|the summer", {
        say: "ma say-ZON pray-fay-RAY, say lay-TAY",
      }),
      ph("je-porte-un-manteau", "Je porte un manteau et une écharpe.", "I'm wearing a coat and a scarf.", "je porte|I wear; un manteau|a coat; et|and; une écharpe|a scarf", {
        say: "zhuh port un mahn-TO ay une ay-SHARP",
        pattern: pat("Je porte ___.", "I'm wearing ___.", [
          ["Je porte un pull.", "a jumper"],
          ["Je porte un jean.", "jeans"],
          ["Je porte une robe.", "a dress"],
          ["Je porte des baskets.", "trainers"],
        ]),
      }),
      ph("je-mets-un-pull", "Aujourd'hui, je mets un pull.", "Today I'm putting on a jumper.", "aujourd'hui|today; je mets|I put on; un pull|a jumper", {
        say: "oh-zhoor-DWEE, zhuh may un PUL",
        note: "'Mettre' is putting something on; 'porter' is having it on.",
      }),
      ph("prends-ton-parapluie", "Prends ton parapluie !", "Take your umbrella!", "prends|take; ton parapluie|your umbrella", {
        register: "informal",
        say: "prahn ton pa-ra-PLWEE",
        note: "To tell someone to do something, use the verb without its pronoun: tu prends → Prends ! vous prenez → Prenez !",
      }),
    ],
    dialogue: [
      them("Quelle est ta saison préférée ?", "What's your favourite season?"),
      you("Ma saison préférée, c'est l'été.", "My favourite season is summer.", "Say your favourite season is summer."),
      them("Pourquoi ?", "Why?"),
      you("Parce qu'il fait chaud. Je vais souvent à la plage.", "Because it's hot. I often go to the beach.", "Explain: because it's hot — and you often go to the beach."),
      them("Moi, je préfère l'hiver. J'adore la neige !", "I prefer winter. I love snow!"),
      you("En hiver, je porte un manteau et une écharpe. Je n'aime pas ça !", "In winter I wear a coat and a scarf. I don't like that!", "Say that in winter you wear a coat and scarf, and you don't like that."),
    ],
    roleplay:
      "You are a French friend chatting with the learner about the seasons. Ask which season they prefer and why, what they do in summer and winter, and what they wear when it is cold or when it rains. Disagree cheerfully and explain your own favourite season.",
  },

  // ── Faire des projets ─────────────────────────────────────────────────────
  {
    id: "inviter",
    unit: "afspraken",
    title: "Tu es libre ?",
    titleEn: "Inviting, accepting, declining",
    canDo: "Invite someone, say yes with enthusiasm, or say no without offending.",
    level: "A1",
    phrases: [
      ph("tu-es-libre", "Tu es libre samedi soir ?", "Are you free on Saturday evening?", "tu es|you are; libre|free; samedi soir|Saturday evening", {
        register: "informal",
        say: "tu ay LEEBR sam-DEE SWAR",
      }),
      ph("tu-veux-aller", "Tu veux aller au cinéma ?", "Do you want to go to the cinema?", "tu veux|you want; aller|to go; au cinéma|to the cinema", {
        register: "informal",
        say: "tu vuh a-LAY oh see-nay-MA",
        note: "After 'vouloir', 'pouvoir' and 'devoir' the next verb stays in the infinitive.",
        pattern: pat("Tu veux ___ ?", "Do you want to ___?", [
          ["Tu veux boire un verre ?", "have a drink"],
          ["Tu veux venir chez moi ?", "come to my place"],
          ["Tu veux manger au restaurant ?", "eat at a restaurant"],
          ["Tu veux faire une promenade ?", "go for a walk"],
        ]),
      }),
      ph("on-va-au-restaurant", "On va au restaurant ce soir ?", "Shall we go to a restaurant tonight?", "on va|we go; au restaurant|to the restaurant; ce soir|this evening", {
        say: "on va oh ress-to-RAHN suh SWAR",
        note: "'On' + a present-tense question is the natural way to suggest something: Shall we …?",
      }),
      ph("ca-te-dit", "Un café demain, ça te dit ?", "A coffee tomorrow — do you fancy it?", "un café|a coffee; demain|tomorrow; ça te dit|that says to you", {
        register: "informal",
        say: "un ka-FAY duh-MAN, sa tuh DEE",
      }),
      ph("avec-plaisir", "Oui, avec plaisir !", "Yes, with pleasure!", "oui|yes; avec plaisir|with pleasure", {
        say: "wee, a-vek play-ZEER",
      }),
      ph("bonne-idee", "Bonne idée !", "Good idea!", "bonne|good; idée|idea", {
        say: "bon ee-DAY",
      }),
      ph("je-ne-peux-pas", "Désolé, je ne peux pas.", "Sorry, I can't.", "désolé|sorry; je ne peux pas|I cannot", {
        say: "day-zo-LAY, zhuh nuh puh PA",
        note: "A woman writes 'désolée'; it sounds the same. Add a reason and it stops sounding like a brush-off: 'Je travaille samedi.'",
      }),
      ph("une-autre-fois", "Une autre fois, peut-être ?", "Another time, maybe?", "une autre fois|another time; peut-être|maybe", {
        say: "une ohtr FWA, puh-TETR",
      }),
    ],
    dialogue: [
      them("Salut ! Tu es libre samedi soir ?", "Hi! Are you free on Saturday evening?"),
      you("Oui, je suis libre. Pourquoi ?", "Yes, I'm free. Why?", "Say you're free and ask why."),
      them("Tu veux aller au cinéma ?", "Do you want to go to the cinema?"),
      you("Oui, avec plaisir !", "Yes, with pleasure!", "Accept with enthusiasm."),
      them("Et dimanche, on va au restaurant ?", "And on Sunday, shall we go to a restaurant?"),
      you("Désolé, je ne peux pas. Une autre fois, peut-être ?", "Sorry, I can't. Another time, maybe?", "Decline politely and suggest another time."),
    ],
    roleplay:
      "You are a French friend who wants to see the learner this week. Suggest two or three different things (cinema, a drink, dinner at your place) on different days. Accept it gracefully when they decline one, and settle on something you both can do.",
  },
  {
    id: "rendez-vous",
    unit: "afspraken",
    title: "On se retrouve où ?",
    titleEn: "Agreeing a time and a place",
    canDo: "Fix where and when to meet, and warn someone that you're late.",
    level: "A1",
    phrases: [
      ph("on-se-retrouve-ou", "On se retrouve où ?", "Where shall we meet?", "on se retrouve|we find each other; où|where", {
        say: "on suh ruh-TROOV OO",
      }),
      ph("on-se-retrouve-quand", "On se retrouve à quelle heure ?", "What time shall we meet?", "on se retrouve|we find each other; à quelle heure|at what time", {
        say: "on suh ruh-TROOV a kel UR",
      }),
      ph("devant-le-cinema", "On se retrouve devant le cinéma à vingt heures.", "Let's meet in front of the cinema at 8 pm.", "on se retrouve|we meet; devant le cinéma|in front of the cinema; à vingt heures|at twenty hours", {
        say: "on suh ruh-TROOV duh-VAHN luh see-nay-MA a van TUR",
      }),
      ph("plutot-a", "Plutôt à dix-neuf heures ?", "At 7 pm instead?", "plutôt|rather; à dix-neuf heures|at nineteen hours", {
        say: "plu-TOH a deez-nuh VUR",
      }),
      ph("daccord-ca-marche", "D'accord, ça marche !", "OK, that works!", "d'accord|agreed; ça marche|that works", {
        register: "informal",
        say: "da-KOR, sa MARSH",
        note: "'D'accord' is the all-purpose 'OK'. 'Ça marche' (literally 'that walks') is its relaxed cousin.",
      }),
      ph("a-samedi", "À samedi !", "See you Saturday!", "à|until; samedi|Saturday", {
        say: "a sam-DEE",
        pattern: pat("À ___ !", "See you ___!", [
          ["À samedi !", "on Saturday"],
          ["À ce soir !", "this evening"],
          ["À demain !", "tomorrow"],
          ["À la semaine prochaine !", "next week"],
        ]),
      }),
      ph("rendez-vous-chez-moi", "Rendez-vous chez moi à midi.", "Let's meet at my place at noon.", "rendez-vous|meeting; chez moi|at my place; à midi|at midday", {
        say: "rahn-day-VOO shay MWA a mee-DEE",
        note: "'Chez' means 'at the home (or business) of': chez moi, chez Claire, chez le médecin. A 'rendez-vous' is any arranged meeting — a dentist's appointment as much as a date.",
      }),
      ph("jarrive", "Je suis en retard, j'arrive dans dix minutes.", "I'm late, I'll be there in ten minutes.", "je suis|I am; en retard|late; j'arrive|I arrive; dans dix minutes|in ten minutes", {
        say: "zhuh swee ahn ruh-TAR, zha-REEV dahn dee mee-NUT",
        note: "'J'arrive' in the present means 'I'm on my way'.",
      }),
    ],
    dialogue: [
      them("On se retrouve où samedi ?", "Where shall we meet on Saturday?"),
      you("On se retrouve devant le cinéma ?", "Shall we meet in front of the cinema?", "Suggest meeting in front of the cinema."),
      them("D'accord. À quelle heure ?", "OK. What time?"),
      you("À vingt heures ?", "At 8 pm?", "Suggest 8 pm, using the 24-hour clock."),
      them("C'est un peu tard. Plutôt à dix-neuf heures ?", "That's a bit late. At 7 pm instead?"),
      you("D'accord, ça marche ! À samedi !", "OK, that works! See you Saturday!", "Agree and say see you Saturday."),
    ],
    roleplay:
      "You and the learner have agreed to go out on Saturday. Now fix the details: where to meet and at what time. Reject their first suggested time as too early or too late and propose another, then confirm. Finally, pretend it is Saturday and you are waiting — they must tell you they are running late.",
  },
  {
    id: "projets",
    unit: "afspraken",
    title: "Qu'est-ce que tu vas faire ?",
    titleEn: "Saying what you're going to do",
    canDo: "Talk about your plans for this evening, the weekend and the holidays.",
    level: "A1",
    phrases: [
      ph("que-vas-tu-faire", "Qu'est-ce que tu vas faire demain ?", "What are you going to do tomorrow?", "qu'est-ce que|what is it that; tu vas|you are going; faire|to do; demain|tomorrow", {
        register: "informal",
        say: "kess-kuh tu va FAIR duh-MAN",
      }),
      ph("je-vais-visiter", "Ce week-end, je vais visiter Paris.", "This weekend I'm going to visit Paris.", "ce week-end|this weekend; je vais|I am going; visiter|to visit; Paris|Paris", {
        say: "suh wee-KEND, zhuh vay vee-zee-TAY pa-REE",
        note: "The near future: the present of 'aller' plus an infinitive. It works exactly like English 'going to'.",
        pattern: pat("Je vais ___.", "I'm going to ___.", [
          ["Je vais rester à la maison.", "stay at home"],
          ["Je vais voir des amis.", "see friends"],
          ["Je vais faire les courses.", "do the shopping"],
          ["Je vais travailler.", "work"],
        ]),
      }),
      ph("nous-allons-manger", "Nous allons manger chez mes parents.", "We're going to eat at my parents'.", "nous allons|we are going; manger|to eat; chez mes parents|at my parents' place", {
        say: "noo za-LON mahn-ZHAY shay may pa-RAHN",
      }),
      ph("frere-va-venir", "Mon frère va venir la semaine prochaine.", "My brother is going to come next week.", "mon frère|my brother; va venir|is going to come; la semaine prochaine|the next week", {
        say: "mon FRAIR va vuh-NEER la suh-MEN pro-SHEN",
      }),
      ph("ils-vont-arriver", "Ils vont arriver demain matin.", "They're going to arrive tomorrow morning.", "ils vont|they are going; arriver|to arrive; demain matin|tomorrow morning", {
        say: "eel von ta-ree-VAY duh-MAN ma-TAN",
      }),
      ph("je-ne-vais-pas-sortir", "Je ne vais pas sortir ce soir.", "I'm not going to go out tonight.", "je ne vais pas|I am not going; sortir|to go out; ce soir|this evening", {
        say: "zhuh nuh vay pa sor-TEER suh SWAR",
        note: "Ne … pas goes around 'vais', the conjugated verb — not around the infinitive.",
      }),
      ph("partir-en-vacances", "Cet été, nous allons partir en Italie.", "This summer we're going to go to Italy.", "cet été|this summer; nous allons|we are going; partir|to leave; en Italie|to Italy", {
        say: "set ay-TAY, noo za-LON par-TEER ahn nee-ta-LEE",
        note: "'In' or 'to' a country: 'en' for feminine countries (en France, en Italie, en Espagne), 'au' for masculine ones (au Canada), 'aux' for plural ones (aux États-Unis).",
      }),
      ph("combien-de-temps", "Vous allez rester combien de temps ?", "How long are you going to stay?", "vous allez|you are going; rester|to stay; combien de temps|how much time", {
        register: "formal",
        say: "voo za-lay ress-TAY kom-bee-AN duh TAHN",
      }),
    ],
    dialogue: [
      them("Qu'est-ce que tu vas faire ce week-end ?", "What are you going to do this weekend?"),
      you("Je vais voir des amis. Et toi ?", "I'm going to see friends. And you?", "Say you're going to see friends, and ask back."),
      them("Moi, je vais rester à la maison. Et cet été, tu vas partir en vacances ?", "I'm going to stay at home. And this summer, are you going to go on holiday?"),
      you("Non, je ne vais pas partir. Je vais travailler.", "No, I'm not going to go away. I'm going to work.", "Say no — you're not going away, you're going to work."),
      them("Dommage ! Nous, nous allons partir en Italie.", "Shame! We're going to go to Italy."),
      you("Vous allez rester combien de temps ?", "How long are you going to stay?", "Ask how long they (plural) are going to stay."),
      them("Deux semaines.", "Two weeks."),
    ],
    roleplay:
      "You are a French colleague chatting with the learner on a Friday afternoon. Ask what they are going to do tonight, this weekend and in the summer holidays, using 'tu vas …'. Tell them your own plans with 'je vais' and 'nous allons'.",
  },
];
