import type { Lesson } from "@/lib/types";
import { pat, ph, them, you } from "./build";

/** A2, part 3: home and neighbours, free time, plans and wishes, feelings. */
export const lessonsA2Part3: Lesson[] = [
  // ── La maison et les voisins ──────────────────────────────────────────────
  {
    id: "panne",
    unit: "maison",
    title: "C'est en panne",
    titleEn: "Reporting something broken",
    canDo: "Tell a landlord or repair service what is broken and get someone to come.",
    level: "A2",
    phrases: [
      ph("chauffage-en-panne", "Le chauffage est en panne.", "The heating has broken down.", "le chauffage|the heating; est en panne|is out of order", {
        say: "luh shoh-FAZH ay tahn PAN",
        pattern: pat("___ est en panne.", "___ has broken down.", [
          ["L'ascenseur est en panne.", "the lift"],
          ["La machine à laver est en panne.", "the washing machine"],
          ["Le frigo est en panne.", "the fridge"],
        ]),
      }),
      ph("une-fuite", "Il y a une fuite dans la salle de bains.", "There's a leak in the bathroom.", "il y a|there is; une fuite|a leak; dans|in; la salle de bains|the bathroom", {
        say: "eel ya une FWEET dahn la sal duh BAN",
      }),
      ph("fenetre-cassee", "La fenêtre de la chambre est cassée.", "The bedroom window is broken.", "la fenêtre|the window; de la chambre|of the bedroom; est cassée|is broken", {
        note: "'Cassé' is used like an adjective here, so it agrees: la fenêtre est cassée, le verre est cassé.",
      }),
      ph("plus-deau-chaude", "Il n'y a plus d'eau chaude.", "There's no hot water any more.", "il n'y a plus|there is no more; d'eau chaude|hot water", {
        say: "eel nya plu DOH SHOHD",
      }),
      ph("porte-ne-ferme-plus", "La porte ne ferme plus.", "The door doesn't close any more.", "la porte|the door; ne ferme plus|no longer closes", {}),
      ph("envoyer-quelquun", "Vous pouvez envoyer quelqu'un ?", "Can you send someone?", "vous pouvez|you can; envoyer|send; quelqu'un|someone", {
        register: "formal",
        say: "voo poo-vay ahn-vwa-YAY kel-KUN",
      }),
      ph("quand-pouvez-vous-venir", "Quand est-ce que vous pouvez venir ?", "When can you come?", "quand|when; est-ce que|is it that; vous pouvez|you can; venir|come", {
        register: "formal",
        say: "kahn tess-kuh voo poo-vay vuh-NEER",
        note: "'Est-ce que' also follows question words: quand est-ce que, où est-ce que, pourquoi est-ce que.",
      }),
      ph("cest-urgent", "C'est urgent, s'il vous plaît.", "It's urgent, please.", "c'est|it is; urgent|urgent; s'il vous plaît|please", {
        say: "say tur-ZHAHN, seel voo PLAY",
      }),
    ],
    dialogue: [
      them("Allô ?", "Hello?"),
      you("Bonjour, monsieur. C'est votre locataire. Le chauffage est en panne.", "Hello, sir. It's your tenant. The heating has broken down.", "Greet your landlord, say who you are and that the heating has broken down."),
      them("Ah bon ? Depuis quand ?", "Oh really? Since when?"),
      you("Depuis hier soir. Et il n'y a plus d'eau chaude.", "Since yesterday evening. And there's no hot water any more.", "Since last night — and there's no more hot water."),
      them("Je vais appeler le plombier.", "I'll call the plumber."),
      you("Quand est-ce qu'il peut venir ? C'est urgent.", "When can he come? It's urgent.", "Ask when he can come, and stress that it's urgent."),
      them("Demain matin, entre huit heures et dix heures.", "Tomorrow morning, between eight and ten."),
    ],
    roleplay:
      "You are the learner's French landlord, slightly reluctant to spend money. They phone to report something broken in the flat. Ask what exactly is wrong and since when, try suggesting it can wait, and finally agree to send someone and give a time.",
  },
  {
    id: "voisins-menage",
    unit: "maison",
    title: "Le ménage et les voisins",
    titleEn: "Chores, housing and the neighbours",
    canDo: "Share out chores, talk about rent, and make small talk with a neighbour.",
    level: "A2",
    phrases: [
      ph("cest-ton-tour", "C'est ton tour de faire la vaisselle.", "It's your turn to do the washing-up.", "c'est|it is; ton tour|your turn; de faire|to do; la vaisselle|the washing-up", {
        register: "informal",
        say: "say ton TOOR duh fair la vay-SEL",
      }),
      ph("je-sors-les-poubelles", "Je sors les poubelles le mardi.", "I take the bins out on Tuesdays.", "je sors|I take out; les poubelles|the bins; le mardi|the Tuesday", {
        say: "zhuh sor lay poo-BEL luh mar-DEE",
      }),
      ph("je-les-fais-demain", "Les courses ? Je les fais demain.", "The shopping? I'll do it tomorrow.", "les courses|the shopping; je les fais|I do them; demain|tomorrow", {
        note: "'Le, la, les' replace a noun you've just mentioned and go before the verb: je les fais, je la connais, je le prends.",
      }),
      ph("jen-achete", "Il n'y a plus de lait. J'en achète demain.", "There's no milk left. I'll buy some tomorrow.", "il n'y a plus|there is no more; de lait|milk; j'en achète|I buy some; demain|tomorrow", {
        say: "eel nya plu duh LAY. zhahn na-SHET duh-MAN",
        note: "'En' replaces 'de + something': some, any, of it. J'achète du lait → j'en achète.",
      }),
      ph("jy-vais", "Le supermarché ? J'y vais ce soir.", "The supermarket? I'm going there this evening.", "le supermarché|the supermarket; j'y vais|I go there; ce soir|this evening", {
        say: "luh su-pair-mar-SHAY? zhee VAY suh SWAR",
        note: "'Y' replaces a place: there. Je vais au supermarché → j'y vais.",
      }),
      ph("loyer", "Le loyer est de sept cents euros par mois.", "The rent is seven hundred euros a month.", "le loyer|the rent; est de|is of; sept cents euros|seven hundred euros; par mois|per month", {
        say: "luh lwa-YAY ay duh set sahn ZUH-ro par MWA",
      }),
      ph("nouveau-voisin", "Bonjour ! Je suis votre nouveau voisin.", "Hello! I'm your new neighbour.", "bonjour|hello; je suis|I am; votre|your; nouveau voisin|new neighbour", {
        say: "bon-ZHOOR! zhuh swee votr noo-VO vwa-ZAN",
        note: "A woman says 'votre nouvelle voisine' (noo-VEL vwa-ZEEN).",
      }),
      ph("trop-de-bruit", "Excusez-moi, il y a un peu trop de bruit.", "Excuse me, there's a bit too much noise.", "excusez-moi|excuse me; il y a|there is; un peu|a little; trop de bruit|too much noise", {
        register: "formal",
        say: "ex-ku-zay MWA, eel ya un puh tro duh BRWEE",
      }),
    ],
    dialogue: [
      them("Bonjour ! Vous habitez ici depuis longtemps ?", "Hello! Have you lived here long?"),
      you("Non. Bonjour ! Je suis votre nouveau voisin.", "No. Hello! I'm your new neighbour.", "Say no, and introduce yourself as the new neighbour."),
      them("Bienvenue ! L'immeuble vous plaît ?", "Welcome! Do you like the building?"),
      you("Oui, beaucoup. Mais le soir, il y a un peu trop de bruit.", "Yes, very much. But in the evening there's a bit too much noise.", "Say yes, very much — but there's a bit too much noise in the evening."),
      them("Ah, ce sont les étudiants du troisième. Je vais leur parler.", "Ah, that's the students on the third floor. I'll speak to them."),
      you("Merci, c'est gentil. Et les poubelles, c'est quel jour ?", "Thanks, that's kind. And the bins, which day is it?", "Thank them, and ask which day the bins go out."),
      them("On sort les poubelles le mardi soir.", "We take the bins out on Tuesday evening."),
    ],
    roleplay:
      "You are a talkative neighbour in the learner's new building in France. Welcome them, ask how long they have been there and whether they like the flat, explain the house rules (bins, noise after ten), and ask what they think of the rent in the neighbourhood.",
  },

  // ── Les loisirs et la culture ─────────────────────────────────────────────
  {
    id: "passe-temps",
    unit: "loisirs",
    title: "Pendant mon temps libre",
    titleEn: "Hobbies, sport, films and music",
    canDo: "Talk about what you do in your free time and how long you've done it.",
    level: "A2",
    phrases: [
      ph("temps-libre", "Qu'est-ce que tu fais pendant ton temps libre ?", "What do you do in your free time?", "qu'est-ce que|what is it that; tu fais|you do; pendant|during; ton temps libre|your free time", {
        register: "informal",
        say: "kess-kuh tu FAY pahn-DAHN ton tahn LEEBR",
      }),
      ph("je-joue-au-foot", "Je joue au foot le dimanche.", "I play football on Sundays.", "je joue|I play; au foot|at football; le dimanche|the Sunday", {
        say: "zhuh ZHOO oh FOOT luh dee-MAHNSH",
        note: "Sports and games: jouer À (au foot, au tennis, aux cartes).",
        pattern: pat("Je joue ___.", "I play ___.", [
          ["Je joue au tennis.", "tennis"],
          ["Je joue au basket.", "basketball"],
          ["Je joue aux cartes.", "cards"],
          ["Je joue aux échecs.", "chess"],
        ]),
      }),
      ph("je-joue-de-la-guitare", "Je joue de la guitare depuis dix ans.", "I've played the guitar for ten years.", "je joue|I play; de la guitare|of the guitar; depuis dix ans|since ten years", {
        say: "zhuh ZHOO duh la gee-TAR duh-PWEE dee ZAHN",
        note: "Instruments: jouer DE (de la guitare, du piano).",
      }),
      ph("je-fais-de-la-natation", "Je fais de la natation deux fois par semaine.", "I go swimming twice a week.", "je fais|I do; de la natation|some swimming; deux fois|two times; par semaine|per week", {
        say: "zhuh fay duh la na-ta-see-ON duh FWA par suh-MEN",
        pattern: pat("Je fais ___.", "I do ___.", [
          ["Je fais du yoga.", "yoga"],
          ["Je fais du vélo.", "cycling"],
          ["Je fais de la randonnée.", "hiking"],
          ["Je fais de la danse.", "dancing"],
        ]),
      }),
      ph("jaime-lire", "J'aime lire, surtout des romans policiers.", "I like reading, especially detective novels.", "j'aime|I like; lire|to read; surtout|especially; des romans policiers|detective novels", {
        say: "zhem LEER, sur-TOO day ro-MAHN po-lee-see-AY",
      }),
      ph("je-minteresse-a", "Je m'intéresse à la photographie.", "I'm interested in photography.", "je m'intéresse|I interest myself; à la photographie|in photography", {
        say: "zhuh man-tay-RESS a la fo-to-gra-FEE",
      }),
      ph("jecoute-beaucoup-de-musique", "J'écoute beaucoup de musique.", "I listen to a lot of music.", "j'écoute|I listen to; beaucoup de|a lot of; musique|music", {
        say: "zhay-KOOT bo-KOO duh mu-ZEEK",
        note: "'Écouter' already contains the 'to': j'écoute la radio.",
      }),
      ph("quel-genre-de-films", "Quel genre de films est-ce que tu aimes ?", "What kind of films do you like?", "quel genre|what kind; de films|of films; est-ce que|is it that; tu aimes|you like", {
        register: "informal",
        say: "kel ZHAHNR duh FEELM ess-kuh tu EM",
      }),
    ],
    dialogue: [
      them("Qu'est-ce que tu fais pendant ton temps libre ?", "What do you do in your free time?"),
      you("Je fais de la natation et je joue de la guitare.", "I go swimming and I play the guitar.", "Say you go swimming and play the guitar."),
      them("De la guitare ! Depuis longtemps ?", "The guitar! For a long time?"),
      you("Je joue de la guitare depuis dix ans.", "I've played the guitar for ten years.", "Say you've played for ten years."),
      them("Moi, je m'intéresse au cinéma. Quel genre de films est-ce que tu aimes ?", "I'm interested in cinema. What kind of films do you like?"),
      you("J'aime les comédies. Et j'aime lire, surtout des romans policiers.", "I like comedies. And I like reading, especially detective novels.", "Say you like comedies, and reading — especially detective novels."),
    ],
    roleplay:
      "You are a French person at a language-exchange evening. Find out the learner's hobbies: sports, instruments, music, films, books. Ask how often and for how long they have done each, and find one interest you share.",
  },
  {
    id: "sortie",
    unit: "loisirs",
    title: "Si on sortait ?",
    titleEn: "Suggesting an outing and saying how it was",
    canDo: "Suggest going out, and describe a concert, film or show you went to.",
    level: "A2",
    phrases: [
      ph("si-on-allait", "Si on allait au concert samedi ?", "How about going to the concert on Saturday?", "si|if; on allait|we went; au concert|to the concert; samedi|Saturday", {
        say: "see on na-LAY oh kon-SAIR sam-DEE",
        note: "'Si on' + imparfait is a suggestion, not a past: Si on allait … ? Si on mangeait … ?",
      }),
      ph("ca-te-dirait", "Ça te dirait d'aller voir une exposition ?", "Would you fancy going to see an exhibition?", "ça te dirait|would that say to you; d'aller voir|to go see; une exposition|an exhibition", {
        register: "informal",
        say: "sa tuh dee-RAY da-lay VWAR une ex-po-zee-see-ON",
      }),
      ph("on-pourrait", "On pourrait aller au théâtre.", "We could go to the theatre.", "on pourrait|we could; aller|go; au théâtre|to the theatre", {
        say: "on poo-RAY a-LAY oh tay-ATR",
      }),
      ph("il-reste-des-places", "Il reste des places pour ce soir ?", "Are there any seats left for tonight?", "il reste|there remain; des places|some seats; pour ce soir|for this evening", {}),
      ph("alle-a-un-concert", "Hier soir, je suis allé à un concert.", "Last night I went to a concert.", "hier soir|yesterday evening; je suis allé|I went; à un concert|to a concert", {}),
      ph("cetait-genial", "C'était génial, il y avait une super ambiance.", "It was great, there was a fantastic atmosphere.", "c'était génial|it was great; il y avait|there was; une super ambiance|a great atmosphere", {
        say: "say-TAY zhay-nee-AL, eel ya-VAY une su-PAIR ahm-bee-AHNSS",
      }),
      ph("ma-beaucoup-plu", "Le film m'a beaucoup plu.", "I really liked the film.", "le film|the film; m'a|has me; beaucoup|a lot; plu|pleased", {
        say: "luh FEELM ma bo-KOO PLU",
        note: "'Plu' is the participle of 'plaire': the film pleased me. (It is also the participle of 'pleuvoir' — context decides.)",
      }),
      ph("pas-trop-aime", "Je n'ai pas trop aimé la fin.", "I didn't much like the ending.", "je n'ai pas|I have not; trop|too much; aimé|liked; la fin|the end", {
        say: "zhuh nay pa tro pay-MAY la FAN",
      }),
    ],
    dialogue: [
      them("Tu fais quelque chose samedi ?", "Are you doing anything on Saturday?"),
      you("Non, rien de spécial. Si on allait au concert ?", "No, nothing special. How about going to the concert?", "Say nothing special, and suggest the concert."),
      them("Bonne idée ! Il reste des places ?", "Good idea! Are there seats left?"),
      you("Je ne sais pas. Sinon, on pourrait aller au théâtre.", "I don't know. Otherwise, we could go to the theatre.", "Say you don't know — otherwise you could go to the theatre."),
      them("D'accord. Au fait, c'était comment, le film hier ?", "OK. By the way, how was the film yesterday?"),
      you("Le film m'a beaucoup plu, mais je n'ai pas trop aimé la fin.", "I really liked the film, but I didn't much like the ending.", "Say you really liked it, but not the ending so much."),
    ],
    roleplay:
      "You are a French friend planning the weekend with the learner. Ask what they feel like doing, react to their suggestions, check whether there are tickets left, and agree on one outing. Then ask about the last film, concert or show they went to and what it was like.",
  },

  // ── Projets et souhaits ───────────────────────────────────────────────────
  {
    id: "futur",
    unit: "avenir",
    title: "L'année prochaine",
    titleEn: "Talking about the future",
    canDo: "Say what you will do, using the futur simple.",
    level: "A2",
    phrases: [
      ph("que-feras-tu", "Qu'est-ce que tu feras l'année prochaine ?", "What will you do next year?", "qu'est-ce que|what is it that; tu feras|you will do; l'année prochaine|the next year", {
        register: "informal",
        say: "kess-kuh tu fuh-RA la-NAY pro-SHEN",
      }),
      ph("je-chercherai", "L'année prochaine, je chercherai un nouveau travail.", "Next year I'll look for a new job.", "l'année prochaine|the next year; je chercherai|I will look for; un nouveau travail|a new job", {
        say: "la-NAY pro-SHEN, zhuh shair-shuh-RAY un noo-VO tra-VIE",
        note: "The futur simple is the infinitive plus the endings -ai, -as, -a, -ons, -ez, -ont: chercher → je chercherai. Verbs in -re drop the e first: prendre → je prendrai.",
      }),
      ph("jirai-en-france", "J'irai en France cet été.", "I'll go to France this summer.", "j'irai|I will go; en France|to France; cet été|this summer", {
        say: "zhee-RAY ahn FRAHNSS set ay-TAY",
        note: "A dozen common verbs have an irregular future stem: aller → ir-, être → ser-, avoir → aur-, faire → fer-, venir → viendr-, voir → verr-, pouvoir → pourr-, vouloir → voudr-.",
      }),
      ph("nous-demenagerons", "Nous déménagerons à Lyon en septembre.", "We'll move to Lyon in September.", "nous déménagerons|we will move house; à Lyon|to Lyon; en septembre|in September", {
        say: "noo day-may-nazh-RON a lee-ON ahn sep-TAHMBR",
      }),
      ph("quand-je-serai", "Quand je serai à Paris, je t'appellerai.", "When I'm in Paris, I'll call you.", "quand|when; je serai|I will be; à Paris|in Paris; je t'appellerai|I will call you", {
        say: "kahn zhuh suh-RAY a pa-REE, zhuh ta-pel-RAY",
        note: "After 'quand', French uses the future where English uses the present: quand je SERAI à Paris.",
      }),
      ph("jacheterai-une-maison", "Un jour, j'achèterai une maison à la campagne.", "One day I'll buy a house in the country.", "un jour|one day; j'achèterai|I will buy; une maison|a house; à la campagne|in the countryside", {
        say: "un ZHOOR, zha-shet-RAY une may-ZON a la kahm-PAN-yuh",
      }),
      ph("jespere-que", "J'espère que tout ira bien.", "I hope everything will go well.", "j'espère|I hope; que|that; tout|everything; ira bien|will go well", {
        say: "zhess-PAIR kuh too tee-RA bee-AN",
      }),
      ph("on-verra", "On verra !", "We'll see!", "on|we; verra|will see", {
        say: "on vay-RA",
      }),
    ],
    dialogue: [
      them("Qu'est-ce que tu feras l'année prochaine ?", "What will you do next year?"),
      you("Je chercherai un nouveau travail. Et toi ?", "I'll look for a new job. And you?", "Say you'll look for a new job, and ask back."),
      them("Moi, je finirai mes études et j'irai au Canada.", "I'll finish my studies and go to Canada."),
      you("Super ! Tu resteras combien de temps ?", "Great! How long will you stay?", "React, and ask how long they'll stay."),
      them("Un an, peut-être deux. On verra !", "A year, maybe two. We'll see!"),
      you("J'espère que tout ira bien. Quand tu seras au Canada, je viendrai te voir.", "I hope everything goes well. When you're in Canada, I'll come and see you.", "Wish them well, and say you'll come and see them when they're in Canada."),
    ],
    roleplay:
      "You are a French friend talking with the learner about the coming year. Ask what they will do — work, studies, travel, moving house — using the futur simple ('Tu feras… ? Tu iras… ?'). Share your own plans and react to theirs.",
  },
  {
    id: "souhaits",
    unit: "avenir",
    title: "Ce que j'aimerais faire",
    titleEn: "Wishes and intentions",
    canDo: "Say what you would like to do, what you intend to do, and on what condition.",
    level: "A2",
    phrases: [
      ph("quaimerais-tu-faire", "Qu'est-ce que tu aimerais faire plus tard ?", "What would you like to do later on?", "qu'est-ce que|what is it that; tu aimerais|you would like; faire|to do; plus tard|later", {
        register: "informal",
        say: "kess-kuh tu em-RAY FAIR plu TAR",
      }),
      ph("jaimerais-voyager", "J'aimerais voyager en Asie.", "I'd like to travel in Asia.", "j'aimerais|I would like; voyager|to travel; en Asie|in Asia", {
        say: "zhem-RAY vwa-ya-ZHAY ahn na-ZEE",
        note: "The conditional is the future stem plus the imparfait endings: j'aimer-ais, tu aimer-ais, il aimer-ait.",
      }),
      ph("apprendre-a-cuisiner", "Je voudrais apprendre à cuisiner.", "I'd like to learn to cook.", "je voudrais|I would like; apprendre|to learn; à cuisiner|to cook", {
        note: "Learning to do something: apprendre À + infinitive.",
      }),
      ph("jai-envie-de", "J'ai envie de partir en vacances.", "I feel like going on holiday.", "j'ai envie|I have desire; de partir|to leave; en vacances|on holidays", {
        say: "zhay ahn-VEE duh par-TEER ahn va-KAHNSS",
      }),
      ph("ce-serait-bien", "Ce serait bien de vivre près de la mer.", "It would be nice to live near the sea.", "ce serait|it would be; bien|good; de vivre|to live; près de la mer|near the sea", {
        say: "suh suh-RAY bee-AN duh VEEVR pray duh la MAIR",
      }),
      ph("je-reve-de", "Je rêve d'habiter à l'étranger.", "I dream of living abroad.", "je rêve|I dream; d'habiter|of living; à l'étranger|abroad", {
        say: "zhuh REV da-bee-TAY a lay-trahn-ZHAY",
      }),
      ph("jai-lintention-de", "J'ai l'intention de reprendre mes études.", "I intend to go back to my studies.", "j'ai l'intention|I have the intention; de reprendre|to take up again; mes études|my studies", {
        say: "zhay lan-tahn-see-ON duh ruh-PRAHNDR may zay-TUD",
      }),
      ph("si-jai-assez-dargent", "Si j'ai assez d'argent, je partirai en voyage.", "If I have enough money, I'll go on a trip.", "si|if; j'ai|I have; assez d'argent|enough money; je partirai|I will leave; en voyage|on a trip", {
        note: "A real possibility: si + present, then the future. Never the future straight after 'si'.",
      }),
    ],
    dialogue: [
      them("Qu'est-ce que tu aimerais faire plus tard ?", "What would you like to do later on?"),
      you("J'aimerais voyager en Asie. Et toi ?", "I'd like to travel in Asia. And you?", "Say you'd like to travel in Asia, and ask back."),
      them("Moi, je rêve d'habiter à l'étranger. En Italie, par exemple.", "I dream of living abroad. In Italy, for example."),
      you("Ce serait bien ! Tu parles italien ?", "That would be nice! Do you speak Italian?", "React, and ask if they speak Italian."),
      them("Pas encore. Je voudrais apprendre cette année.", "Not yet. I'd like to learn this year."),
      you("Moi aussi, j'ai envie de changer de vie. Si j'ai assez d'argent, je partirai en voyage.", "Me too, I feel like changing my life. If I have enough money, I'll go on a trip.", "Say you too feel like a change of life — and if you have enough money, you'll go travelling."),
    ],
    roleplay:
      "You are a French friend in a dreamy mood, talking with the learner late in the evening. Ask what they would like to do one day, where they would like to live, what they would like to learn, and what they will do if they get the money or the time.",
  },
  {
    id: "promesses",
    unit: "avenir",
    title: "Promis !",
    titleEn: "Predictions and promises",
    canDo: "Make a promise, reassure someone, and say what you think will happen.",
    level: "A2",
    phrases: [
      ph("je-te-promets", "Je te promets, je serai à l'heure.", "I promise you, I'll be on time.", "je te promets|I promise you; je serai|I will be; à l'heure|on time", {
        register: "informal",
        say: "zhuh tuh pro-MAY, zhuh suh-RAY a LUR",
      }),
      ph("je-tappellerai", "Je t'appellerai demain matin, promis.", "I'll call you tomorrow morning, promise.", "je t'appellerai|I will call you; demain matin|tomorrow morning; promis|promised", {
        register: "informal",
      }),
      ph("je-noublierai-pas", "Je n'oublierai pas.", "I won't forget.", "je n'oublierai pas|I will not forget", {
        say: "zhuh noo-blee-RAY pa",
      }),
      ph("ne-tinquiete-pas", "Ne t'inquiète pas, ça ira.", "Don't worry, it'll be fine.", "ne t'inquiète pas|don't worry yourself; ça ira|it will go", {
        register: "informal",
        say: "nuh tan-kee-ET pa, sa ee-RA",
      }),
      ph("sur-que-tu-reussiras", "Je suis sûr que tu réussiras.", "I'm sure you'll succeed.", "je suis sûr|I am sure; que|that; tu réussiras|you will succeed", {
        register: "informal",
        say: "zhuh swee SUR kuh tu ray-u-see-RA",
        note: "A woman writes 'sûre'. Same sound.",
      }),
      ph("il-fera-beau", "Demain, il fera beau dans le sud.", "Tomorrow the weather will be fine in the south.", "demain|tomorrow; il fera beau|it will be fine; dans le sud|in the south", {
        say: "duh-MAN, eel fuh-RA BO dahn luh SUD",
      }),
      ph("il-y-aura-du-monde", "Il y aura beaucoup de monde ce week-end.", "There will be a lot of people this weekend.", "il y aura|there will be; beaucoup de monde|a lot of people; ce week-end|this weekend", {
        say: "eel yo-RA bo-KOO duh MOND suh wee-KEND",
      }),
      ph("dans-dix-ans", "Dans dix ans, tout le monde travaillera à la maison.", "In ten years, everyone will work from home.", "dans dix ans|in ten years; tout le monde|everyone; travaillera|will work; à la maison|at home", {
        note: "'Tout le monde' (everyone) is singular: tout le monde travaille.",
      }),
    ],
    dialogue: [
      them("J'ai mon examen demain. Je suis stressée.", "I have my exam tomorrow. I'm stressed."),
      you("Ne t'inquiète pas, ça ira. Je suis sûr que tu réussiras.", "Don't worry, it'll be fine. I'm sure you'll succeed.", "Reassure her: it'll be fine, you're sure she'll pass."),
      them("Merci. Tu viendras me chercher après ?", "Thanks. Will you come and pick me up afterwards?"),
      you("Oui, je te promets, je serai à l'heure.", "Yes, I promise you, I'll be on time.", "Promise you'll be on time."),
      them("Et n'oublie pas ton parapluie : il pleuvra demain.", "And don't forget your umbrella: it will rain tomorrow."),
      you("Je n'oublierai pas. Je t'appellerai demain matin, promis.", "I won't forget. I'll call you tomorrow morning, promise.", "Say you won't forget, and promise to call tomorrow morning."),
    ],
    roleplay:
      "You are a French friend who is nervous about something tomorrow — an exam, an interview or a move. The learner must reassure you, make predictions that it will go well, and make two or three concrete promises about how they will help.",
  },

  // ── Sentiments et relations ───────────────────────────────────────────────
  {
    id: "emotions",
    unit: "sentiments",
    title: "Comment tu te sens ?",
    titleEn: "Saying how you feel and why",
    canDo: "Name your feelings and explain what causes them.",
    level: "A2",
    phrases: [
      ph("content-de-te-voir", "Je suis content de te voir.", "I'm happy to see you.", "je suis content|I am happy; de te voir|to see you", {
        register: "informal",
        say: "zhuh swee kon-TAHN duh tuh VWAR",
        note: "A woman says 'contente' (kon-TAHNT). Feeling + 'de' + infinitive: content de, triste de, heureux de.",
      }),
      ph("triste-parce-que", "Je suis triste parce que mon ami est parti.", "I'm sad because my friend has left.", "je suis triste|I am sad; parce que|because; mon ami|my friend; est parti|has left", {}),
      ph("stresse-a-cause-du", "Je suis stressé à cause du travail.", "I'm stressed because of work.", "je suis stressé|I am stressed; à cause du|because of the; travail|work", {
        say: "zhuh swee stress-AY a KOHZ du tra-VIE",
        note: "'Parce que' is followed by a sentence; 'à cause de' by a noun.",
      }),
      ph("jai-peur-de", "J'ai peur de rater mon examen.", "I'm afraid of failing my exam.", "j'ai peur|I have fear; de rater|of failing; mon examen|my exam", {
        say: "zhay PUR duh ra-TAY mon neg-za-MAN",
      }),
      ph("ca-menerve", "Ça m'énerve !", "That gets on my nerves!", "ça|that; m'énerve|annoys me", {
        register: "informal",
        say: "sa may-NAIRV",
      }),
      ph("ca-me-fait-plaisir", "Ça me fait plaisir.", "I'm glad. / That makes me happy.", "ça|that; me fait|makes me; plaisir|pleasure", {
        say: "sa muh fay play-ZEER",
        note: "The warm reply to an invitation, a present or good news.",
      }),
      ph("tu-me-manques", "Tu me manques.", "I miss you.", "tu|you; me manques|are missing to me", {
        register: "informal",
        say: "tu muh MAHNK",
        note: "The roles are reversed: the person you miss is the subject. 'Tu me manques' = you are missing to me. 'Il me manque' = I miss him.",
      }),
      ph("je-minquiete-pour", "Je m'inquiète pour elle.", "I'm worried about her.", "je m'inquiète|I worry myself; pour elle|for her", {
        say: "zhuh man-kee-ET poor EL",
      }),
    ],
    dialogue: [
      them("Ça va ? Tu as l'air triste.", "Are you OK? You look sad."),
      you("Je suis triste parce que mon ami est parti hier.", "I'm sad because my friend left yesterday.", "Explain: you're sad because your friend left yesterday."),
      them("Oh, je comprends. Il te manque déjà ?", "Oh, I understand. Do you miss him already?"),
      you("Oui, il me manque. Et je suis stressé à cause du travail.", "Yes, I miss him. And I'm stressed because of work.", "Say yes, you miss him — and you're stressed because of work."),
      them("Viens dîner à la maison ce soir !", "Come and have dinner at ours tonight!"),
      you("Merci, ça me fait plaisir.", "Thanks, I'd love that.", "Thank them warmly: that makes you happy."),
    ],
    roleplay:
      "You are a close French friend and you notice the learner is not quite themselves. Ask how they feel and why, listen, ask what worries or annoys them, and try to cheer them up with an invitation.",
  },
  {
    id: "felicitations",
    unit: "sentiments",
    title: "Félicitations et excuses",
    titleEn: "Congratulating, apologising, describing character",
    canDo: "Congratulate, apologise and sympathise, and say what someone is like as a person.",
    level: "A2",
    phrases: [
      ph("felicitations-pour", "Félicitations pour ton nouveau travail !", "Congratulations on your new job!", "félicitations|congratulations; pour|for; ton nouveau travail|your new job", {
        register: "informal",
        say: "fay-lee-see-ta-see-ON poor ton noo-VO tra-VIE",
      }),
      ph("bon-anniversaire", "Bon anniversaire !", "Happy birthday!", "bon|good; anniversaire|birthday", {
        say: "bo na-nee-vair-SAIR",
        pattern: pat("Bon / Bonne ___ !", "Good wishes", [
          ["Bonne année !", "Happy New Year!"],
          ["Bonne chance !", "Good luck!"],
          ["Bon courage !", "Hang in there! (before something hard)"],
          ["Bon voyage !", "Have a good trip!"],
        ]),
      }),
      ph("vraiment-desole", "Je suis vraiment désolé pour le retard.", "I'm really sorry for being late.", "je suis|I am; vraiment désolé|really sorry; pour le retard|for the lateness", {
        say: "zhuh swee vray-MAHN day-zo-LAY poor luh ruh-TAR",
      }),
      ph("pas-fait-expres", "Excuse-moi, je ne l'ai pas fait exprès.", "Sorry, I didn't do it on purpose.", "excuse-moi|excuse me; je ne l'ai pas fait|I didn't do it; exprès|on purpose", {
        register: "informal",
        say: "ex-kuz MWA, zhuh nuh lay pa fay ex-PRAY",
      }),
      ph("ce-nest-pas-grave", "Ce n'est pas grave.", "It doesn't matter.", "ce n'est pas|it is not; grave|serious", {
        say: "suh nay pa GRAV",
        note: "The standard way to accept an apology.",
      }),
      ph("desole-dapprendre", "Je suis désolé d'apprendre ça.", "I'm sorry to hear that.", "je suis désolé|I am sorry; d'apprendre|to learn; ça|that", {
        note: "For bad news. French says sorry to 'learn' it rather than to 'hear' it.",
      }),
      ph("quelquun-de-genereux", "C'est quelqu'un de très généreux.", "He's a very generous person.", "c'est|it is; quelqu'un|someone; de très généreux|very generous", {
        say: "say kel-KUN duh tray zhay-nay-RUH",
        note: "'Quelqu'un de' + masculine adjective, whoever you're talking about: quelqu'un de bien, quelqu'un de drôle.",
      }),
      ph("gentil-mais-tetu", "Il est gentil, mais un peu têtu.", "He's kind, but a bit stubborn.", "il est|he is; gentil|kind; mais|but; un peu|a little; têtu|stubborn", {
        say: "eel ay zhahn-TEE, may un puh tay-TU",
        pattern: pat("Elle est ___.", "She is ___.", [
          ["Elle est gentille.", "kind"],
          ["Elle est patiente.", "patient"],
          ["Elle est sérieuse.", "serious"],
          ["Elle est généreuse.", "generous"],
          ["Elle est têtue.", "stubborn"],
        ]),
      }),
    ],
    dialogue: [
      them("Enfin ! Je t'attends depuis une demi-heure.", "At last! I've been waiting for you for half an hour."),
      you("Je suis vraiment désolé pour le retard.", "I'm really sorry for being late.", "Apologise sincerely for being late."),
      them("Ce n'est pas grave. J'ai une bonne nouvelle : j'ai trouvé un travail !", "It doesn't matter. I have good news: I've found a job!"),
      you("Félicitations pour ton nouveau travail !", "Congratulations on your new job!", "Congratulate them on the new job."),
      them("Merci ! La directrice est gentille, mais un peu têtue.", "Thanks! The manager is kind, but a bit stubborn."),
      you("C'est une personne qui écoute les autres ?", "Is she a person who listens to others?", "Ask whether she's a person who listens to others."),
      them("Oui, je crois. On verra !", "Yes, I think so. We'll see!"),
    ],
    roleplay:
      "You are a French friend with a lot of news: one piece of good news (a new job, a birthday, a wedding) and one piece of bad news (a lost job, an illness in the family). The learner arrives late — expect an apology — then must congratulate and sympathise appropriately. Then describe a new person in your life and ask about someone in theirs.",
  },
];
