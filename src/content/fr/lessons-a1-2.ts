import type { Lesson } from "@/lib/types";
import { pat, ph, them, you } from "./build";

/** A1, part 2: food and drink, around town, where you live. */
export const lessonsA1Part2: Lesson[] = [
  // ── Manger et boire ───────────────────────────────────────────────────────
  {
    id: "au-cafe",
    unit: "eten",
    title: "Au café",
    titleEn: "Ordering in a café",
    canDo: "Order a drink and something to eat, politely.",
    level: "A1",
    phrases: [
      ph("vous-desirez", "Vous désirez ?", "What would you like?", "vous|you; désirez|desire", {
        register: "formal",
        say: "voo day-zee-RAY",
        note: "What the waiter says to you. You don't need to say it — you need to recognise it.",
      }),
      ph("je-voudrais-cafe", "Je voudrais un café, s'il vous plaît.", "I'd like a coffee, please.", "je voudrais|I would like; un café|a coffee; s'il vous plaît|please", {
        say: "zhuh voo-DRAY un ka-FAY, seel voo PLAY",
        note: "'Je voudrais' is the polite way to ask for anything. 'Je veux' (I want) sounds like a demand.",
        pattern: pat("Je voudrais ___, s'il vous plaît.", "I'd like ___, please.", [
          ["Je voudrais un thé, s'il vous plaît.", "a tea"],
          ["Je voudrais une bière, s'il vous plaît.", "a beer"],
          ["Je voudrais un verre de vin rouge, s'il vous plaît.", "a glass of red wine"],
          ["Je voudrais une carafe d'eau, s'il vous plaît.", "a jug of tap water"],
          ["Je voudrais un croissant, s'il vous plaît.", "a croissant"],
        ]),
      }),
      ph("pour-moi", "Et pour moi, un jus d'orange.", "And for me, an orange juice.", "et|and; pour moi|for me; un jus|a juice; d'orange|of orange", {
        say: "ay poor MWA, un zhu do-RAHNZH",
      }),
      ph("the-sans-sucre", "Un thé sans sucre, avec du lait.", "A tea without sugar, with milk.", "un thé|a tea; sans sucre|without sugar; avec|with; du lait|some milk", {
        say: "un TAY sahn SUKR, a-vek du LAY",
        note: "'Du lait' is 'some milk' — an amount you can't count. English can skip the word; French can't.",
      }),
      ph("je-prends-plat", "Je prends le plat du jour.", "I'll have the dish of the day.", "je prends|I take; le plat|the dish; du jour|of the day", {
        say: "zhuh prahn luh PLA du ZHOOR",
        note: "French orders with 'prendre' (to take), in the present tense.",
        pattern: pat("Je prends ___.", "I'll have ___.", [
          ["Je prends la salade.", "the salad"],
          ["Je prends le poulet.", "the chicken"],
          ["Je prends le poisson.", "the fish"],
          ["Je prends une pizza.", "a pizza"],
        ]),
      }),
      ph("encore-un-cafe", "Encore un café, s'il vous plaît.", "Another coffee, please.", "encore|again; un café|a coffee; s'il vous plaît|please", {
        say: "ahn-KOR un ka-FAY, seel voo PLAY",
      }),
      ph("sur-place", "Sur place ou à emporter ?", "To eat in or take away?", "sur place|on the spot; ou|or; à emporter|to take away", {
        say: "sur PLASS oo a ahm-por-TAY",
      }),
      ph("cest-tout", "C'est tout, merci.", "That's all, thanks.", "c'est|that is; tout|all; merci|thanks", {
        say: "say TOO, mair-SEE",
      }),
    ],
    dialogue: [
      them("Bonjour ! Vous désirez ?", "Hello! What would you like?"),
      you("Bonjour. Je voudrais un café et un croissant, s'il vous plaît.", "Hello. I'd like a coffee and a croissant, please.", "Greet them, then order a coffee and a croissant."),
      them("Sur place ou à emporter ?", "To eat in or take away?"),
      you("Sur place, s'il vous plaît.", "To eat in, please.", "Say you'll have it here."),
      them("Très bien. Et avec ça ?", "Very good. Anything else?"),
      you("C'est tout, merci.", "That's all, thanks.", "Say that's everything."),
    ],
    roleplay:
      "You are a waiter in a Paris café. Greet the learner, take their order for drinks and a snack, ask whether it is to eat in or take away, and whether they want anything else. Be brisk but friendly, and keep to simple French.",
  },
  {
    id: "gouts",
    unit: "eten",
    title: "J'aime, je n'aime pas",
    titleEn: "What you like and don't like",
    canDo: "Say what you like, love and don't like to eat and drink.",
    level: "A1",
    phrases: [
      ph("jaime-le-fromage", "J'aime le fromage.", "I like cheese.", "j'aime|I like; le fromage|the cheese", {
        say: "zhem luh fro-MAZH",
        note: "Liking something in general takes le / la / les: French says 'I like THE cheese'.",
        pattern: pat("J'aime ___.", "I like ___.", [
          ["J'aime le chocolat.", "chocolate"],
          ["J'aime la soupe.", "soup"],
          ["J'aime les fruits.", "fruit"],
          ["J'aime le poisson.", "fish"],
        ]),
      }),
      ph("je-naime-pas", "Je n'aime pas la viande.", "I don't like meat.", "je n'aime pas|I don't like; la viande|the meat", {
        say: "zhuh nem pa la vee-AHND",
        note: "Negation wraps the verb: ne … pas. Before a vowel, 'ne' shrinks to n'.",
      }),
      ph("jadore", "J'adore les croissants !", "I love croissants!", "j'adore|I adore; les croissants|the croissants", {
        say: "zha-DOR lay krwa-SAHN",
      }),
      ph("je-prefere", "Je préfère le thé.", "I prefer tea.", "je préfère|I prefer; le thé|the tea", {
        say: "zhuh pray-FAIR luh TAY",
      }),
      ph("est-ce-que-tu-aimes", "Est-ce que tu aimes le poisson ?", "Do you like fish?", "est-ce que|is it that; tu aimes|you like; le poisson|the fish", {
        register: "informal",
        say: "ess-kuh tu EM luh pwa-SON",
        note: "Put 'est-ce que' in front of any statement and it becomes a yes/no question. It is said as one block: ess-kuh.",
      }),
      ph("je-mange-du-pain", "Je mange du pain et de la confiture.", "I eat bread and jam.", "je mange|I eat; du pain|some bread; et|and; de la confiture|some jam", {
        say: "zhuh mahnzh du PAN ay duh la kon-fee-TUR",
        note: "For 'some' of something you can't count: du (masculine), de la (feminine), de l' (before a vowel), des (plural).",
        pattern: pat("Je bois ___.", "I drink ___.", [
          ["Je bois du café.", "coffee"],
          ["Je bois de l'eau.", "water"],
          ["Je bois du lait.", "milk"],
          ["Je bois de la bière.", "beer"],
        ]),
      }),
      ph("pas-de-cafe", "Je ne bois pas de café.", "I don't drink coffee.", "je ne bois pas|I don't drink; de café|any coffee", {
        say: "zhuh nuh bwa pa duh ka-FAY",
        note: "After 'pas', du / de la / des all become plain 'de'.",
      }),
      ph("cest-tres-bon", "C'est très bon !", "It's very good!", "c'est|it is; très bon|very good", {
        say: "say tray BON",
        note: "For food, say 'bon' (good), not 'bien' (well).",
      }),
    ],
    dialogue: [
      them("Est-ce que tu aimes le poisson ?", "Do you like fish?"),
      you("Non, je n'aime pas le poisson. Je préfère la viande.", "No, I don't like fish. I prefer meat.", "Say you don't like fish and prefer meat."),
      them("Et le fromage ?", "And cheese?"),
      you("J'adore le fromage !", "I love cheese!", "Say you love cheese."),
      them("Tu bois du vin ?", "Do you drink wine?"),
      you("Non, merci. Je ne bois pas de vin.", "No, thanks. I don't drink wine.", "Decline politely: you don't drink wine."),
      them("Alors de l'eau pour toi !", "Water for you, then!"),
    ],
    roleplay:
      "You are cooking dinner for the learner at your flat in France and want to get it right. Ask what they like and don't like — meat, fish, cheese, vegetables, wine, coffee — and react to the answers. Use 'tu' and simple questions with 'est-ce que'.",
  },
  {
    id: "addition",
    unit: "eten",
    title: "Au restaurant",
    titleEn: "At the restaurant",
    canDo: "Get a table, order a meal and ask for the bill.",
    level: "A1",
    phrases: [
      ph("une-table-pour", "Une table pour deux, s'il vous plaît.", "A table for two, please.", "une table|a table; pour deux|for two; s'il vous plaît|please", {
        say: "une TABL poor DUH, seel voo PLAY",
      }),
      ph("la-carte", "La carte, s'il vous plaît.", "The menu, please.", "la carte|the menu; s'il vous plaît|please", {
        say: "la KART, seel voo PLAY",
        note: "A false friend: 'la carte' is the menu you read. 'Le menu' is a fixed-price set meal.",
      }),
      ph("quest-ce-que-cest", "Qu'est-ce que c'est ?", "What is it?", "qu'est-ce que|what is it that; c'est|it is", {
        say: "kess-kuh SAY",
        note: "Point at anything on the menu and ask. One of the most useful questions in the language.",
      }),
      ph("comme-entree", "Comme entrée, je prends la soupe.", "As a starter, I'll have the soup.", "comme entrée|as starter; je prends|I take; la soupe|the soup", {
        say: "kom ahn-TRAY, zhuh prahn la SOOP",
        note: "Another false friend: in France 'l'entrée' is the starter, not the main course.",
        pattern: pat("Comme ___, je prends …", "As a ___, I'll have …", [
          ["Comme entrée, je prends la salade.", "starter"],
          ["Comme plat, je prends le poisson.", "main course"],
          ["Comme dessert, je prends la tarte.", "dessert"],
          ["Comme boisson, je prends de l'eau.", "drink"],
        ]),
      }),
      ph("bon-appetit", "Bon appétit !", "Enjoy your meal!", "bon|good; appétit|appetite", {
        say: "bo na-pay-TEE — the n links onto 'appétit'",
      }),
      ph("cetait-tres-bon", "C'était très bon, merci.", "It was very good, thank you.", "c'était|it was; très bon|very good; merci|thank you", {
        say: "say-TAY tray BON, mair-SEE",
        note: "'C'était' is the past of 'c'est'. Learn it as a ready-made block for now.",
      }),
      ph("laddition", "L'addition, s'il vous plaît.", "The bill, please.", "l'addition|the bill; s'il vous plaît|please", {
        say: "la-dee-see-ON, seel voo PLAY",
        note: "In France the bill does not come until you ask for it. Waiting politely means waiting forever.",
      }),
      ph("payer-par-carte", "Je peux payer par carte ?", "Can I pay by card?", "je peux|I can; payer|pay; par carte|by card", {
        say: "zhuh puh pay-YAY par KART",
      }),
    ],
    dialogue: [
      them("Bonsoir ! Vous avez une réservation ?", "Good evening! Do you have a reservation?"),
      you("Non. Une table pour deux, s'il vous plaît.", "No. A table for two, please.", "Say no, and ask for a table for two."),
      them("Par ici. Voici la carte.", "This way. Here is the menu."),
      you("Merci. Comme plat, je prends le poulet.", "Thanks. As a main course, I'll have the chicken.", "Thank them and order the chicken as your main course."),
      them("Très bien. Tout va bien ?", "Very good. Is everything all right?"),
      you("Oui, c'était très bon. L'addition, s'il vous plaît.", "Yes, it was very good. The bill, please.", "Say it was very good and ask for the bill."),
      them("Tout de suite.", "Right away."),
      you("Je peux payer par carte ?", "Can I pay by card?", "Ask if you can pay by card."),
      them("Bien sûr.", "Of course."),
    ],
    roleplay:
      "You are a waiter in a small French restaurant in the evening. Seat the learner, hand over the menu, explain one dish simply if they ask what it is, take a starter and a main course, check everything is fine, and bring the bill when asked.",
  },

  // ── En ville ──────────────────────────────────────────────────────────────
  {
    id: "directions",
    unit: "stad",
    title: "C'est où ?",
    titleEn: "Asking the way",
    canDo: "Ask where something is and follow simple directions.",
    level: "A1",
    phrases: [
      ph("ou-est-la-gare", "Où est la gare, s'il vous plaît ?", "Where is the station, please?", "où est|where is; la gare|the station; s'il vous plaît|please", {
        say: "oo ay la GAR, seel voo PLAY",
        pattern: pat("Où est ___ ?", "Where is ___?", [
          ["Où est la pharmacie ?", "the pharmacy"],
          ["Où est la poste ?", "the post office"],
          ["Où est le musée ?", "the museum"],
          ["Où est l'hôtel ?", "the hotel"],
          ["Où sont les toilettes ?", "Where are the toilets?"],
        ]),
        note: "Le and la both shrink to l' before a vowel or a silent h: l'hôtel, l'école, l'église.",
      }),
      ph("je-cherche", "Je cherche la station de métro.", "I'm looking for the metro station.", "je cherche|I look for; la station|the station; de métro|of metro", {
        say: "zhuh shairsh la sta-see-ON duh may-TRO",
        note: "'Chercher' already contains the 'for'. Never 'chercher pour'.",
      }),
      ph("il-y-a-une-banque", "Il y a une banque près d'ici ?", "Is there a bank near here?", "il y a|there is; une banque|a bank; près d'ici|near here", {
        say: "eel ya une BAHNK pray dee-SEE",
        note: "'Il y a' means both 'there is' and 'there are'. It never changes.",
        pattern: pat("Il y a ___ près d'ici ?", "Is there ___ near here?", [
          ["Il y a un supermarché près d'ici ?", "a supermarket"],
          ["Il y a une boulangerie près d'ici ?", "a bakery"],
          ["Il y a un distributeur près d'ici ?", "a cash machine"],
        ]),
      }),
      ph("tout-droit", "Allez tout droit.", "Go straight on.", "allez|go; tout droit|straight ahead", {
        say: "a-lay too DRWA",
        note: "Careful: 'tout droit' (straight on) and 'à droite' (to the right) differ by one final t sound.",
      }),
      ph("a-gauche-a-droite", "Tournez à gauche, puis à droite.", "Turn left, then right.", "tournez|turn; à gauche|to the left; puis|then; à droite|to the right", {
        say: "toor-nay a GOHSH, pwee a DRWAT",
      }),
      ph("premiere-rue", "Prenez la première rue à droite.", "Take the first street on the right.", "prenez|take; la première rue|the first street; à droite|on the right", {
        say: "pruh-nay la pruh-mee-AIR RU a DRWAT",
        pattern: pat("Prenez la ___ rue ___.", "Take the ___ street ___.", [
          ["Prenez la première rue à gauche.", "first on the left"],
          ["Prenez la deuxième rue à droite.", "second on the right"],
          ["Prenez la troisième rue à gauche.", "third on the left"],
        ]),
      }),
      ph("cest-loin", "C'est loin d'ici ?", "Is it far from here?", "c'est|it is; loin|far; d'ici|from here", {
        say: "say LWAN dee-SEE",
      }),
      ph("a-cote-de-la-poste", "C'est à côté de la poste, à cinq minutes à pied.", "It's next to the post office, five minutes on foot.", "c'est|it is; à côté de|next to; la poste|the post office; à cinq minutes|at five minutes; à pied|on foot", {
        say: "say ta ko-TAY duh la POST, a sank mee-NUT a pee-AY",
        note: "'De' fuses with 'le' and 'les': à côté DU cinéma, près DES toilettes. With 'la' and l' nothing happens: à côté de la poste, près de l'église.",
        pattern: pat("C'est ___.", "It's ___.", [
          ["C'est à côté du cinéma.", "next to the cinema"],
          ["C'est en face de la gare.", "opposite the station"],
          ["C'est près de l'église.", "near the church"],
          ["C'est devant le musée.", "in front of the museum"],
          ["C'est derrière la banque.", "behind the bank"],
        ]),
      }),
    ],
    dialogue: [
      them("Bonjour ! Je peux vous aider ?", "Hello! Can I help you?"),
      you("Oui. Où est la gare, s'il vous plaît ?", "Yes. Where is the station, please?", "Say yes and ask where the station is."),
      them("La gare ? Allez tout droit, puis tournez à gauche.", "The station? Go straight on, then turn left."),
      you("C'est loin d'ici ?", "Is it far from here?", "Ask if it's far."),
      them("Non, c'est à dix minutes à pied. Elle est à côté de la poste.", "No, it's ten minutes on foot. It's next to the post office."),
      you("Merci beaucoup !", "Thank you very much!", "Thank them warmly."),
      them("De rien, bonne journée !", "You're welcome, have a nice day!"),
    ],
    roleplay:
      "You are a local in a small French town and the learner looks lost. They will ask you the way to a place (station, pharmacy, bank, museum). Give two- or three-step directions with tout droit, à gauche, à droite and a landmark, and tell them how many minutes it is on foot.",
  },
  {
    id: "transports",
    unit: "stad",
    title: "Bus, métro, train",
    titleEn: "Tickets and transport",
    canDo: "Buy a ticket, check times and platforms, and say how you get around.",
    level: "A1",
    phrases: [
      ph("un-billet-pour", "Un billet pour Lyon, s'il vous plaît.", "A ticket to Lyon, please.", "un billet|a ticket; pour Lyon|for Lyon; s'il vous plaît|please", {
        say: "un bee-YAY poor lee-ON, seel voo PLAY",
        note: "'Un billet' is for trains and planes. For the bus or metro it's 'un ticket'.",
      }),
      ph("aller-simple", "Un aller simple ou un aller-retour ?", "A single or a return?", "un aller simple|a single; ou|or; un aller-retour|a return", {
        say: "un na-lay SAMPL oo un na-lay ruh-TOOR",
      }),
      ph("prochain-train", "À quelle heure part le prochain train ?", "What time does the next train leave?", "à quelle heure|at what time; part|leaves; le prochain train|the next train", {
        say: "a kel UR par luh pro-SHAN TRAN",
      }),
      ph("quelle-voie", "Le train part de quelle voie ?", "Which platform does the train leave from?", "le train|the train; part|leaves; de quelle voie|from which track", {
        say: "luh TRAN par duh kel VWA",
        note: "Stations announce the 'voie' (track) number: 'voie trois'. 'Le quai' is the platform you stand on.",
      }),
      ph("direct-ou-changer", "C'est direct ou il faut changer ?", "Is it direct or do I have to change?", "c'est direct|it is direct; ou|or; il faut|it is necessary; changer|to change", {
        say: "say dee-REKT oo eel fo shahn-ZHAY",
        note: "'Il faut' + infinitive means 'you have to / one must'. It never changes form.",
      }),
      ph("ce-bus-va", "Est-ce que ce bus va au centre-ville ?", "Does this bus go to the town centre?", "est-ce que|is it that; ce bus|this bus; va|goes; au centre-ville|to the town centre", {
        say: "ess-kuh suh BUSS va oh sahn-truh-VEEL",
        note: "'À' fuses with 'le' and 'les': au centre, aux toilettes. With 'la' and l' it doesn't: à la gare, à l'aéroport.",
        pattern: pat("Ce bus va ___ ?", "Does this bus go ___?", [
          ["Ce bus va à la gare ?", "to the station"],
          ["Ce bus va à l'aéroport ?", "to the airport"],
          ["Ce bus va au musée ?", "to the museum"],
        ]),
      }),
      ph("je-descends", "Je descends au prochain arrêt.", "I'm getting off at the next stop.", "je descends|I get off; au prochain arrêt|at the next stop", {
        say: "zhuh day-SAHN oh pro-SHEN a-RAY",
      }),
      ph("en-metro", "Je vais au travail en métro.", "I go to work by metro.", "je vais|I go; au travail|to work; en métro|by metro", {
        say: "zhuh vay oh tra-VIE ahn may-TRO",
        note: "Inside a vehicle it's 'en'; on top of one, or on foot, it's 'à'.",
        pattern: pat("Je vais au travail ___.", "I go to work ___.", [
          ["Je vais au travail en bus.", "by bus"],
          ["Je vais au travail en train.", "by train"],
          ["Je vais au travail en voiture.", "by car"],
          ["Je vais au travail à vélo.", "by bike"],
          ["Je vais au travail à pied.", "on foot"],
        ]),
      }),
    ],
    dialogue: [
      them("Bonjour, vous désirez ?", "Hello, what would you like?"),
      you("Bonjour. Un billet pour Lyon, s'il vous plaît.", "Hello. A ticket to Lyon, please.", "Greet them and ask for a ticket to Lyon."),
      them("Un aller simple ou un aller-retour ?", "A single or a return?"),
      you("Un aller-retour. À quelle heure part le prochain train ?", "A return. What time does the next train leave?", "Choose a return, then ask when the next train leaves."),
      them("À dix heures vingt, voie trois.", "At 10.20, platform three."),
      you("C'est direct ou il faut changer ?", "Is it direct or do I have to change?", "Ask whether it's direct or you have to change."),
      them("C'est direct. Ça fait soixante-quinze euros.", "It's direct. That comes to seventy-five euros."),
    ],
    roleplay:
      "You work at the ticket desk of a French railway station. Sell the learner a ticket: ask where to, single or return, tell them the departure time using the 24-hour clock, the platform ('voie'), whether they need to change, and the price.",
  },

  // ── Chez moi ──────────────────────────────────────────────────────────────
  {
    id: "logement",
    unit: "wonen",
    title: "Mon appartement",
    titleEn: "Your home",
    canDo: "Describe where you live and the rooms in it.",
    level: "A1",
    phrases: [
      ph("jhabite-dans-appartement", "J'habite dans un appartement.", "I live in a flat.", "j'habite|I live; dans|in; un appartement|a flat", {
        say: "zha-BEET dahn zun na-par-tuh-MAHN",
        pattern: pat("J'habite ___.", "I live ___.", [
          ["J'habite dans une maison.", "in a house"],
          ["J'habite dans un studio.", "in a studio flat"],
          ["J'habite en ville.", "in town"],
          ["J'habite à la campagne.", "in the countryside"],
        ]),
      }),
      ph("trois-pieces", "Il y a trois pièces.", "There are three rooms.", "il y a|there are; trois pièces|three rooms", {
        say: "eel ya trwa pee-ESS",
        note: "'Une pièce' is any room. 'Une chambre' is only a bedroom. French flats are counted in 'pièces', not counting kitchen and bathroom.",
      }),
      ph("cuisine-petite", "La cuisine est petite, mais le salon est grand.", "The kitchen is small, but the living room is big.", "la cuisine|the kitchen; est petite|is small; mais|but; le salon|the living room; est grand|is big", {
        say: "la kwee-ZEEN ay puh-TEET, may luh sa-LON ay GRAHN",
        note: "The adjective follows the noun's gender: la cuisine → petite, le salon → grand.",
      }),
      ph("chambre-premier-etage", "Ma chambre est au premier étage.", "My bedroom is on the first floor.", "ma chambre|my bedroom; est|is; au premier étage|on the first floor", {
        say: "ma SHAHMBR ay toh pruh-mee-AIR ay-TAZH",
        note: "The ground floor is 'le rez-de-chaussée'; 'le premier étage' is one flight up, as in British English.",
      }),
      ph("salle-de-bains", "La salle de bains est à côté de la chambre.", "The bathroom is next to the bedroom.", "la salle de bains|the bathroom; est|is; à côté de|next to; la chambre|the bedroom", {
        say: "la sal duh BAN ay ta ko-TAY duh la SHAHMBR",
      }),
      ph("pas-de-jardin", "Il n'y a pas de jardin.", "There is no garden.", "il n'y a pas|there is not; de jardin|any garden", {
        say: "eel nya pa duh zhar-DAN",
        note: "The negative of 'il y a' is 'il n'y a pas de' — and 'un / une / des' become 'de' after it.",
      }),
      ph("grand-balcon", "Nous avons un grand balcon.", "We have a big balcony.", "nous avons|we have; un grand balcon|a big balcony", {
        say: "noo za-VON un grahn bal-KON",
      }),
      ph("quartier-calme", "C'est un quartier calme.", "It's a quiet neighbourhood.", "c'est|it is; un quartier|a neighbourhood; calme|quiet", {
        say: "say tun kar-tee-AY KALM",
      }),
    ],
    dialogue: [
      them("Tu habites où ?", "Where do you live?"),
      you("J'habite dans un appartement en ville.", "I live in a flat in town.", "Say you live in a flat in town."),
      them("Il est grand ?", "Is it big?"),
      you("Non, il est petit. Il y a deux pièces.", "No, it's small. There are two rooms.", "Say it's small, with two rooms."),
      them("Il y a un jardin ?", "Is there a garden?"),
      you("Non, il n'y a pas de jardin, mais il y a un balcon.", "No, there's no garden, but there is a balcony.", "No garden, but there is a balcony."),
    ],
    roleplay:
      "You are a French friend who is curious about where the learner lives. Ask whether it is a flat or a house, how many rooms, what the kitchen and living room are like, whether there is a garden or balcony, and whether the neighbourhood is quiet.",
  },
  {
    id: "ou-sont",
    unit: "wonen",
    title: "Où sont mes clés ?",
    titleEn: "Where things are, and your address",
    canDo: "Say where things are in a room and give your address.",
    level: "A1",
    phrases: [
      ph("cles-sur-la-table", "Les clés sont sur la table.", "The keys are on the table.", "les clés|the keys; sont|are; sur la table|on the table", {
        say: "lay KLAY son sur la TABL",
        pattern: pat("Les clés sont ___.", "The keys are ___.", [
          ["Les clés sont sous la chaise.", "under the chair"],
          ["Les clés sont dans le sac.", "in the bag"],
          ["Les clés sont dans la cuisine.", "in the kitchen"],
          ["Les clés sont près de la porte.", "near the door"],
        ]),
        note: "'Sur' (on) and 'sous' (under) differ only by the vowel: tight u versus oo. Get it wrong and the keys move.",
      }),
      ph("ou-est-mon-telephone", "Où est mon téléphone ?", "Where is my phone?", "où est|where is; mon téléphone|my phone", {
        say: "oo ay mon tay-lay-FON",
      }),
      ph("dans-le-salon", "Il est dans le salon, sur le canapé.", "It's in the living room, on the sofa.", "il est|it is; dans le salon|in the living room; sur le canapé|on the sofa", {
        say: "eel ay dahn luh sa-LON, sur luh ka-na-PAY",
        note: "There is no 'it' in French: a masculine thing is 'il', a feminine thing is 'elle'. Le téléphone → il; la clé → elle.",
      }),
      ph("velo-devant", "Le vélo est devant la porte.", "The bike is in front of the door.", "le vélo|the bike; est|is; devant|in front of; la porte|the door", {
        say: "luh vay-LO ay duh-VAHN la PORT",
      }),
      ph("chat-sous-le-lit", "Le chat est sous le lit.", "The cat is under the bed.", "le chat|the cat; est|is; sous le lit|under the bed", {
        say: "luh SHA ay soo luh LEE",
      }),
      ph("quelle-adresse", "Quelle est votre adresse ?", "What is your address?", "quelle est|what is; votre adresse|your address", {
        register: "formal",
        say: "kel ay votr a-DRESS",
        note: "French 'adresse' has one d and ends in -e.",
      }),
      ph("jhabite-au-douze", "J'habite au douze, rue de la Gare.", "I live at 12 rue de la Gare.", "j'habite|I live; au douze|at the twelve; rue de la Gare|Station Street", {
        say: "zha-BEET oh DOOZ, ru duh la GAR",
        note: "Number first, then the street — and the street name keeps its 'rue de …'.",
      }),
      ph("troisieme-etage", "C'est au troisième étage, à gauche.", "It's on the third floor, on the left.", "c'est|it is; au troisième étage|on the third floor; à gauche|on the left", {
        say: "say toh trwa-zee-EM ay-TAZH, a GOHSH",
      }),
    ],
    dialogue: [
      them("Bonjour, j'ai un colis pour vous. Quelle est votre adresse ?", "Hello, I have a parcel for you. What is your address?"),
      you("J'habite au douze, rue de la Gare.", "I live at 12 rue de la Gare.", "Give your address: number 12, rue de la Gare."),
      them("C'est à quel étage ?", "Which floor is it on?"),
      you("C'est au troisième étage, à gauche.", "It's on the third floor, on the left.", "Third floor, on the left."),
      them("Très bien, j'arrive dans dix minutes.", "Very good, I'll be there in ten minutes."),
      you("Merci, à tout de suite !", "Thanks, see you in a moment!", "Thank them and say see you in a moment."),
    ],
    roleplay:
      "You are a delivery driver phoning the learner in France. Ask for their address, the floor, and which door. Then, when you arrive, ask where to leave the parcel (on the table, in front of the door, next to the bike) and follow their instructions.",
  },
];
