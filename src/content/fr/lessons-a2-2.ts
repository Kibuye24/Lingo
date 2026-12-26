import type { Lesson } from "@/lib/types";
import { pat, ph, them, you } from "./build";

/** A2, part 2: travel and transport, opinions and preferences, services and errands. */
export const lessonsA2Part2: Lesson[] = [
  // ── Voyager ───────────────────────────────────────────────────────────────
  {
    id: "reserver",
    unit: "voyage",
    title: "Réserver une chambre",
    titleEn: "Booking a room",
    canDo: "Book a room politely, ask what's included and ask for something cheaper.",
    level: "A2",
    phrases: [
      ph("reserver-une-chambre", "Je voudrais réserver une chambre pour deux nuits.", "I'd like to book a room for two nights.", "je voudrais|I would like; réserver|to book; une chambre|a room; pour deux nuits|for two nights", {
        say: "zhuh voo-DRAY ray-zair-VAY une SHAHMBR poor duh NWEE",
        pattern: pat("Je voudrais réserver ___.", "I'd like to book ___.", [
          ["Je voudrais réserver une chambre double.", "a double room"],
          ["Je voudrais réserver une chambre pour une personne.", "a single room"],
          ["Je voudrais réserver une table pour ce soir.", "a table for tonight"],
          ["Je voudrais réserver deux places.", "two seats"],
        ]),
      }),
      ph("nous-arrivons-le", "Nous arrivons le douze juillet.", "We arrive on the twelfth of July.", "nous arrivons|we arrive; le douze juillet|the twelve July", {
        say: "noo za-ree-VON luh dooz zhwee-YAY",
      }),
      ph("jaimerais-vue-mer", "J'aimerais une chambre avec vue sur la mer.", "I'd like a room with a sea view.", "j'aimerais|I would like; une chambre|a room; avec vue|with view; sur la mer|on the sea", {
        say: "zhem-RAY une SHAHMBR a-vek VU sur la MAIR",
        note: "'J'aimerais' and 'je voudrais' are both conditionals, and both simply mean a polite 'I'd like'.",
      }),
      ph("vous-auriez", "Vous auriez une chambre moins chère ?", "Would you have a cheaper room?", "vous auriez|you would have; une chambre|a room; moins chère|less expensive", {
        register: "formal",
        say: "voo zo-ree-AY une SHAHMBR mwan SHAIR",
        note: "Putting 'avoir' or 'pouvoir' in the conditional softens a request: vous avez → vous auriez, vous pouvez → vous pourriez.",
      }),
      ph("petit-dejeuner-compris", "Est-ce que le petit déjeuner est compris ?", "Is breakfast included?", "est-ce que|is it that; le petit déjeuner|the breakfast; est compris|is included", {
        say: "ess-kuh luh puh-tee day-zhuh-NAY ay kom-PREE",
      }),
      ph("pourriez-vous-maider", "Pourriez-vous m'aider, s'il vous plaît ?", "Could you help me, please?", "pourriez-vous|could you; m'aider|help me; s'il vous plaît|please", {
        register: "formal",
        say: "poo-ree-ay VOO may-DAY, seel voo PLAY",
      }),
      ph("reservation-au-nom-de", "J'ai une réservation au nom de Martin.", "I have a reservation in the name of Martin.", "j'ai|I have; une réservation|a reservation; au nom de|in the name of; Martin|Martin", {
        say: "zhay une ray-zair-va-see-ON oh NON duh mar-TAN",
      }),
      ph("liberer-la-chambre", "Il faut libérer la chambre à quelle heure ?", "What time do we have to check out?", "il faut|it is necessary; libérer|to free; la chambre|the room; à quelle heure|at what time", {}),
    ],
    dialogue: [
      them("Hôtel de la Plage, bonjour.", "Hôtel de la Plage, hello."),
      you("Bonjour. Je voudrais réserver une chambre pour deux nuits.", "Hello. I'd like to book a room for two nights.", "Say you'd like to book a room for two nights."),
      them("Oui. Vous arrivez quand ?", "Yes. When are you arriving?"),
      you("Nous arrivons le douze juillet.", "We arrive on the twelfth of July.", "Say you (plural) arrive on 12 July."),
      them("J'ai une chambre double avec vue sur la mer, à cent vingt euros la nuit.", "I have a double room with a sea view, at a hundred and twenty euros a night."),
      you("Vous auriez une chambre moins chère ?", "Would you have a cheaper room?", "Politely ask whether they'd have a cheaper one."),
      them("Oui, sans vue, à quatre-vingt-dix euros.", "Yes, without a view, at ninety euros."),
      you("Parfait. Est-ce que le petit déjeuner est compris ?", "Perfect. Is breakfast included?", "Accept, then ask whether breakfast is included."),
      them("Oui, il est compris.", "Yes, it's included."),
    ],
    roleplay:
      "You are the receptionist of a small seaside hotel in France, on the phone. The learner wants to book. Ask for dates, number of nights and people, offer a room with a price, offer a cheaper one if asked, and answer questions about breakfast and check-out time. Then take the name for the reservation.",
  },
  {
    id: "retards",
    unit: "voyage",
    title: "Retards et problèmes",
    titleEn: "Delays and problems",
    canDo: "Explain a travel problem and find out what to do next.",
    level: "A2",
    phrases: [
      ph("train-a-du-retard", "Le train a vingt minutes de retard.", "The train is twenty minutes late.", "le train|the train; a|has; vingt minutes|twenty minutes; de retard|of delay", {
        say: "luh TRAN a van mee-NUT duh ruh-TAR",
        note: "A train 'has' lateness. A person 'is' late: je suis en retard.",
      }),
      ph("vol-annule", "Mon vol est annulé.", "My flight is cancelled.", "mon vol|my flight; est annulé|is cancelled", {
        say: "mon VOL ay ta-nu-LAY",
      }),
      ph("jai-rate-ma-correspondance", "J'ai raté ma correspondance.", "I missed my connection.", "j'ai raté|I have missed; ma correspondance|my connection", {
        say: "zhay ra-TAY ma ko-ress-pon-DAHNSS",
      }),
      ph("jai-perdu-ma-valise", "J'ai perdu ma valise.", "I've lost my suitcase.", "j'ai perdu|I have lost; ma valise|my suitcase", {
        pattern: pat("J'ai perdu ___.", "I've lost ___.", [
          ["J'ai perdu mon passeport.", "my passport"],
          ["J'ai perdu mon billet.", "my ticket"],
          ["J'ai perdu mon portefeuille.", "my wallet"],
          ["J'ai perdu mes clés.", "my keys"],
        ]),
      }),
      ph("ne-marche-pas", "La climatisation ne marche pas.", "The air conditioning isn't working.", "la climatisation|the air conditioning; ne marche pas|does not work", {
        say: "la klee-ma-tee-za-see-ON nuh MARSH pa",
        note: "For machines, 'marcher' (to walk) means 'to work'.",
      }),
      ph("plus-de-places", "Il n'y a plus de places.", "There are no seats left.", "il n'y a plus|there are no more; de places|seats", {
        say: "eel nya PLU duh PLASS",
        note: "'Ne … plus' means 'no longer / no more'. Here the s of 'plus' is silent.",
      }),
      ph("que-dois-je-faire", "Qu'est-ce que je dois faire ?", "What should I do?", "qu'est-ce que|what is it that; je dois|I must; faire|do", {
        say: "kess-kuh zhuh dwa FAIR",
      }),
      ph("train-suivant", "Je peux prendre le train suivant ?", "Can I take the next train?", "je peux|I can; prendre|take; le train suivant|the following train", {}),
    ],
    dialogue: [
      them("Bonjour, je peux vous aider ?", "Hello, can I help you?"),
      you("Oui. J'ai raté ma correspondance pour Marseille.", "Yes. I missed my connection to Marseille.", "Explain that you missed your connection to Marseille."),
      them("Ah, je vois. Le train suivant part à quinze heures.", "Ah, I see. The next train leaves at 3 pm."),
      you("Je peux prendre le train suivant avec ce billet ?", "Can I take the next train with this ticket?", "Ask if you can take the next train with this ticket."),
      them("Oui, mais il n'y a plus beaucoup de places.", "Yes, but there aren't many seats left."),
      you("Ce n'est pas grave. Il part de quelle voie ?", "It doesn't matter. Which platform does it leave from?", "Say that's fine and ask which platform."),
      them("Voie sept. Bon voyage !", "Platform seven. Have a good trip!"),
    ],
    roleplay:
      "You work at the information desk of a big French station. The learner has a travel problem — a missed connection, a cancelled train or a lost bag. Listen, ask one clarifying question, and tell them clearly what to do next, with a time and a platform.",
  },
  {
    id: "trajet",
    unit: "voyage",
    title: "Raconter un voyage",
    titleEn: "Describing a journey",
    canDo: "Describe a trip: what happened, and what it was like.",
    level: "A2",
    phrases: [
      ph("voyage-a-dure", "Le voyage a duré six heures.", "The journey took six hours.", "le voyage|the journey; a duré|lasted; six heures|six hours", {
        say: "luh vwa-YAZH a du-RAY see ZUR",
      }),
      ph("il-y-avait-du-monde", "Il y avait beaucoup de monde dans le train.", "There were a lot of people on the train.", "il y avait|there was; beaucoup de monde|a lot of people; dans le train|in the train", {
        say: "eel ya-VAY bo-KOO duh MOND dahn luh TRAN",
        note: "The imparfait paints the background — what things were like. 'Il y avait' is the imparfait of 'il y a'.",
      }),
      ph("il-faisait-chaud", "Il faisait très chaud.", "It was very hot.", "il faisait|it was making; très chaud|very hot", {
        say: "eel fuh-ZAY tray SHOH",
        note: "'Faisait' is pronounced fuh-ZAY, not fay-ZAY.",
      }),
      ph("paysage-magnifique", "C'était long, mais le paysage était magnifique.", "It was long, but the scenery was magnificent.", "c'était long|it was long; mais|but; le paysage|the scenery; était|was; magnifique|magnificent", {
        say: "say-TAY LON, may luh pay-ee-ZAZH ay-TAY ma-nyee-FEEK",
      }),
      ph("quand-je-suis-arrive", "Quand je suis arrivé, il pleuvait.", "When I arrived, it was raining.", "quand|when; je suis arrivé|I arrived; il pleuvait|it was raining", {
        say: "kahn zhuh swee za-ree-VAY, eel pluh-VAY",
        note: "The two past tenses work together: passé composé for the event (I arrived), imparfait for what was already going on (it was raining).",
      }),
      ph("dormi-pendant", "J'ai dormi pendant tout le trajet.", "I slept for the whole trip.", "j'ai dormi|I slept; pendant|during; tout le trajet|all the journey", {
        note: "'Pendant' is 'for' a finished stretch of time. 'Depuis' is for something still going on.",
      }),
      ph("hotel-ou-nous-avons-dormi", "L'hôtel où nous avons dormi était très calme.", "The hotel where we slept was very quiet.", "l'hôtel|the hotel; où|where; nous avons dormi|we slept; était|was; très calme|very quiet", {
        note: "'Où' joins sentences for places — and for times too: le jour où je suis arrivé.",
      }),
      ph("fatigues-mais-contents", "Nous étions fatigués, mais contents.", "We were tired but happy.", "nous étions|we were; fatigués|tired; mais|but; contents|happy", {
        say: "noo zay-tee-ON fa-tee-GAY, may kon-TAHN",
      }),
    ],
    dialogue: [
      them("Alors, ce voyage ? C'était comment ?", "So, this trip? How was it?"),
      you("C'était long ! Le voyage a duré six heures.", "It was long! The journey took six hours.", "Say it was long: six hours."),
      them("Six heures ! Il y avait du monde ?", "Six hours! Was it crowded?"),
      you("Oui, il y avait beaucoup de monde dans le train, et il faisait très chaud.", "Yes, there were a lot of people on the train, and it was very hot.", "Say the train was crowded and it was very hot."),
      them("Et quand tu es arrivé ?", "And when you arrived?"),
      you("Quand je suis arrivé, il pleuvait. Mais l'hôtel était très calme.", "When I arrived, it was raining. But the hotel was very quiet.", "It was raining when you arrived, but the hotel was very quiet."),
    ],
    roleplay:
      "You are a French friend meeting the learner just after a long trip. Ask how the journey was, how long it took, what the weather and the train or plane were like, and what happened when they arrived. Prompt them to describe (imparfait) as well as narrate (passé composé).",
  },

  // ── Opinions et préférences ───────────────────────────────────────────────
  {
    id: "a-mon-avis",
    unit: "opinions",
    title: "À mon avis",
    titleEn: "Giving an opinion and a reason",
    canDo: "Say what you think and why, and agree or disagree politely.",
    level: "A2",
    phrases: [
      ph("quen-penses-tu", "Qu'est-ce que tu penses de ce film ?", "What do you think of this film?", "qu'est-ce que|what is it that; tu penses|you think; de ce film|of this film", {
        register: "informal",
        say: "kess-kuh tu PAHNSS duh suh FEELM",
      }),
      ph("je-pense-que", "Je pense que c'est une bonne idée.", "I think it's a good idea.", "je pense|I think; que|that; c'est|it is; une bonne idée|a good idea", {
        note: "English can drop 'that'; French can never drop 'que'.",
      }),
      ph("a-mon-avis-trop-cher", "À mon avis, c'est trop cher.", "In my opinion, it's too expensive.", "à mon avis|in my opinion; c'est|it is; trop cher|too expensive", {
        say: "a mon na-VEE, say tro SHAIR",
      }),
      ph("je-trouve-que", "Je trouve que ce quartier est très agréable.", "I find this neighbourhood very pleasant.", "je trouve|I find; que|that; ce quartier|this neighbourhood; est|is; très agréable|very pleasant", {}),
      ph("parce-quelle-est-calme", "J'aime cette ville parce qu'elle est calme.", "I like this town because it's quiet.", "j'aime|I like; cette ville|this town; parce qu'elle est|because it is; calme|quiet", {
        say: "zhem set VEEL parss-kel ay KALM",
      }),
      ph("daccord-avec-toi", "Je suis d'accord avec toi.", "I agree with you.", "je suis|I am; d'accord|in agreement; avec toi|with you", {
        register: "informal",
        note: "In French you ARE in agreement: 'je suis d'accord'. Never 'j'agrée'.",
      }),
      ph("pas-tout-a-fait-daccord", "Je ne suis pas tout à fait d'accord.", "I don't entirely agree.", "je ne suis pas|I am not; tout à fait|completely; d'accord|in agreement", {
        say: "zhuh nuh swee pa too ta FAY da-KOR",
        note: "'Tout à fait' softens it. A flat 'Je ne suis pas d'accord' is quite direct.",
      }),
      ph("tu-as-raison", "Tu as raison.", "You're right.", "tu as|you have; raison|reason", {
        register: "informal",
        note: "You 'have' reason. Being wrong is 'avoir tort'.",
        pattern: pat("___", "Reacting to an opinion", [
          ["Vous avez raison.", "You're right. (formal)"],
          ["C'est vrai.", "That's true."],
          ["Ce n'est pas vrai.", "That's not true."],
          ["Ça dépend.", "It depends."],
        ]),
      }),
    ],
    dialogue: [
      them("Qu'est-ce que tu penses de ce restaurant ?", "What do you think of this restaurant?"),
      you("Je trouve que c'est très bon, mais à mon avis, c'est trop cher.", "I find it very good, but in my opinion it's too expensive.", "Say you find it very good, but in your opinion too expensive."),
      them("Tu as raison, c'est cher. Mais le service est excellent.", "You're right, it's expensive. But the service is excellent."),
      you("Je ne suis pas tout à fait d'accord. Le service est un peu lent.", "I don't entirely agree. The service is a bit slow.", "Disagree gently: the service is a bit slow."),
      them("Ça dépend des jours ! On revient la semaine prochaine ?", "It depends on the day! Shall we come back next week?"),
      you("Oui, je pense que c'est une bonne idée.", "Yes, I think that's a good idea.", "Agree that it's a good idea."),
    ],
    roleplay:
      "You and the learner have just left a restaurant, a film or a museum in France. Ask what they thought and why. Disagree with at least one of their opinions so they have to defend it with 'parce que', and agree warmly with another.",
  },
  {
    id: "comparer",
    unit: "opinions",
    title: "Plus, moins, aussi",
    titleEn: "Comparing things",
    canDo: "Compare two things and say which is best.",
    level: "A2",
    phrases: [
      ph("plus-grand-que", "Paris est plus grand que Lyon.", "Paris is bigger than Lyon.", "Paris|Paris; est|is; plus grand|bigger; que Lyon|than Lyon", {
        say: "pa-REE ay plu GRAHN kuh lee-ON",
        note: "More … than = plus … que. The adjective still agrees with the first thing: 'Paris est plus grand', but 'la ville est plus grande'.",
      }),
      ph("moins-cher-que", "Le train est moins cher que l'avion.", "The train is cheaper than the plane.", "le train|the train; est|is; moins cher|less expensive; que l'avion|than the plane", {
        say: "luh TRAN ay mwan SHAIR kuh la-vee-ON",
      }),
      ph("aussi-grande-que", "Elle est aussi grande que son frère.", "She is as tall as her brother.", "elle est|she is; aussi grande|as tall; que son frère|as her brother", {
        note: "'Son frère' is his OR her brother — 'son' agrees with 'frère', not with the owner.",
      }),
      ph("meilleur", "Le pain est meilleur dans cette boulangerie.", "The bread is better in this bakery.", "le pain|the bread; est meilleur|is better; dans|in; cette boulangerie|this bakery", {
        say: "luh PAN ay may-YUR dahn set boo-lahn-ZHREE",
        note: "'Better' as an adjective (a better thing) is 'meilleur', never 'plus bon'.",
      }),
      ph("mieux-que-moi", "Elle parle mieux français que moi.", "She speaks French better than me.", "elle parle|she speaks; mieux|better; français|French; que moi|than me", {
        say: "el parl mee-UH frahn-SAY kuh MWA",
        note: "'Better' as an adverb (doing something better) is 'mieux', never 'plus bien'.",
      }),
      ph("le-plus-beau", "C'est le plus beau musée de la ville.", "It's the most beautiful museum in town.", "c'est|it is; le plus beau|the most beautiful; musée|museum; de la ville|of the town", {
        note: "The most … = le / la / les plus … And 'in' after a superlative is 'de': le plus beau DE la ville.",
      }),
      ph("plus-de-monde", "Il y a plus de monde le samedi.", "There are more people on Saturdays.", "il y a|there is; plus de monde|more people; le samedi|the Saturday", {
        say: "eel ya PLUSS duh MOND luh sam-DEE",
        note: "With nouns it's 'plus de' / 'moins de' — and here the s of 'plus' is usually pronounced.",
      }),
      ph("je-prefere-la-mer", "Je préfère la mer à la montagne.", "I prefer the sea to the mountains.", "je préfère|I prefer; la mer|the sea; à la montagne|to the mountain", {}),
    ],
    dialogue: [
      them("Tu préfères Paris ou Lyon ?", "Do you prefer Paris or Lyon?"),
      you("Je préfère Lyon. C'est plus calme que Paris.", "I prefer Lyon. It's quieter than Paris.", "Say you prefer Lyon because it's quieter than Paris."),
      them("Oui, mais Paris est plus grand, et il y a plus de musées.", "Yes, but Paris is bigger, and there are more museums."),
      you("C'est vrai, mais Lyon est moins cher.", "That's true, but Lyon is cheaper.", "Concede, but point out that Lyon is cheaper."),
      them("Et pour manger ?", "And for eating?"),
      you("À mon avis, on mange mieux à Lyon !", "In my opinion, you eat better in Lyon!", "Say that in your opinion you eat better in Lyon."),
      them("Là, je suis d'accord avec toi.", "There, I agree with you."),
    ],
    roleplay:
      "You are a French friend who loves a good debate. Make the learner compare two things at a time — two cities, train versus plane, sea versus mountains, two restaurants — and say which is better and why. Take the opposite side each time.",
  },

  // ── Démarches et services ─────────────────────────────────────────────────
  {
    id: "poste-banque",
    unit: "services",
    title: "À la poste et à la banque",
    titleEn: "Post office, bank and paperwork",
    canDo: "Send a parcel, open an account and deal with a form.",
    level: "A2",
    phrases: [
      ph("envoyer-ce-colis", "Je voudrais envoyer ce colis en Angleterre.", "I'd like to send this parcel to England.", "je voudrais|I would like; envoyer|to send; ce colis|this parcel; en Angleterre|to England", {
        say: "zhuh voo-DRAY ahn-vwa-YAY suh ko-LEE ahn nahn-gluh-TAIR",
      }),
      ph("trois-timbres", "Je voudrais aussi trois timbres.", "I'd also like three stamps.", "je voudrais|I would like; aussi|also; trois timbres|three stamps", {
        say: "zhuh voo-DRAY oh-SEE trwa TAMBR",
      }),
      ph("ouvrir-un-compte", "Je voudrais ouvrir un compte.", "I'd like to open an account.", "je voudrais|I would like; ouvrir|to open; un compte|an account", {
        say: "zhuh voo-DRAY oo-VREER un KONT",
      }),
      ph("retirer-de-largent", "Je voudrais retirer de l'argent.", "I'd like to withdraw some money.", "je voudrais|I would like; retirer|to withdraw; de l'argent|some money", {
        say: "zhuh voo-DRAY ruh-tee-RAY duh lar-ZHAHN",
      }),
      ph("besoin-de-documents", "J'ai besoin de quels documents ?", "Which documents do I need?", "j'ai besoin|I have need; de quels documents|of which documents", {
        say: "zhay buh-ZWAN duh kel do-ku-MAHN",
        note: "To need is 'avoir besoin de': j'ai besoin d'aide, j'ai besoin de mon passeport.",
      }),
      ph("piece-didentite", "Vous avez une pièce d'identité ?", "Do you have some ID?", "vous avez|you have; une pièce|a piece; d'identité|of identity", {
        register: "formal",
        say: "voo za-vay une pee-ESS dee-dahn-tee-TAY",
      }),
      ph("remplir-ce-formulaire", "Il faut remplir ce formulaire.", "You have to fill in this form.", "il faut|it is necessary; remplir|to fill; ce formulaire|this form", {
        say: "eel fo rahn-PLEER suh for-mu-LAIR",
      }),
      ph("signez-ici", "Signez ici, s'il vous plaît.", "Sign here, please.", "signez|sign; ici|here; s'il vous plaît|please", {
        register: "formal",
        say: "see-nyay ee-SEE, seel voo PLAY",
      }),
    ],
    dialogue: [
      them("Bonjour, c'est à vous.", "Hello, it's your turn."),
      you("Bonjour. Je voudrais ouvrir un compte.", "Hello. I'd like to open an account.", "Say you'd like to open an account."),
      them("Très bien. Vous avez une pièce d'identité ?", "Very good. Do you have some ID?"),
      you("Oui, voici mon passeport. J'ai besoin de quels documents ?", "Yes, here is my passport. Which documents do I need?", "Hand over your passport and ask which documents you need."),
      them("Il faut aussi une facture avec votre adresse. Et il faut remplir ce formulaire.", "You also need a bill with your address. And you have to fill in this form."),
      you("D'accord. Je signe ici ?", "OK. Do I sign here?", "Agree and ask if you sign here."),
      them("Oui, signez ici, s'il vous plaît.", "Yes, sign here, please."),
    ],
    roleplay:
      "You work behind a counter in France — first at the post office, then at a bank. At the post office the learner sends a parcel abroad and buys stamps. At the bank they open an account: ask for ID, proof of address, and have them fill in and sign a form.",
  },
  {
    id: "au-telephone",
    unit: "services",
    title: "Au téléphone",
    titleEn: "Phone calls and appointments",
    canDo: "Make a phone call, ask for someone, and book or change an appointment.",
    level: "A2",
    phrases: [
      ph("allo-cest", "Allô, bonjour, c'est Josh à l'appareil.", "Hello, good morning, it's Josh speaking.", "allô|hello; bonjour|good day; c'est Josh|it is Josh; à l'appareil|on the device", {
        say: "a-LO, bon-ZHOOR, say josh a la-pa-RAY",
        note: "'Allô' is only for the phone. You never say it face to face.",
      }),
      ph("je-voudrais-parler-a", "Je voudrais parler à madame Martin, s'il vous plaît.", "I'd like to speak to Mrs Martin, please.", "je voudrais|I would like; parler|to speak; à madame Martin|to Mrs Martin; s'il vous plaît|please", {}),
      ph("de-la-part-de-qui", "C'est de la part de qui ?", "Who's calling?", "c'est|it is; de la part|on behalf; de qui|of whom", {
        say: "say duh la PAR duh KEE",
        note: "What a receptionist asks. Answer: 'De la part de …' and your name.",
      }),
      ph("ne-quittez-pas", "Ne quittez pas.", "Hold the line.", "ne quittez pas|do not leave", {
        register: "formal",
        say: "nuh kee-tay PA",
      }),
      ph("jappelle-pour", "J'appelle pour prendre rendez-vous.", "I'm calling to make an appointment.", "j'appelle|I call; pour|in order to; prendre rendez-vous|make an appointment", {
        say: "zha-PELL poor PRAHNDR rahn-day-VOO",
        note: "'Pour' + infinitive gives your purpose: in order to.",
        pattern: pat("J'appelle pour ___.", "I'm calling to ___.", [
          ["J'appelle pour annuler mon rendez-vous.", "cancel my appointment"],
          ["J'appelle pour changer l'heure du rendez-vous.", "change the time of the appointment"],
          ["J'appelle pour réserver une table.", "book a table"],
        ]),
      }),
      ph("laisser-un-message", "Je peux laisser un message ?", "Can I leave a message?", "je peux|I can; laisser|leave; un message|a message", {
        say: "zhuh puh lay-SAY un may-SAZH",
      }),
      ph("rappeler-plus-tard", "Je peux rappeler plus tard ?", "Can I call back later?", "je peux|I can; rappeler|call back; plus tard|later", {
        say: "zhuh puh ra-PLAY plu TAR",
      }),
      ph("epeler-votre-nom", "Vous pouvez épeler votre nom ?", "Can you spell your name?", "vous pouvez|you can; épeler|spell; votre nom|your name", {
        register: "formal",
        say: "voo poo-vay ay-PLAY votr NON",
      }),
    ],
    dialogue: [
      them("Cabinet Martin, bonjour.", "Martin's office, hello."),
      you("Allô, bonjour, c'est Josh à l'appareil. Je voudrais parler à madame Martin, s'il vous plaît.", "Hello, good morning, it's Josh speaking. I'd like to speak to Mrs Martin, please.", "Introduce yourself on the phone and ask for Mrs Martin."),
      them("Elle n'est pas là pour le moment. C'est à quel sujet ?", "She isn't here at the moment. What is it about?"),
      you("J'appelle pour prendre rendez-vous.", "I'm calling to make an appointment.", "Say you're calling to make an appointment."),
      them("Ne quittez pas… Elle est libre jeudi à quatorze heures.", "Hold the line… She's free on Thursday at 2 pm."),
      you("Jeudi, c'est parfait. Merci beaucoup.", "Thursday is perfect. Thank you very much.", "Accept Thursday and thank them."),
      them("Très bien, c'est noté. À jeudi !", "Very good, that's noted. See you Thursday!"),
    ],
    roleplay:
      "You are a receptionist in a French office, on the phone. The learner calls for someone who is not available. Ask who is calling and what it is about, offer to take a message or suggest they call back, then offer an appointment time and ask them to spell their name.",
  },
  {
    id: "probleme",
    unit: "services",
    title: "J'ai un problème",
    titleEn: "Explaining a problem and asking for help",
    canDo: "Explain what went wrong, ask someone to check, and thank them.",
    level: "A2",
    phrases: [
      ph("probleme-avec-ma-carte", "J'ai un problème avec ma carte.", "I have a problem with my card.", "j'ai|I have; un problème|a problem; avec ma carte|with my card", {
        say: "zhay un pro-BLEM a-vek ma KART",
        note: "'Problème' looks feminine but is masculine: un problème.",
        pattern: pat("J'ai un problème avec ___.", "I have a problem with ___.", [
          ["J'ai un problème avec mon téléphone.", "my phone"],
          ["J'ai un problème avec ma commande.", "my order"],
          ["J'ai un problème avec mon compte.", "my account"],
          ["J'ai un problème avec ma connexion internet.", "my internet connection"],
        ]),
      }),
      ph("ne-fonctionne-plus", "Ma carte ne fonctionne plus.", "My card doesn't work any more.", "ma carte|my card; ne fonctionne plus|no longer works", {
        say: "ma KART nuh fonk-see-ONN plu",
      }),
      ph("je-nai-rien-recu", "Je n'ai rien reçu.", "I haven't received anything.", "je n'ai|I have not; rien|nothing; reçu|received", {
        say: "zhuh nay ree-AN ruh-SU",
        note: "'Ne … rien' (nothing) sits in the same two places as ne … pas.",
      }),
      ph("jamais-eu-ce-probleme", "Je n'ai jamais eu ce problème.", "I've never had this problem.", "je n'ai jamais|I have never; eu|had; ce problème|this problem", {
        say: "zhuh nay zha-MAY U suh pro-BLEM",
        note: "'Eu', the participle of 'avoir', is pronounced as a single sound: the tight French u.",
      }),
      ph("vous-pouvez-verifier", "Est-ce que vous pouvez vérifier, s'il vous plaît ?", "Can you check, please?", "est-ce que|is it that; vous pouvez|you can; vérifier|check; s'il vous plaît|please", {
        register: "formal",
      }),
      ph("je-ne-comprends-pas-facture", "Je ne comprends pas cette facture.", "I don't understand this bill.", "je ne comprends pas|I don't understand; cette facture|this bill", {}),
      ph("vous-pouvez-mexpliquer", "Vous pouvez m'expliquer ?", "Can you explain it to me?", "vous pouvez|you can; m'expliquer|explain to me", {
        register: "formal",
        say: "voo poo-vay mex-plee-KAY",
      }),
      ph("merci-pour-votre-aide", "Merci pour votre aide.", "Thank you for your help.", "merci|thank you; pour|for; votre aide|your help", {
        say: "mair-SEE poor votr ED",
      }),
    ],
    dialogue: [
      them("Service client, bonjour. Je vous écoute.", "Customer service, hello. I'm listening."),
      you("Bonjour. J'ai un problème avec ma commande. Je n'ai rien reçu.", "Hello. I have a problem with my order. I haven't received anything.", "Explain: a problem with your order — nothing has arrived."),
      them("Vous avez commandé quand ?", "When did you order?"),
      you("Il y a deux semaines.", "Two weeks ago.", "Say two weeks ago."),
      them("Je vérifie… Le colis est à la poste depuis lundi.", "I'm checking… The parcel has been at the post office since Monday."),
      you("Je ne comprends pas. Je n'ai pas reçu de message.", "I don't understand. I didn't get a message.", "Say you don't understand: you got no message."),
      them("Je suis désolée. Je vous envoie le numéro du colis par mail.", "I'm sorry. I'll send you the parcel number by email."),
      you("D'accord. Merci pour votre aide.", "OK. Thank you for your help.", "Accept and thank them for their help."),
    ],
    roleplay:
      "You work in customer service for a French company (a bank, a phone company or an online shop). The learner calls with a problem. Ask when it started and what exactly happened, check your system, explain what went wrong, and tell them what you will do about it.",
  },
];
