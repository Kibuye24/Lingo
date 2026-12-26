import type { Lesson } from "@/lib/types";
import { pat, ph, them, you } from "./build";

/** A2, part 1: what happened, health and the body, work and study. */
export const lessonsA2Part1: Lesson[] = [
  // ── Raconter le passé ─────────────────────────────────────────────────────
  {
    id: "hier",
    unit: "passe",
    title: "Qu'est-ce que tu as fait hier ?",
    titleEn: "What you did yesterday",
    canDo: "Say what you did yesterday, using the passé composé with 'avoir'.",
    level: "A2",
    phrases: [
      ph("quas-tu-fait-hier", "Qu'est-ce que tu as fait hier ?", "What did you do yesterday?", "qu'est-ce que|what is it that; tu as fait|you have done; hier|yesterday", {
        register: "informal",
        say: "kess-kuh tu a FAY ee-AIR",
      }),
      ph("jai-travaille", "Hier, j'ai travaillé toute la journée.", "Yesterday I worked all day.", "hier|yesterday; j'ai travaillé|I have worked; toute la journée|all the day", {
        say: "ee-AIR, zhay tra-va-YAY toot la zhoor-NAY",
        note: "The everyday past tense is the passé composé: the present of 'avoir' plus a past participle. For -er verbs the participle ends in -é and sounds just like the infinitive.",
      }),
      ph("jai-mange-au-restaurant", "J'ai mangé au restaurant avec des amis.", "I ate at a restaurant with friends.", "j'ai mangé|I have eaten; au restaurant|at the restaurant; avec des amis|with friends", {
        say: "zhay mahn-ZHAY oh ress-to-RAHN a-vek day za-MEE",
      }),
      ph("jai-regarde-un-film", "Le soir, j'ai regardé un film.", "In the evening I watched a film.", "le soir|the evening; j'ai regardé|I have watched; un film|a film", {
        pattern: pat("J'ai ___.", "I ___ (past).", [
          ["J'ai fini mon livre.", "finished my book (-ir → -i)"],
          ["J'ai attendu le bus.", "waited for the bus (-re → -u)"],
          ["J'ai acheté du pain.", "bought some bread (-er → -é)"],
          ["J'ai dormi dix heures.", "slept ten hours"],
        ]),
      }),
      ph("jai-fait-et-pris", "J'ai fait les courses et j'ai pris un café.", "I did the shopping and had a coffee.", "j'ai fait|I have done; les courses|the shopping; et|and; j'ai pris|I have taken; un café|a coffee", {
        say: "zhay FAY lay KOORSS ay zhay PREE un ka-FAY",
        note: "The most common verbs have irregular participles that you simply learn: fait (faire), pris (prendre), vu (voir), bu (boire), lu (lire), eu (avoir), été (être), mis (mettre), dit (dire).",
      }),
      ph("on-a-bu-un-verre", "On a bu un verre après le travail.", "We had a drink after work.", "on a bu|we have drunk; un verre|a glass; après le travail|after work", {
        say: "on a BU un VAIR a-PRAY luh tra-VIE",
      }),
      ph("tu-as-vu-le-match", "Tu as vu le match ?", "Did you see the match?", "tu as vu|you have seen; le match|the match", {
        register: "informal",
        say: "tu a VU luh MATCH",
      }),
      ph("pas-bien-dormi", "Je n'ai pas bien dormi.", "I didn't sleep well.", "je n'ai pas|I have not; bien|well; dormi|slept", {
        say: "zhuh nay pa bee-AN dor-MEE",
        note: "In the passé composé, ne … pas wraps the auxiliary only: je N'ai PAS dormi. Short adverbs like 'bien' also slip in before the participle.",
      }),
    ],
    dialogue: [
      them("Qu'est-ce que tu as fait hier ?", "What did you do yesterday?"),
      you("Hier, j'ai travaillé toute la journée.", "Yesterday I worked all day.", "Say you worked all day."),
      them("Et le soir ?", "And in the evening?"),
      you("Le soir, j'ai mangé au restaurant avec des amis.", "In the evening I ate at a restaurant with friends.", "Say you ate out with friends in the evening."),
      them("Super ! Tu as vu le match ?", "Great! Did you see the match?"),
      you("Non, je n'ai pas vu le match. J'ai regardé un film.", "No, I didn't see the match. I watched a film.", "Say no, you didn't see it — you watched a film."),
    ],
    roleplay:
      "It is Monday morning and you are the learner's French colleague. Ask what they did yesterday: in the morning, in the afternoon and in the evening. Ask follow-up questions (Where did you eat? What did you watch?) and tell them about your own Sunday in the passé composé.",
  },
  {
    id: "week-end-dernier",
    unit: "passe",
    title: "Je suis allé…",
    titleEn: "Where you went last weekend",
    canDo: "Talk about going, coming, leaving and staying, using the passé composé with 'être'.",
    level: "A2",
    phrases: [
      ph("tu-es-sorti", "Tu es sorti ce week-end ?", "Did you go out this weekend?", "tu es sorti|you have gone out; ce week-end|this weekend", {
        register: "informal",
        say: "tu ay sor-TEE suh wee-KEND",
        note: "Written 'sortie' when you're talking to a woman. You can't hear the difference.",
      }),
      ph("je-suis-alle-au-marche", "Samedi, je suis allé au marché.", "On Saturday I went to the market.", "samedi|Saturday; je suis allé|I went; au marché|to the market", {
        say: "sam-DEE, zhuh swee za-LAY oh mar-SHAY",
        note: "A small group of verbs — mostly about movement — form the past with 'être' instead of 'avoir': aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, and their relatives (rentrer, revenir, devenir).",
      }),
      ph("elle-est-partie", "Elle est partie à huit heures.", "She left at eight o'clock.", "elle est partie|she left; à huit heures|at eight o'clock", {
        say: "el ay par-TEE a wee TUR",
        note: "With 'être', the participle agrees with the subject like an adjective: il est parti, elle est partie, ils sont partis, elles sont parties.",
      }),
      ph("parents-sont-arrives", "Mes parents sont arrivés vendredi soir.", "My parents arrived on Friday evening.", "mes parents|my parents; sont arrivés|arrived; vendredi soir|Friday evening", {
        say: "may pa-RAHN son ta-ree-VAY vahn-druh-DEE SWAR",
      }),
      ph("nous-sommes-restes", "Nous sommes restés à la maison.", "We stayed at home.", "nous sommes restés|we stayed; à la maison|at home", {
        say: "noo som ress-TAY a la may-ZON",
      }),
      ph("frere-est-venu", "Mon frère est venu dimanche.", "My brother came on Sunday.", "mon frère|my brother; est venu|came; dimanche|Sunday", {}),
      ph("je-me-suis-leve-tard", "Dimanche, je me suis levé tard.", "On Sunday I got up late.", "dimanche|Sunday; je me suis levé|I got myself up; tard|late", {
        say: "dee-MAHNSH, zhuh muh swee luh-VAY TAR",
        note: "Every reflexive verb also takes 'être': je me suis levé, elle s'est couchée, nous nous sommes retrouvés.",
      }),
      ph("je-suis-ne-a", "Je suis né à Londres.", "I was born in London.", "je suis né|I was born; à Londres|in London", {
        say: "zhuh swee NAY a LONDR",
        note: "A woman writes 'née'. French says 'I am born', in the passé composé — never 'j'étais né'.",
      }),
    ],
    dialogue: [
      them("Tu es sorti ce week-end ?", "Did you go out this weekend?"),
      you("Oui, samedi, je suis allé au marché.", "Yes, on Saturday I went to the market.", "Say yes: on Saturday you went to the market."),
      them("Et dimanche ?", "And on Sunday?"),
      you("Dimanche, je me suis levé tard et je suis resté à la maison.", "On Sunday I got up late and stayed at home.", "Say you got up late and stayed at home."),
      them("Moi, je suis partie à la campagne. Je suis rentrée hier soir.", "I went off to the countryside. I got back last night."),
      you("Tu es partie avec qui ?", "Who did you go with?", "Ask who she went with."),
      them("Avec ma sœur. Elle est venue de Lyon.", "With my sister. She came from Lyon."),
    ],
    roleplay:
      "You are a French friend catching up with the learner on Monday. Ask where they went at the weekend, when they left and came back, who came to see them, and what time they got up. Describe your own weekend trip using verbs that take 'être'.",
  },
  {
    id: "raconter",
    unit: "passe",
    title: "D'abord, ensuite, à la fin",
    titleEn: "Telling a story in order",
    canDo: "Tell a short story step by step and ask someone how something went.",
    level: "A2",
    phrases: [
      ph("cetait-comment", "C'était comment, tes vacances ?", "How was your holiday?", "c'était|it was; comment|how; tes vacances|your holidays", {
        register: "informal",
        say: "say-TAY ko-MAHN, tay va-KAHNSS",
        note: "'Les vacances' is always plural in French.",
      }),
      ph("dabord-musee", "D'abord, nous avons visité le musée.", "First, we visited the museum.", "d'abord|first; nous avons visité|we visited; le musée|the museum", {
        say: "da-BOR, noo za-VON vee-zee-TAY luh mu-ZAY",
      }),
      ph("ensuite-dejeune", "Ensuite, nous avons déjeuné dans un petit restaurant.", "Then we had lunch in a little restaurant.", "ensuite|then; nous avons déjeuné|we lunched; dans|in; un petit restaurant|a little restaurant", {
        say: "ahn-SWEET, noo za-VON day-zhuh-NAY",
      }),
      ph("apres-ca-plage", "Après ça, nous sommes allés à la plage.", "After that, we went to the beach.", "après ça|after that; nous sommes allés|we went; à la plage|to the beach", {}),
      ph("tout-a-coup", "Tout à coup, il a commencé à pleuvoir.", "Suddenly it started to rain.", "tout à coup|suddenly; il a commencé|it began; à pleuvoir|to rain", {
        say: "too ta KOO, eel a ko-mahn-SAY a pluh-VWAR",
      }),
      ph("a-la-fin", "À la fin, nous sommes rentrés à l'hôtel.", "In the end, we went back to the hotel.", "à la fin|at the end; nous sommes rentrés|we went back; à l'hôtel|to the hotel", {
        pattern: pat("___, …", "Putting events in order", [
          ["D'abord, j'ai pris le métro.", "First, …"],
          ["Ensuite, j'ai acheté un billet.", "Then, …"],
          ["Puis, j'ai attendu le train.", "Then, …"],
          ["Finalement, je suis arrivé en retard.", "Finally, …"],
        ]),
      }),
      ph("quest-ce-qui-sest-passe", "Qu'est-ce qui s'est passé ?", "What happened?", "qu'est-ce qui|what is it that; s'est passé|happened", {
        say: "kess-kee say pa-SAY",
      }),
      ph("il-y-a-deux-ans", "Je suis allé en Espagne il y a deux ans.", "I went to Spain two years ago.", "je suis allé|I went; en Espagne|to Spain; il y a|ago; deux ans|two years", {
        note: "'Il y a' before an amount of time means 'ago': il y a deux ans, il y a une semaine, il y a dix minutes.",
      }),
    ],
    dialogue: [
      them("C'était comment, tes vacances ?", "How was your holiday?"),
      you("C'était génial ! Nous sommes allés en Espagne.", "It was great! We went to Spain.", "Say it was great, and that you (plural) went to Spain."),
      them("Qu'est-ce que vous avez fait ?", "What did you do?"),
      you("D'abord, nous avons visité le musée. Ensuite, nous sommes allés à la plage.", "First we visited the museum. Then we went to the beach.", "First the museum, then the beach."),
      them("Et il a fait beau ?", "And was the weather nice?"),
      you("Oui, mais à la fin, il a commencé à pleuvoir.", "Yes, but in the end it started to rain.", "Say yes, but in the end it started raining."),
    ],
    roleplay:
      "You are a French friend who wants to hear all about the learner's last holiday or day trip. Ask how it was, then ask 'Et ensuite ?' and 'Qu'est-ce qui s'est passé ?' to draw out the story step by step. Ask when exactly it was so they use 'il y a'.",
  },

  // ── La santé et le corps ──────────────────────────────────────────────────
  {
    id: "ca-fait-mal",
    unit: "sante",
    title: "Ça ne va pas",
    titleEn: "Feeling ill and saying what hurts",
    canDo: "Say that you're unwell, what hurts and since when.",
    level: "A2",
    phrases: [
      ph("quest-ce-qui-ne-va-pas", "Qu'est-ce qui ne va pas ?", "What's wrong?", "qu'est-ce qui|what is it that; ne va pas|does not go", {
        say: "kess-kee nuh va PA",
      }),
      ph("je-ne-me-sens-pas-bien", "Je ne me sens pas bien.", "I don't feel well.", "je ne me sens pas|I don't feel myself; bien|well", {
        say: "zhuh nuh muh sahn pa bee-AN",
        note: "'Se sentir' is reflexive. In the negative, 'ne' comes before the 'me' and 'pas' after the verb.",
      }),
      ph("jai-mal-a-la-tete", "J'ai mal à la tête.", "I have a headache.", "j'ai mal|I have pain; à la tête|at the head", {
        say: "zhay mal a la TET",
        note: "Pain is 'avoir mal à' + the body part with its article — and à + le / les fuse as always: au dos, aux dents.",
        pattern: pat("J'ai mal ___.", "My ___ hurts.", [
          ["J'ai mal au dos.", "back"],
          ["J'ai mal au ventre.", "stomach"],
          ["J'ai mal à la gorge.", "throat"],
          ["J'ai mal aux dents.", "teeth"],
        ]),
      }),
      ph("jai-de-la-fievre", "J'ai de la fièvre.", "I have a temperature.", "j'ai|I have; de la fièvre|some fever", {
        say: "zhay duh la fee-EVR",
      }),
      ph("je-tousse", "Je tousse beaucoup, surtout la nuit.", "I'm coughing a lot, especially at night.", "je tousse|I cough; beaucoup|a lot; surtout|especially; la nuit|the night", {}),
      ph("malade-depuis-hier", "Je suis malade depuis hier.", "I've been ill since yesterday.", "je suis malade|I am ill; depuis hier|since yesterday", {
        note: "Still ill now, so: 'depuis' + present tense.",
      }),
      ph("tres-fatigue", "Je suis très fatigué.", "I'm very tired.", "je suis|I am; très fatigué|very tired", {
        say: "zhuh swee tray fa-tee-GAY",
        note: "A woman writes 'fatiguée'; the sound is the same.",
      }),
      ph("fait-mal-au-genou", "Je me suis fait mal au genou.", "I've hurt my knee.", "je me suis fait mal|I did myself harm; au genou|at the knee", {
        say: "zhuh muh swee fay MAL oh zhuh-NOO",
        note: "French uses 'the' with body parts, because the reflexive 'me' already says whose knee it is.",
      }),
    ],
    dialogue: [
      them("Ça ne va pas ? Qu'est-ce qui ne va pas ?", "Aren't you well? What's wrong?"),
      you("Je ne me sens pas bien. J'ai mal à la tête.", "I don't feel well. I have a headache.", "Say you don't feel well and you have a headache."),
      them("Tu as de la fièvre ?", "Do you have a temperature?"),
      you("Oui, et je tousse beaucoup.", "Yes, and I'm coughing a lot.", "Say yes, and that you're coughing a lot."),
      them("Depuis quand ?", "Since when?"),
      you("Je suis malade depuis hier.", "I've been ill since yesterday.", "Say you've been ill since yesterday."),
      them("Tu dois rester au lit. Je vais appeler le médecin.", "You must stay in bed. I'm going to call the doctor."),
    ],
    roleplay:
      "You are the learner's French flatmate and they look terrible this morning. Ask what's wrong, where it hurts, whether they have a temperature and since when. Be sympathetic and tell them what they should do.",
  },
  {
    id: "chez-le-medecin",
    unit: "sante",
    title: "Chez le médecin",
    titleEn: "At the doctor's",
    canDo: "Make an appointment and get through a simple consultation.",
    level: "A2",
    phrases: [
      ph("prendre-rendez-vous", "Je voudrais prendre rendez-vous.", "I'd like to make an appointment.", "je voudrais|I would like; prendre|to take; rendez-vous|appointment", {
        say: "zhuh voo-DRAY PRAHNDR rahn-day-VOO",
        note: "You 'take' an appointment in French, with no article: prendre rendez-vous.",
      }),
      ph("le-plus-tot-possible", "Le plus tôt possible, s'il vous plaît.", "As soon as possible, please.", "le plus tôt|the earliest; possible|possible; s'il vous plaît|please", {}),
      ph("depuis-quand-mal", "Depuis quand avez-vous mal ?", "How long have you been in pain?", "depuis quand|since when; avez-vous|have you; mal|pain", {
        register: "formal",
        note: "The doctor's question. Doctors and officials often use inversion (avez-vous) — you only need to understand it.",
      }),
      ph("mal-depuis-trois-jours", "J'ai mal depuis trois jours.", "It's been hurting for three days.", "j'ai mal|I have pain; depuis|since; trois jours|three days", {
        say: "zhay MAL duh-PWEE trwa ZHOOR",
      }),
      ph("je-suis-allergique", "Je suis allergique à l'aspirine.", "I'm allergic to aspirin.", "je suis|I am; allergique|allergic; à l'aspirine|to aspirin", {
        say: "zhuh swee za-lair-ZHEEK a lass-pee-REEN",
      }),
      ph("pas-de-medicaments", "Je ne prends pas de médicaments.", "I'm not taking any medication.", "je ne prends pas|I don't take; de médicaments|any medicines", {}),
      ph("cest-grave", "C'est grave, docteur ?", "Is it serious, doctor?", "c'est|it is; grave|serious; docteur|doctor", {
        note: "You talk about 'le médecin' but you address them as 'docteur'.",
      }),
      ph("une-ordonnance", "Je vous fais une ordonnance.", "I'll write you a prescription.", "je|I; vous|to you; fais|make; une ordonnance|a prescription", {
        register: "formal",
        say: "zhuh voo fay une or-do-NAHNSS",
        note: "What the doctor says. 'Vous' here means 'for you' and sits before the verb, like all object pronouns.",
      }),
    ],
    dialogue: [
      them("Cabinet du docteur Martin, bonjour.", "Doctor Martin's surgery, hello."),
      you("Bonjour. Je voudrais prendre rendez-vous, s'il vous plaît.", "Hello. I'd like to make an appointment, please.", "Greet them and ask for an appointment."),
      them("Oui. C'est urgent ?", "Yes. Is it urgent?"),
      you("Oui. J'ai mal au ventre depuis trois jours.", "Yes. I've had stomach ache for three days.", "Say yes: stomach ache for three days."),
      them("Vous pouvez venir demain à dix heures ?", "Can you come tomorrow at ten?"),
      you("Oui, c'est parfait. Merci beaucoup.", "Yes, that's perfect. Thank you very much.", "Accept and thank them."),
      them("À demain. Au revoir.", "See you tomorrow. Goodbye."),
    ],
    roleplay:
      "First you are the receptionist at a French doctor's surgery: take the learner's call, ask whether it is urgent and offer a time. Then you are the doctor: ask what hurts, since when, whether they have allergies or take medication, reassure them and say you are writing a prescription.",
  },
  {
    id: "pharmacie",
    unit: "sante",
    title: "À la pharmacie",
    titleEn: "At the pharmacy",
    canDo: "Ask for a remedy and understand simple advice and instructions.",
    level: "A2",
    phrases: [
      ph("quelque-chose-contre", "Vous avez quelque chose contre la toux ?", "Do you have something for a cough?", "vous avez|you have; quelque chose|something; contre|against; la toux|the cough", {
        say: "voo za-vay kel-kuh SHOHZ kontr la TOO",
        note: "French takes medicine 'against' a problem, not 'for' it.",
        pattern: pat("Vous avez quelque chose contre ___ ?", "Do you have something for ___?", [
          ["Vous avez quelque chose contre le rhume ?", "a cold"],
          ["Vous avez quelque chose contre la fièvre ?", "a temperature"],
          ["Vous avez quelque chose contre le mal de tête ?", "a headache"],
          ["Vous avez quelque chose contre le mal de gorge ?", "a sore throat"],
        ]),
      }),
      ph("prenez-un-comprime", "Prenez un comprimé trois fois par jour.", "Take one tablet three times a day.", "prenez|take; un comprimé|a tablet; trois fois|three times; par jour|per day", {
        register: "formal",
        say: "pruh-nay un kom-pree-MAY trwa FWA par ZHOOR",
        note: "Instructions use the imperative: the 'vous' form of the verb with no pronoun. Prenez, buvez, restez.",
      }),
      ph("avant-ou-apres", "Avant ou après les repas ?", "Before or after meals?", "avant|before; ou|or; après|after; les repas|the meals", {}),
      ph("ne-prenez-pas-plus", "Ne prenez pas plus de quatre comprimés par jour.", "Don't take more than four tablets a day.", "ne prenez pas|do not take; plus de|more than; quatre comprimés|four tablets; par jour|per day", {
        register: "formal",
        note: "A negative instruction just wraps the imperative in ne … pas.",
      }),
      ph("il-faut-boire", "Il faut boire beaucoup d'eau.", "You need to drink a lot of water.", "il faut|it is necessary; boire|to drink; beaucoup d'eau|a lot of water", {
        say: "eel fo BWAR bo-koo DOH",
      }),
      ph("vous-devez-vous-reposer", "Vous devez vous reposer.", "You must rest.", "vous devez|you must; vous reposer|rest yourself", {
        register: "formal",
        note: "Two 'vous' in a row: the first is the subject, the second belongs to the reflexive verb 'se reposer'.",
      }),
      ph("si-ca-ne-va-pas-mieux", "Si ça ne va pas mieux, allez voir un médecin.", "If it doesn't get better, go and see a doctor.", "si|if; ça ne va pas mieux|it doesn't go better; allez voir|go see; un médecin|a doctor", {
        register: "formal",
      }),
      ph("bon-retablissement", "Bon rétablissement !", "Get well soon!", "bon|good; rétablissement|recovery", {
        say: "bon ray-ta-bleess-MAHN",
      }),
    ],
    dialogue: [
      them("Bonjour, je peux vous aider ?", "Hello, can I help you?"),
      you("Bonjour. Vous avez quelque chose contre la toux ?", "Hello. Do you have something for a cough?", "Ask for something for a cough."),
      them("Oui, ce sirop. Prenez une cuillère matin et soir.", "Yes, this syrup. Take one spoonful morning and evening."),
      you("Avant ou après les repas ?", "Before or after meals?", "Ask: before or after meals?"),
      them("Après les repas. Et il faut boire beaucoup d'eau.", "After meals. And you need to drink a lot of water."),
      you("D'accord. Et si ça ne va pas mieux ?", "OK. And if it doesn't get better?", "Ask what to do if it doesn't get better."),
      them("Si ça ne va pas mieux dans trois jours, allez voir un médecin. Bon rétablissement !", "If it's no better in three days, go and see a doctor. Get well soon!"),
    ],
    roleplay:
      "You are a pharmacist in France. The learner comes in with a minor problem (cough, cold, headache, sore throat). Ask one or two questions, recommend something, and give clear instructions: how many, how often, before or after meals, and when to see a doctor.",
  },

  // ── Le travail et les études ──────────────────────────────────────────────
  {
    id: "mon-travail",
    unit: "travail",
    title: "Mon travail",
    titleEn: "Your job, tasks and colleagues",
    canDo: "Describe what you do at work and who you work with.",
    level: "A2",
    phrases: [
      ph("je-travaille-comme", "Je travaille comme comptable dans une petite entreprise.", "I work as an accountant in a small company.", "je travaille|I work; comme comptable|as accountant; dans|in; une petite entreprise|a small company", {
        say: "zhuh tra-VIE kom kon-TABL dahn zune puh-TEET ahn-truh-PREEZ",
        pattern: pat("Je travaille comme ___.", "I work as a ___.", [
          ["Je travaille comme serveur.", "waiter"],
          ["Je travaille comme ingénieur.", "engineer"],
          ["Je travaille comme vendeuse.", "shop assistant (woman)"],
          ["Je travaille comme infirmier.", "nurse (man)"],
        ]),
      }),
      ph("je-moccupe-des-clients", "Je m'occupe des clients.", "I look after the customers.", "je m'occupe|I occupy myself; des clients|with the customers", {
        say: "zhuh mo-KUP day klee-AHN",
        note: "'S'occuper de' — to deal with, look after. The 'de' fuses as usual: des clients, du site, de la comptabilité.",
      }),
      ph("je-reponds-aux-mails", "Je réponds aux mails et au téléphone.", "I answer emails and the phone.", "je réponds|I answer; aux mails|to the emails; et|and; au téléphone|to the phone", {
        note: "You answer TO something in French: répondre à. Hence 'aux mails', 'au téléphone'.",
      }),
      ph("beaucoup-de-reunions", "J'ai beaucoup de réunions.", "I have a lot of meetings.", "j'ai|I have; beaucoup de|a lot of; réunions|meetings", {
        say: "zhay bo-KOO duh ray-u-nee-ON",
      }),
      ph("collegue-qui-parle", "J'ai un collègue qui parle cinq langues.", "I have a colleague who speaks five languages.", "j'ai|I have; un collègue|a colleague; qui parle|who speaks; cinq langues|five languages", {
        note: "'Qui' links two sentences when it is the subject of what follows: un collègue QUI parle (he speaks).",
      }),
      ph("travail-que-jaime", "C'est un travail que j'aime beaucoup.", "It's a job that I like a lot.", "c'est|it is; un travail|a job; que j'aime|that I like; beaucoup|a lot", {
        note: "'Que' is used when what follows already has its own subject: un travail QUE j'aime (I like it). English can drop 'that'; French never drops 'que'.",
      }),
      ph("a-temps-partiel", "Je travaille à temps partiel.", "I work part-time.", "je travaille|I work; à temps partiel|at partial time", {
        say: "zhuh tra-VIE a tahn par-see-EL",
        pattern: pat("Je travaille ___.", "I work ___.", [
          ["Je travaille à temps partiel.", "part-time"],
          ["Je travaille à plein temps.", "full-time"],
          ["Je travaille de nuit.", "nights"],
        ]),
      }),
      ph("ca-me-plait", "Ça me plaît beaucoup.", "I like it a lot.", "ça|that; me plaît|pleases me; beaucoup|a lot", {
        say: "sa muh PLAY bo-KOO",
        note: "The thing does the pleasing: 'that pleases me'. Same verb as in 's'il vous plaît'.",
      }),
    ],
    dialogue: [
      them("Qu'est-ce que tu fais comme travail ?", "What kind of work do you do?"),
      you("Je travaille comme comptable dans une petite entreprise.", "I work as an accountant in a small company.", "Say you work as an accountant in a small company."),
      them("Et ça te plaît ?", "And do you like it?"),
      you("Oui, ça me plaît beaucoup. Mes collègues sont sympas.", "Yes, I like it a lot. My colleagues are nice.", "Say you like it a lot and your colleagues are nice."),
      them("Tu travailles à plein temps ?", "Do you work full-time?"),
      you("Non, je travaille à temps partiel.", "No, I work part-time.", "Say no, part-time."),
    ],
    roleplay:
      "You are at a dinner in France, sitting next to the learner. Ask about their work: what they do, where, what their tasks are, whether they like it, what their colleagues are like and whether they work full-time. Describe your own job too.",
  },
  {
    id: "au-bureau",
    unit: "travail",
    title: "Au bureau",
    titleEn: "Small talk, favours and plans at work",
    canDo: "Chat with colleagues, ask for help, and talk about your skills and plans.",
    level: "A2",
    phrases: [
      ph("bon-week-end", "Tu as passé un bon week-end ?", "Did you have a good weekend?", "tu as passé|you have spent; un bon week-end|a good weekend", {
        register: "informal",
        say: "tu a pa-SAY un bon wee-KEND",
      }),
      ph("tu-peux-maider", "Tu peux m'aider une minute ?", "Can you help me for a minute?", "tu peux|you can; m'aider|help me; une minute|a minute", {
        register: "informal",
        note: "Me, te, le, la, les go in front of the verb they belong to — here the infinitive 'aider'.",
      }),
      ph("je-tenvoie", "Je t'envoie le document tout de suite.", "I'll send you the document right away.", "je t'envoie|I send you; le document|the document; tout de suite|right away", {
        say: "zhuh tahn-VWA luh do-ku-MAHN tood SWEET",
      }),
      ph("tu-las-recu", "Tu l'as reçu ?", "Did you get it?", "tu|you; l'as reçu|have received it", {
        register: "informal",
        say: "tu la ruh-SU",
        note: "'Le' and 'la' (it / him / her) both shrink to l' before a vowel, and sit before the auxiliary in the past.",
      }),
      ph("je-lui-ai-parle", "Je lui ai parlé ce matin.", "I spoke to him this morning.", "je|I; lui|to him; ai parlé|have spoken; ce matin|this morning", {
        say: "zhuh lwee ay par-LAY suh ma-TAN",
        note: "With verbs that take 'à' (parler à, téléphoner à, écrire à), the person becomes 'lui' (to him OR to her) or 'leur' (to them).",
        pattern: pat("Je ___ ai …", "I … to him / her / them.", [
          ["Je lui ai téléphoné.", "I phoned him / her."],
          ["Je leur ai écrit.", "I wrote to them."],
          ["Je leur ai envoyé un mail.", "I sent them an email."],
        ]),
      }),
      ph("je-sais-utiliser", "Je sais utiliser ce logiciel.", "I know how to use this software.", "je sais|I know how; utiliser|to use; ce logiciel|this software", {
        note: "A learned skill is 'savoir': je sais nager, je sais conduire. 'Pouvoir' is only for being able or allowed right now.",
      }),
      ph("changer-de-travail", "L'année prochaine, je voudrais changer de travail.", "Next year I'd like to change jobs.", "l'année prochaine|the next year; je voudrais|I would like; changer de travail|to change job", {
        say: "la-NAY pro-SHEN, zhuh voo-DRAY shahn-ZHAY duh tra-VIE",
      }),
      ph("on-fait-une-pause", "On fait une pause ?", "Shall we take a break?", "on fait|we make; une pause|a break", {
        say: "on fay une POHZ",
      }),
    ],
    dialogue: [
      them("Salut ! Tu as passé un bon week-end ?", "Hi! Did you have a good weekend?"),
      you("Oui, très bon, merci. Et toi ?", "Yes, very good, thanks. And you?", "Say yes, very good, and ask back."),
      them("Pas mal. Je t'envoie le document pour la réunion… Voilà. Tu l'as reçu ?", "Not bad. I'm sending you the document for the meeting… There. Did you get it?"),
      you("Oui, je l'ai reçu, merci.", "Yes, I got it, thanks.", "Confirm that you received it."),
      them("Tu peux m'aider une minute ? Je ne sais pas utiliser ce logiciel.", "Can you help me for a minute? I don't know how to use this software."),
      you("Bien sûr. On fait une pause après ?", "Of course. Shall we take a break afterwards?", "Agree, and suggest a break afterwards."),
    ],
    roleplay:
      "You are the learner's French office colleague on a Monday morning. Make small talk about the weekend, ask whether they received a document you sent, ask them to help you with something, and chat about what they would like to do professionally next year.",
  },
];
