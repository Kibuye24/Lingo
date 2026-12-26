import type { Lesson } from "@/lib/types";
import { p, pat, them, you } from "./a2-helpers";

/**
 * A2, part 3 — Home and neighbours · Free time · Plans and wishes · Feelings.
 *
 * Structure carried here: separable verbs in every position, diminutives,
 * adjective endings, the future with gaan and zullen, and 'als' / 'zodra'
 * clauses for conditions and promises.
 */
export const lessonsA2Part3: Lesson[] = [
  // ── Thuis en buren (home-life) ────────────────────────────────────────────
  {
    id: "kapot",
    unit: "thuis-buren",
    title: "Het is kapot",
    titleEn: "It's broken",
    canDo: "Report that something in your home is broken and get it fixed.",
    level: "A2",
    phrases: [
      p(
        "kap-verwarming-doet-het-niet",
        "De verwarming doet het niet.",
        "The heating isn't working.",
        [["de verwarming", "the heating"], ["doet het niet", "does it not"]],
        "duh ver-VAR-ming doot ut NEET",
        {
          note: "'Het doen' is the everyday way to say a machine works: de wasmachine doet het weer. The 'het' is fixed and means nothing.",
          pattern: pat("___ doet het niet.", "___ isn't working.", [
            ["De verwarming doet het niet.", "the heating"],
            ["De wasmachine doet het niet.", "the washing machine"],
            ["Het licht doet het niet.", "the light"],
            ["De bel doet het niet.", "the doorbell"],
          ]),
        }
      ),
      p(
        "kap-kraan-lekt",
        "De kraan lekt.",
        "The tap is leaking.",
        [["de kraan", "the tap"], ["lekt", "leaks"]],
        "duh KRAAN lekt"
      ),
      p(
        "kap-geen-warm-water",
        "Er is geen warm water.",
        "There's no hot water.",
        [["er is", "there is"], ["geen warm water", "no warm water"]],
        "er is ghayn varm VAA-ter"
      ),
      p(
        "kap-lamp-gang",
        "De lamp in de gang is kapot.",
        "The light in the hallway is broken.",
        [["de lamp", "the lamp"], ["in de gang", "in the hallway"], ["is kapot", "is broken"]],
        "duh LAMP in duh GHANG is kaa-POT"
      ),
      p(
        "kap-iemand-sturen",
        "Kunt u iemand sturen om het te repareren?",
        "Can you send someone to repair it?",
        [["kunt u", "can you"], ["iemand sturen", "someone send"], ["om het te repareren", "in order it to repair"]],
        "kunt uu EE-mant STUU-run om ut tuh ray-paa-RAY-run"
      ),
      p(
        "kap-dringend",
        "Het is dringend.",
        "It's urgent.",
        [["het is", "it is"], ["dringend", "urgent"]],
        "ut is DRING-unt"
      ),
      p(
        "kap-twee-keer-gemeld",
        "Ik heb het al twee keer gemeld.",
        "I've already reported it twice.",
        [["ik heb het", "I have it"], ["al twee keer", "already two times"], ["gemeld", "reported"]],
        "ik hep ut al tvay kayr ghuh-MELT"
      ),
      p(
        "kap-wanneer-monteur",
        "Wanneer komt de monteur?",
        "When is the engineer coming?",
        [["wanneer", "when"], ["komt", "comes"], ["de monteur", "the engineer"]],
        "van-NAYR komt duh mon-TUHR"
      ),
    ],
    dialogue: [
      them("Goedemorgen, met de huisbaas.", "Good morning, the landlord speaking."),
      you("Goedemorgen. De verwarming doet het niet.", "Good morning. The heating isn't working.", "Greet him; the heating isn't working."),
      them("Sinds wanneer is dat?", "Since when is that?"),
      you(
        "Sinds gisteren. En er is ook geen warm water.",
        "Since yesterday. And there's no hot water either.",
        "Since yesterday — and no hot water either."
      ),
      them("Ik stuur morgen een monteur.", "I'll send an engineer tomorrow."),
      you("Kan hij vandaag komen? Het is dringend.", "Can he come today? It's urgent.", "Ask if he can come today — it's urgent."),
    ],
    roleplay:
      "You are the learner's Dutch landlord (huisbaas) answering the phone. Something in their flat is broken. Ask what is wrong and since when, be a little slow to act, and agree on when an engineer (monteur) will come. Let the learner insist politely.",
  },
  {
    id: "huishouden",
    unit: "thuis-buren",
    title: "Het huishouden",
    titleEn: "Housework",
    canDo: "Talk about chores, who does what, and your housing.",
    level: "A2",
    phrases: [
      p(
        "hh-wie-doet-afwas",
        "Wie doet vandaag de afwas?",
        "Who's doing the washing-up today?",
        [["wie", "who"], ["doet", "does"], ["vandaag", "today"], ["de afwas", "the washing-up"]],
        "vee doot van-DAAKH duh AF-vas"
      ),
      p(
        "hh-ruim-keuken-op",
        "Ik ruim de keuken op.",
        "I'm tidying the kitchen.",
        [["ik ruim … op", "I tidy up"], ["de keuken", "the kitchen"]],
        "ik rowm duh KUH-kun OP",
        {
          note: "A separable verb splits in a main clause: the verb part stays second, the prefix goes to the very end. Opruimen → ik ruim … op.",
          pattern: pat("Ik ruim ___ op.", "I'm tidying ___.", [
            ["Ik ruim de keuken op.", "the kitchen"],
            ["Ik ruim mijn kamer op.", "my room"],
            ["Ik ruim de tafel op.", "the table"],
            ["Ik ruim het huis op.", "the house"],
          ]),
        }
      ),
      p(
        "hh-vuilnis-buiten",
        "Kun jij het vuilnis buitenzetten?",
        "Can you put the rubbish out?",
        [["kun jij", "can you"], ["het vuilnis", "the rubbish"], ["buitenzetten", "put outside"]],
        "kun yay ut VOWL-nis BOW-tun-zet-tun",
        { note: "Buitenzetten is separable: ik zet het vuilnis buiten. After 'kun jij' it stays whole at the end." }
      ),
      p(
        "hh-al-schoongemaakt",
        "Ik heb gisteren al schoongemaakt.",
        "I already cleaned yesterday.",
        [["ik heb", "I have"], ["gisteren al", "yesterday already"], ["schoongemaakt", "cleaned"]],
        "ik hep GHIS-tuh-run al SKHOAN-ghuh-maakt",
        { note: "Schoonmaken is separable, so 'ge' goes in the middle: schoon-ge-maakt." }
      ),
      p(
        "hh-was-doen",
        "Ik moet nog de was doen.",
        "I still have to do the laundry.",
        [["ik moet nog", "I must still"], ["de was", "the laundry"], ["doen", "do"]],
        "ik moot nokh duh VAS doon"
      ),
      p(
        "hh-grotere-woning",
        "Ik zoek een grotere woning.",
        "I'm looking for a bigger home.",
        [["ik zoek", "I seek"], ["een grotere woning", "a bigger home"]],
        "ik zook un GHROA-tuh-ruh VOA-ning",
        { note: "A comparative before a noun takes the adjective -e as well: groter → een grotere woning." }
      ),
      p(
        "hh-huur-per-maand",
        "De huur is negenhonderd euro per maand.",
        "The rent is nine hundred euros a month.",
        [["de huur", "the rent"], ["is", "is"], ["negenhonderd euro", "nine hundred euros"], ["per maand", "per month"]],
        "duh HUUR is NAY-ghun-hon-dert UH-roa per MAANT",
        { note: "After a number 'euro' stays singular: negenhonderd euro." }
      ),
      p(
        "hh-stofzuig",
        "Ik stofzuig elke zaterdag.",
        "I vacuum every Saturday.",
        [["ik stofzuig", "I vacuum"], ["elke zaterdag", "every Saturday"]],
        "ik STOF-zowkh EL-kuh ZAA-ter-dakh",
        { note: "It looks separable but is not: ik stofzuig, ik heb gestofzuigd. Stress on the first part is no guarantee." }
      ),
    ],
    dialogue: [
      them("Wie doet vandaag de afwas?", "Who's doing the washing-up today?"),
      you("Ik heb gisteren al afgewassen.", "I already washed up yesterday.", "You already did the washing-up yesterday."),
      them("Oké, dan doe ik het. Kun jij het vuilnis buitenzetten?", "OK, then I'll do it. Can you put the rubbish out?"),
      you("Ja, en daarna ruim ik de keuken op.", "Yes, and after that I'll tidy the kitchen.", "Yes — and afterwards you'll tidy the kitchen."),
      them("Fijn! Moeten we ook nog stofzuigen?", "Great! Do we still need to vacuum too?"),
      you("Dat doe ik zaterdag wel.", "I'll do that on Saturday.", "You'll do that on Saturday."),
    ],
    roleplay:
      "You are the learner's Dutch housemate dividing up the chores for the week: washing-up, rubbish, cleaning, laundry, vacuuming. Ask who does what and when, and say what you have already done. Use separable verbs (opruimen, schoonmaken, afwassen) in the present and the perfect.",
  },
  {
    id: "buren",
    unit: "thuis-buren",
    title: "Een praatje met de buren",
    titleEn: "A chat with the neighbours",
    canDo: "Introduce yourself to a neighbour and keep the small talk going.",
    level: "A2",
    phrases: [
      p(
        "bur-nieuwe-buren",
        "Wij zijn de nieuwe buren.",
        "We're the new neighbours.",
        [["wij zijn", "we are"], ["de nieuwe buren", "the new neighbours"]],
        "vay zayn duh NEE-wuh BUU-run"
      ),
      p(
        "bur-woon-hiernaast",
        "Ik woon hiernaast, op nummer twaalf.",
        "I live next door, at number twelve.",
        [["ik woon", "I live"], ["hiernaast", "next door"], ["op nummer twaalf", "at number twelve"]],
        "ik voan heer-NAAST, op NUM-mer TVAALF"
      ),
      p(
        "bur-al-lang",
        "Woont u hier al lang?",
        "Have you lived here long?",
        [["woont u", "live you"], ["hier", "here"], ["al lang", "already long"]],
        "voant uu heer al LANG"
      ),
      p(
        "bur-mooi-tuintje",
        "Wat een mooi tuintje!",
        "What a lovely little garden!",
        [["wat een", "what a"], ["mooi tuintje", "beautiful little garden"]],
        "vat un moy TOWN-chuh",
        {
          note: "Diminutives (-je, -tje, -pje, -etje) are everywhere in Dutch and often just mean 'nice', not 'small'. They are always het-words, so after 'een' the adjective gets no -e: een mooi tuintje.",
          pattern: pat("Wat een ___!", "What a ___!", [
            ["Wat een mooi tuintje!", "lovely little garden"],
            ["Wat een leuk huisje!", "nice little house"],
            ["Wat een lief hondje!", "sweet little dog"],
            ["Wat een gezellig straatje!", "cosy little street"],
          ]),
        }
      ),
      p(
        "bur-kopje-koffie",
        "Kom een keer een kopje koffie drinken.",
        "Come round for a cup of coffee some time.",
        [["kom", "come"], ["een keer", "some time"], ["een kopje koffie", "a cup of coffee"], ["drinken", "drink"]],
        "kom un kayr un KOP-yuh KOF-ee DRIN-kun",
        { note: "The standard neighbourly invitation. No 'of' between kopje and koffie." }
      ),
      p(
        "bur-geen-last-lawaai",
        "Ik hoop dat u geen last heeft van het lawaai.",
        "I hope the noise doesn't bother you.",
        [["ik hoop dat", "I hope that"], ["u geen last heeft", "you no trouble have"], ["van het lawaai", "from the noise"]],
        "ik hoap dat uu ghayn LAST hayft van ut laa-VAAY"
      ),
      p(
        "bur-pakje-aannemen",
        "Zou u een pakje voor me willen aannemen?",
        "Would you mind taking in a parcel for me?",
        [["zou u", "would you"], ["een pakje", "a parcel"], ["voor me", "for me"], ["willen aannemen", "want to accept"]],
        "zow uu un PAK-yuh voar muh VIL-lun AAN-nay-mun"
      ),
      p(
        "bur-rustige-buurt",
        "Het is een rustige buurt.",
        "It's a quiet neighbourhood.",
        [["het is", "it is"], ["een rustige buurt", "a quiet neighbourhood"]],
        "ut is un RUS-tuh-ghuh BUURT",
        { note: "'De buurt', so the adjective takes -e even after 'een': een rustige buurt. Only 'een' + het-word drops it: een rustig dorp." }
      ),
    ],
    dialogue: [
      them("Hallo! Zijn jullie de nieuwe buren?", "Hello! Are you the new neighbours?"),
      you("Ja, wij wonen hiernaast, op nummer twaalf.", "Yes, we live next door, at number twelve.", "Yes — you live next door at number twelve."),
      them("Welkom in de straat! Het is een rustige buurt.", "Welcome to the street! It's a quiet neighbourhood."),
      you("Dat is fijn. Woont u hier al lang?", "That's nice. Have you lived here long?", "That's nice. Ask if they've lived here long."),
      them("Al twintig jaar. Kom een keer een kopje koffie drinken.", "Twenty years already. Come round for a cup of coffee some time."),
      you("Graag! Wat een mooi tuintje heeft u.", "I'd love to! What a lovely little garden you have.", "Accept gladly and compliment their garden."),
    ],
    roleplay:
      "You are an older Dutch neighbour meeting the learner, who has just moved in next door. Welcome them, ask where they come from and what they do, tell them about the street, and invite them for coffee. Use plenty of diminutives (kopje, tuintje, straatje) and let them use 'u' with you.",
  },

  // ── Vrije tijd en cultuur (free-time) ─────────────────────────────────────
  {
    id: "hobbys",
    unit: "vrije-tijd",
    title: "Wat doe je in je vrije tijd?",
    titleEn: "What do you do in your free time?",
    canDo: "Talk about hobbies, sport, films and music.",
    level: "A2",
    phrases: [
      p(
        "hob-vrije-tijd",
        "Wat doe je in je vrije tijd?",
        "What do you do in your free time?",
        [["wat doe je", "what do you"], ["in je vrije tijd", "in your free time"]],
        "vat DOO yuh in yuh VRAY-uh TAYT"
      ),
      p(
        "hob-sport-twee-keer",
        "Ik sport twee keer per week.",
        "I work out twice a week.",
        [["ik sport", "I do sport"], ["twee keer", "two times"], ["per week", "per week"]],
        "ik sport tvay kayr per VAYK",
        { note: "'Sporten' is a verb in Dutch: ik sport, ik heb gesport." }
      ),
      p(
        "hob-tien-jaar-gitaar",
        "Ik speel al tien jaar gitaar.",
        "I've been playing the guitar for ten years.",
        [["ik speel", "I play"], ["al tien jaar", "already ten year"], ["gitaar", "guitar"]],
        "ik spayl al teen yaar ghee-TAAR",
        { note: "No article with instruments or sports: ik speel gitaar, piano, voetbal, tennis." }
      ),
      p(
        "hob-hou-van",
        "Ik hou van wandelen.",
        "I love walking.",
        [["ik hou van", "I hold of"], ["wandelen", "walking"]],
        "ik how van VAN-duh-lun",
        {
          note: "'Houden van' takes a noun or a bare infinitive used as a noun.",
          pattern: pat("Ik hou van ___.", "I love ___.", [
            ["Ik hou van wandelen.", "walking"],
            ["Ik hou van zwemmen.", "swimming"],
            ["Ik hou van koken.", "cooking"],
            ["Ik hou van lezen.", "reading"],
            ["Ik hou van muziek.", "music"],
          ]),
        }
      ),
      p(
        "hob-zit-op-voetbal",
        "Ik zit op voetbal.",
        "I play football at a club.",
        [["ik zit op", "I sit on"], ["voetbal", "football"]],
        "ik zit op VOOT-bal",
        { note: "'Zitten op' + activity means you belong to a club or take lessons: ik zit op tennis, zij zit op pianoles." }
      ),
      p(
        "hob-kijk-serie",
        "Ik kijk 's avonds graag een serie.",
        "In the evening I like to watch a series.",
        [["ik kijk", "I watch"], ["'s avonds", "in the evening"], ["graag", "gladly"], ["een serie", "a series"]],
        "ik kayk SAA-vonts ghraakh un SAY-ree"
      ),
      p(
        "hob-wat-voor-muziek",
        "Naar wat voor muziek luister je?",
        "What kind of music do you listen to?",
        [["naar", "to"], ["wat voor muziek", "what kind of music"], ["luister je", "listen you"]],
        "naar vat voar muu-ZEEK LOWS-ter yuh",
        { note: "'Luisteren naar' — and the preposition goes to the front with the question word. Dutch does not leave it dangling at the end." }
      ),
      p(
        "hob-interesseer-me",
        "Ik interesseer me voor geschiedenis.",
        "I'm interested in history.",
        [["ik interesseer me", "I interest myself"], ["voor geschiedenis", "for history"]],
        "ik in-tuh-res-SAYR muh voar ghuh-SKHEE-duh-nis"
      ),
    ],
    dialogue: [
      them("Wat doe je in je vrije tijd?", "What do you do in your free time?"),
      you(
        "Ik sport twee keer per week en ik speel gitaar.",
        "I work out twice a week and I play the guitar.",
        "Sport twice a week, and you play guitar."
      ),
      them("Leuk! Naar wat voor muziek luister je?", "Nice! What kind of music do you listen to?"),
      you("Vooral naar jazz. En jij, heb je hobby's?", "Mostly jazz. And you, do you have hobbies?", "Mostly jazz. Ask about their hobbies."),
      them("Ik hou van wandelen en ik zit op tennis.", "I love walking and I play tennis at a club."),
      you("Tennis vind ik ook leuk!", "I like tennis too!", "You like tennis too."),
    ],
    roleplay:
      "You are a Dutch classmate chatting with the learner during a break. Ask what they do in their free time, how often, what music and films they like and whether they do any sport. Share your own hobbies and find something you have in common.",
  },
  {
    id: "uitje",
    unit: "vrije-tijd",
    title: "Zullen we iets leuks doen?",
    titleEn: "Shall we do something fun?",
    canDo: "Suggest an outing and settle the details.",
    level: "A2",
    phrases: [
      p(
        "uit-iets-leuks",
        "Zullen we zaterdag iets leuks doen?",
        "Shall we do something fun on Saturday?",
        [["zullen we", "shall we"], ["zaterdag", "Saturday"], ["iets leuks", "something fun"], ["doen", "do"]],
        "ZUL-un vuh ZAA-ter-dakh eets LUHKS doon"
      ),
      p(
        "uit-zin-om-bioscoop",
        "Heb je zin om naar de bioscoop te gaan?",
        "Do you feel like going to the cinema?",
        [["heb je zin", "have you desire"], ["om", "to"], ["naar de bioscoop", "to the cinema"], ["te gaan", "to go"]],
        "hep yuh ZIN om naar duh bee-os-KOAP tuh ghaan",
        {
          pattern: pat("Heb je zin om ___?", "Do you feel like ___?", [
            ["Heb je zin om naar de bioscoop te gaan?", "going to the cinema"],
            ["Heb je zin om naar een concert te gaan?", "going to a concert"],
            ["Heb je zin om te gaan zwemmen?", "going swimming"],
            ["Heb je zin om uit eten te gaan?", "going out for dinner"],
          ]),
        }
      ),
      p(
        "uit-laten-we",
        "Laten we naar het concert gaan.",
        "Let's go to the concert.",
        [["laten we", "let us"], ["naar het concert", "to the concert"], ["gaan", "go"]],
        "LAA-tun vuh naar ut kon-SERT ghaan",
        { note: "'Laten we' + infinitive at the end is a firm suggestion. 'Zullen we …?' asks; 'laten we …' proposes." }
      ),
      p(
        "uit-er-draait-film",
        "Er draait een goede film.",
        "There's a good film on.",
        [["er draait", "there turns"], ["een goede film", "a good film"]],
        "er draayt un GHOO-duh FILM",
        { note: "Films 'turn' in Dutch cinemas — a leftover from the reel." }
      ),
      p(
        "uit-bestel-kaartjes",
        "Ik bestel de kaartjes wel.",
        "I'll order the tickets.",
        [["ik bestel", "I order"], ["de kaartjes", "the tickets"], ["wel", "(don't worry)"]],
        "ik buh-STEL duh KAART-yus vel",
        { note: "This 'wel' is an offer: leave it to me. And note 'DE kaartjes' — a diminutive is het in the singular, but every plural is de." }
      ),
      p(
        "uit-waar-afspreken",
        "Waar zullen we afspreken?",
        "Where shall we meet?",
        [["waar", "where"], ["zullen we", "shall we"], ["afspreken", "meet up"]],
        "vaar ZUL-un vuh AF-spray-kun"
      ),
      p(
        "uit-lijkt-me-leuk",
        "Dat lijkt me leuk!",
        "That sounds fun!",
        [["dat lijkt me", "that seems to me"], ["leuk", "fun"]],
        "dat laykt muh LUHK",
        { note: "For something you haven't done yet, use 'lijkt me'. Once you've done it: 'ik vond het leuk'." }
      ),
      p(
        "uit-er-zin-in",
        "Ik heb er echt zin in.",
        "I'm really looking forward to it.",
        [["ik heb", "I have"], ["er … in", "in it"], ["echt zin", "really desire"]],
        "ik hep er ekht ZIN in"
      ),
    ],
    dialogue: [
      them("Zullen we zaterdag iets leuks doen?", "Shall we do something fun on Saturday?"),
      you(
        "Ja, leuk! Heb je zin om naar de bioscoop te gaan?",
        "Yes, nice! Do you feel like going to the cinema?",
        "Agree, and suggest the cinema."
      ),
      them("Goed idee. Er draait een goede film.", "Good idea. There's a good film on."),
      you(
        "Ik bestel de kaartjes wel. Waar zullen we afspreken?",
        "I'll order the tickets. Where shall we meet?",
        "Offer to order the tickets and ask where to meet."
      ),
      them("Voor de bioscoop, om kwart voor acht?", "In front of the cinema, at quarter to eight?"),
      you("Prima. Ik heb er echt zin in!", "Fine. I'm really looking forward to it!", "Fine — you're really looking forward to it."),
    ],
    roleplay:
      "You are a Dutch friend planning the weekend with the learner. Suggest something (cinema, concert, museum, dinner out), react to their ideas with 'dat lijkt me leuk' or 'liever niet', and agree on day, time, meeting place and who buys the tickets.",
  },
  {
    id: "hoe-was-het",
    unit: "vrije-tijd",
    title: "Hoe was het concert?",
    titleEn: "How was the concert?",
    canDo: "Describe an event you went to and say what you thought of it.",
    level: "A2",
    phrases: [
      p(
        "hwh-naar-concert-geweest",
        "Ik ben gisteren naar een concert geweest.",
        "I went to a concert yesterday.",
        [["ik ben", "I am"], ["gisteren", "yesterday"], ["naar een concert", "to a concert"], ["geweest", "been"]],
        "ik ben GHIS-tuh-run naar un kon-SERT ghuh-VAYST",
        { note: "'Naar … geweest' — literally 'been to' — is the usual way to say you went somewhere and came back." }
      ),
      p(
        "hwh-hoe-vond-je",
        "Hoe vond je het?",
        "What did you think of it?",
        [["hoe", "how"], ["vond je", "found you"], ["het", "it"]],
        "hoo VONT yuh ut",
        { note: "'Vond' is the past of 'vinden'. Opinions about a finished event are nearly always in the simple past: ik vond het mooi." }
      ),
      p(
        "hwh-geweldig",
        "Het was geweldig!",
        "It was great!",
        [["het was", "it was"], ["geweldig", "great"]],
        "ut vas ghuh-VEL-dikh",
        {
          pattern: pat("Het was ___!", "It was ___!", [
            ["Het was geweldig!", "great"],
            ["Het was prachtig!", "gorgeous"],
            ["Het was spannend!", "exciting"],
            ["Het was saai!", "boring"],
            ["Het was gezellig!", "fun / cosy"],
          ]),
        }
      ),
      p(
        "hwh-viel-tegen",
        "Het viel een beetje tegen.",
        "It was a bit disappointing.",
        [["het viel … tegen", "it disappointed"], ["een beetje", "a little"]],
        "ut veel un BAY-chuh TAY-ghun",
        { note: "'Tegenvallen' — to fall short of what you hoped. The opposite is 'meevallen': het viel mee = it was better than expected." }
      ),
      p(
        "hwh-veel-mensen",
        "Er waren heel veel mensen.",
        "There were a great many people.",
        [["er waren", "there were"], ["heel veel mensen", "very many people"]],
        "er VAA-run hayl vayl MEN-sun"
      ),
      p(
        "hwh-duurde-te-lang",
        "De film duurde te lang.",
        "The film went on too long.",
        [["de film", "the film"], ["duurde", "lasted"], ["te lang", "too long"]],
        "duh FILM DUUR-duh tuh LANG"
      ),
      p(
        "hwh-wedstrijd-spannend",
        "De wedstrijd was spannend tot het einde.",
        "The match was exciting until the end.",
        [["de wedstrijd", "the match"], ["was spannend", "was exciting"], ["tot het einde", "until the end"]],
        "duh VET-strayt vas SPAN-nunt tot ut AYN-duh"
      ),
      p(
        "hwh-hele-avond-gedanst",
        "We hebben de hele avond gedanst.",
        "We danced all evening.",
        [["we hebben", "we have"], ["de hele avond", "the whole evening"], ["gedanst", "danced"]],
        "vuh HEB-bun duh HAY-luh AA-vont ghuh-DANST"
      ),
    ],
    dialogue: [
      them("Hoe was het concert gisteren?", "How was the concert yesterday?"),
      you(
        "Het was geweldig! Er waren heel veel mensen.",
        "It was great! There were a great many people.",
        "It was great — and very crowded."
      ),
      them("En hoe vond je de muziek?", "And what did you think of the music?"),
      you(
        "Heel goed. We hebben de hele avond gedanst.",
        "Very good. We danced all evening.",
        "Very good — you danced all evening."
      ),
      them("Wat leuk! De film van vorige week viel een beetje tegen, toch?", "How nice! Last week's film was a bit disappointing, wasn't it?"),
      you("Ja, die duurde te lang.", "Yes, it went on too long.", "Yes — it went on too long."),
    ],
    roleplay:
      "You are a Dutch friend asking the learner about something they went to recently — a concert, a film, a match, a party. Ask how it was, how many people there were, what they thought of it and whether they would go again. Have them use 'het was', 'ik vond' and 'er waren'.",
  },

  // ── Plannen en wensen (future-plans) ──────────────────────────────────────
  {
    id: "plannen",
    unit: "toekomst",
    title: "Wat ga je doen?",
    titleEn: "What are you going to do?",
    canDo: "Talk about plans and intentions.",
    level: "A2",
    phrases: [
      p(
        "pln-wat-ga-je-doen",
        "Wat ga je deze zomer doen?",
        "What are you going to do this summer?",
        [["wat ga je", "what go you"], ["deze zomer", "this summer"], ["doen", "do"]],
        "vat GHAA yuh DAY-zuh ZOA-mer doon",
        { note: "'Gaan' + infinitive at the end is the normal future for plans — exactly like English 'going to'." }
      ),
      p(
        "pln-ga-verhuizen",
        "Ik ga volgende maand verhuizen.",
        "I'm moving house next month.",
        [["ik ga", "I go"], ["volgende maand", "next month"], ["verhuizen", "move house"]],
        "ik ghaa VOL-ghun-duh MAANT ver-HOW-zun",
        {
          pattern: pat("Ik ga ___.", "I'm going to ___.", [
            ["Ik ga volgende maand verhuizen.", "move next month"],
            ["Ik ga morgen sporten.", "work out tomorrow"],
            ["Ik ga een cursus volgen.", "take a course"],
            ["Ik ga vanavond vroeg slapen.", "go to sleep early tonight"],
          ]),
        }
      ),
      p(
        "pln-op-vakantie",
        "We gaan op vakantie naar Spanje.",
        "We're going on holiday to Spain.",
        [["we gaan", "we go"], ["op vakantie", "on holiday"], ["naar Spanje", "to Spain"]],
        "vuh ghaan op vaa-KAN-see naar SPAN-yuh"
      ),
      p(
        "pln-van-plan",
        "Ik ben van plan om een nieuwe baan te zoeken.",
        "I'm planning to look for a new job.",
        [["ik ben van plan", "I am of plan"], ["om", "to"], ["een nieuwe baan", "a new job"], ["te zoeken", "to seek"]],
        "ik ben van PLAN om un NEE-wuh BAAN tuh ZOO-kun"
      ),
      p(
        "pln-volgend-jaar-reizen",
        "Volgend jaar wil ik meer reizen.",
        "Next year I want to travel more.",
        [["volgend jaar", "next year"], ["wil ik", "want I"], ["meer reizen", "more travel"]],
        "VOL-ghunt yaar vil ik mayr RAY-zun"
      ),
      p(
        "pln-weet-nog-niet",
        "Ik weet het nog niet.",
        "I don't know yet.",
        [["ik weet het", "I know it"], ["nog niet", "not yet"]],
        "ik VAYT ut nokh neet",
        { note: "'Weten' needs an object in Dutch — 'ik weet het', not just 'ik weet'." }
      ),
      p(
        "pln-misschien-thuis",
        "Misschien blijf ik gewoon thuis.",
        "Maybe I'll just stay at home.",
        [["misschien", "maybe"], ["blijf ik", "stay I"], ["gewoon thuis", "simply at home"]],
        "mis-SKHEEN blayf ik ghuh-VOAN TOWSS",
        { note: "With a time word or 'misschien', the plain present is future enough. Dutch uses the present for the future far more than English." }
      ),
      p(
        "pln-plannen-weekend",
        "Wat zijn je plannen voor het weekend?",
        "What are your plans for the weekend?",
        [["wat zijn", "what are"], ["je plannen", "your plans"], ["voor het weekend", "for the weekend"]],
        "vat zayn yuh PLAN-nun voar ut VEE-kent"
      ),
    ],
    dialogue: [
      them("Wat ga je deze zomer doen?", "What are you going to do this summer?"),
      you(
        "We gaan op vakantie naar Spanje. En jij?",
        "We're going on holiday to Spain. And you?",
        "You're going on holiday to Spain. Ask them back."
      ),
      them("Ik weet het nog niet. Misschien blijf ik gewoon thuis.", "I don't know yet. Maybe I'll just stay at home."),
      you("Heb je geen plannen?", "Don't you have any plans?", "Ask whether they have no plans at all."),
      them("Jawel, ik ga in augustus verhuizen.", "Yes I do, I'm moving in August."),
      you("O, spannend! Waar ga je wonen?", "Oh, exciting! Where are you going to live?", "React, and ask where they'll live."),
    ],
    roleplay:
      "You are a Dutch friend talking with the learner about the coming months. Ask about their plans for the weekend, the summer and next year — holiday, work, moving, courses. Tell them yours. Use 'gaan' + infinitive and 'van plan zijn om … te'.",
  },
  {
    id: "wensen",
    unit: "toekomst",
    title: "Ik zou graag…",
    titleEn: "I would like…",
    canDo: "Say what you would like and what you hope for.",
    level: "A2",
    phrases: [
      p(
        "wns-beter-nederlands",
        "Ik zou graag beter Nederlands willen spreken.",
        "I would like to speak better Dutch.",
        [["ik zou graag", "I would gladly"], ["beter Nederlands", "better Dutch"], ["willen spreken", "want to speak"]],
        "ik zow ghraakh BAY-ter NAY-der-lants VIL-lun SPRAY-kun"
      ),
      p(
        "wns-huis-met-tuin",
        "Ik zou graag een huis met een tuin willen.",
        "I would like a house with a garden.",
        [["ik zou graag", "I would gladly"], ["een huis met een tuin", "a house with a garden"], ["willen", "want"]],
        "ik zow ghraakh un HOWSS met un TOWN VIL-lun",
        {
          note: "'Ik wil' is a demand, 'ik wil graag' a request, 'ik zou graag … willen' a wish.",
          pattern: pat("Ik zou graag ___ willen.", "I would like ___.", [
            ["Ik zou graag een huis met een tuin willen.", "a house with a garden"],
            ["Ik zou graag een hond willen.", "a dog"],
            ["Ik zou graag meer vrije tijd willen.", "more free time"],
            ["Ik zou graag een andere baan willen.", "a different job"],
          ]),
        }
      ),
      p(
        "wns-hoop-dat-baan",
        "Ik hoop dat ik de baan krijg.",
        "I hope I get the job.",
        [["ik hoop dat", "I hope that"], ["ik de baan krijg", "I the job get"]],
        "ik hoap dat ik duh BAAN kraykh"
      ),
      p(
        "wns-wat-zou-jij-doen",
        "Wat zou jij doen?",
        "What would you do?",
        [["wat", "what"], ["zou jij", "would you"], ["doen", "do"]],
        "vat zow YAY doon"
      ),
      p(
        "wns-zin-in-vakantie",
        "Ik heb zin in vakantie.",
        "I could do with a holiday.",
        [["ik heb zin in", "I have desire in"], ["vakantie", "holiday"]],
        "ik hep ZIN in vaa-KAN-see",
        { note: "'Zin hebben in' + noun; 'zin hebben om … te' + verb." }
      ),
      p(
        "wns-zou-leuk-zijn",
        "Dat zou leuk zijn!",
        "That would be nice!",
        [["dat zou", "that would"], ["leuk zijn", "nice be"]],
        "dat zow LUHK zayn"
      ),
      p(
        "wns-droom-huisje",
        "Ik droom van een huisje aan zee.",
        "I dream of a little house by the sea.",
        [["ik droom van", "I dream of"], ["een huisje", "a little house"], ["aan zee", "by the sea"]],
        "ik droam van un HOWS-yuh aan ZAY",
        { note: "'Aan zee' — by the sea — has no article. 'Huisje' here is affectionate as much as small." }
      ),
      p(
        "wns-het-liefst",
        "Het liefst wil ik in een kleine stad wonen.",
        "Most of all I'd like to live in a small town.",
        [["het liefst", "most gladly"], ["wil ik", "want I"], ["in een kleine stad", "in a small town"], ["wonen", "live"]],
        "ut LEEFST vil ik in un KLAY-nuh STAT VOA-nun"
      ),
    ],
    dialogue: [
      them("Waar zou jij graag willen wonen?", "Where would you like to live?"),
      you(
        "Ik zou graag een huis met een tuin willen.",
        "I would like a house with a garden.",
        "You'd like a house with a garden."
      ),
      them("In de stad of buiten de stad?", "In the city or outside it?"),
      you(
        "Het liefst wil ik in een kleine stad wonen.",
        "Most of all I'd like to live in a small town.",
        "Ideally in a small town."
      ),
      them("Dat zou leuk zijn! En je werk?", "That would be nice! And your work?"),
      you("Ik hoop dat ik hier een baan krijg.", "I hope I get a job here.", "You hope to get a job here."),
    ],
    roleplay:
      "You are a Dutch friend daydreaming with the learner over coffee. Ask where they would like to live, what job they would like, what they hope for this year, and what they would do with a free month. Use 'zou' and encourage 'ik zou graag … willen', 'ik hoop dat …' and 'het liefst'.",
  },
  {
    id: "beloftes",
    unit: "toekomst",
    title: "Dat beloof ik",
    titleEn: "I promise",
    canDo: "Make promises and simple predictions, and say what happens if…",
    level: "A2",
    phrases: [
      p(
        "blf-zal-morgen-doen",
        "Ik zal het morgen doen.",
        "I'll do it tomorrow.",
        [["ik zal", "I shall"], ["het", "it"], ["morgen", "tomorrow"], ["doen", "do"]],
        "ik zal ut MOR-ghun doon",
        { note: "'Zullen' is for promises and offers rather than plain plans. 'Ik zal het doen' commits you; 'ik ga het doen' just announces it." }
      ),
      p(
        "blf-beloof-op-tijd",
        "Ik beloof dat ik op tijd kom.",
        "I promise I'll be on time.",
        [["ik beloof", "I promise"], ["dat", "that"], ["ik op tijd kom", "I on time come"]],
        "ik buh-LOAF dat ik op TAYT kom"
      ),
      p(
        "blf-zodra-thuis",
        "Ik zal je bellen zodra ik thuis ben.",
        "I'll call you as soon as I'm home.",
        [["ik zal je bellen", "I shall you call"], ["zodra", "as soon as"], ["ik thuis ben", "I home am"]],
        "ik zal yuh BEL-lun zoa-DRAA ik towss BEN",
        { note: "'Zodra' joins the verb-final family: omdat, dat, als, toen, wanneer, of, zodra." }
      ),
      p(
        "blf-gaat-regenen",
        "Het gaat morgen regenen.",
        "It's going to rain tomorrow.",
        [["het gaat", "it goes"], ["morgen", "tomorrow"], ["regenen", "rain"]],
        "ut ghaat MOR-ghun RAY-ghuh-nun"
      ),
      p(
        "blf-komt-wel-goed",
        "Ik denk dat het wel goed komt.",
        "I think it'll be all right.",
        [["ik denk dat", "I think that"], ["het wel goed komt", "it surely good comes"]],
        "ik denk dat ut vel GHOOT komt",
        { note: "'Het komt goed' — it will turn out fine. One of the most reassuring things you can say in Dutch." }
      ),
      p(
        "blf-als-mooi-weer",
        "Als het mooi weer is, gaan we fietsen.",
        "If the weather's nice, we'll go cycling.",
        [["als", "if"], ["het mooi weer is", "it nice weather is"], ["gaan we", "go we"], ["fietsen", "cycling"]],
        "als ut moy VAYR is, ghaan vuh FEET-sun",
        {
          note: "Verb at the end of the 'als' clause, then a comma, then the main verb straight away. The two verbs meet in the middle: … IS, GAAN …",
          pattern: pat("Als ___, …", "If ___, …", [
            ["Als het mooi weer is, gaan we fietsen.", "the weather's nice → we go cycling"],
            ["Als het regent, blijven we thuis.", "it rains → we stay in"],
            ["Als ik tijd heb, kom ik langs.", "I have time → I'll drop by"],
            ["Als je wilt, help ik je.", "you like → I'll help you"],
          ]),
        }
      ),
      p(
        "blf-geen-zorgen",
        "Maak je geen zorgen.",
        "Don't worry.",
        [["maak je", "make yourself"], ["geen zorgen", "no worries"]],
        "maak yuh ghayn ZOR-ghun",
        { note: "'Zich zorgen maken' is reflexive, and the reflexive pronoun survives in the imperative: maak JE geen zorgen." }
      ),
      p(
        "blf-zal-wel-lukken",
        "Dat zal wel lukken.",
        "That'll probably work out.",
        [["dat zal wel", "that will probably"], ["lukken", "succeed"]],
        "dat zal vel LUK-kun",
        { note: "'Zal wel' expresses a confident guess — a prediction, not a promise." }
      ),
    ],
    dialogue: [
      them("Kom je morgen naar mijn feest?", "Are you coming to my party tomorrow?"),
      you("Ja, ik beloof dat ik op tijd kom.", "Yes, I promise I'll be on time.", "Yes — promise you'll be on time."),
      them("Fijn! Maar het gaat morgen regenen, denk ik.", "Great! But it's going to rain tomorrow, I think."),
      you(
        "Maak je geen zorgen. Als het regent, blijven we binnen.",
        "Don't worry. If it rains, we'll stay inside.",
        "Reassure them: if it rains, you'll stay inside."
      ),
      them("Goed idee. Kun je iets te drinken meenemen?", "Good idea. Can you bring something to drink?"),
      you("Natuurlijk, dat zal ik doen.", "Of course, I'll do that.", "Of course — promise you will."),
    ],
    roleplay:
      "You are a Dutch friend organising a party or a day out and you are a little worried about the weather and about people being late. Ask the learner to promise a few things (to be on time, to bring something, to call). Let them reassure you with 'ik zal …', 'ik beloof dat …' and 'als …' sentences.",
  },

  // ── Gevoelens en relaties (feelings-relationships) ────────────────────────
  {
    id: "gevoel",
    unit: "gevoelens",
    title: "Hoe voel je je?",
    titleEn: "How do you feel?",
    canDo: "Say how you feel and explain why.",
    level: "A2",
    phrases: [
      p(
        "gev-blij-dat-je-er-bent",
        "Ik ben blij dat je er bent.",
        "I'm glad you're here.",
        [["ik ben blij", "I am glad"], ["dat", "that"], ["je er bent", "you there are"]],
        "ik ben BLAY dat yuh er BENT"
      ),
      p(
        "gev-beetje-zenuwachtig",
        "Ik ben een beetje zenuwachtig.",
        "I'm a bit nervous.",
        [["ik ben", "I am"], ["een beetje", "a little"], ["zenuwachtig", "nervous"]],
        "ik ben un BAY-chuh ZAY-nuuw-akh-tikh",
        {
          pattern: pat("Ik ben een beetje ___.", "I'm a bit ___.", [
            ["Ik ben een beetje zenuwachtig.", "nervous"],
            ["Ik ben een beetje moe.", "tired"],
            ["Ik ben een beetje verdrietig.", "sad"],
            ["Ik ben een beetje boos.", "angry"],
            ["Ik ben een beetje jaloers.", "jealous"],
          ]),
        }
      ),
      p(
        "gev-boos-omdat",
        "Ze is boos, omdat ik te laat was.",
        "She's angry because I was late.",
        [["ze is boos", "she is angry"], ["omdat", "because"], ["ik te laat was", "I too late was"]],
        "zuh is BOAS, om-DAT ik tuh LAAT vas"
      ),
      p(
        "gev-zorgen-over",
        "Ik maak me zorgen over mijn examen.",
        "I'm worried about my exam.",
        [["ik maak me zorgen", "I make myself worries"], ["over mijn examen", "about my exam"]],
        "ik maak muh ZOR-ghun OA-ver mayn ek-SAA-mun"
      ),
      p(
        "gev-waarom-verdrietig",
        "Waarom ben je zo verdrietig?",
        "Why are you so sad?",
        [["waarom", "why"], ["ben je", "are you"], ["zo verdrietig", "so sad"]],
        "vaa-ROM ben yuh zoa ver-DREE-tikh"
      ),
      p(
        "gev-mis-familie",
        "Ik mis mijn familie.",
        "I miss my family.",
        [["ik mis", "I miss"], ["mijn familie", "my family"]],
        "ik mis mayn faa-MEE-lee"
      ),
      p(
        "gev-voel-me-thuis",
        "Ik voel me hier thuis.",
        "I feel at home here.",
        [["ik voel me", "I feel myself"], ["hier", "here"], ["thuis", "at home"]],
        "ik vool muh heer TOWSS"
      ),
      p(
        "gev-trots-op-je",
        "Ik ben trots op je.",
        "I'm proud of you.",
        [["ik ben trots", "I am proud"], ["op je", "on you"]],
        "ik ben TROTS op yuh",
        { note: "Feelings come with fixed prepositions that rarely match English: trots OP, boos OP, blij MET, bang VOOR, jaloers OP." }
      ),
    ],
    dialogue: [
      them("Je bent zo stil. Wat is er?", "You're so quiet. What's the matter?"),
      you("Ik ben een beetje zenuwachtig.", "I'm a bit nervous.", "You're a bit nervous."),
      them("Waarom?", "Why?"),
      you(
        "Omdat ik morgen examen heb. Ik maak me zorgen.",
        "Because I have an exam tomorrow. I'm worried.",
        "Because of tomorrow's exam — you're worried."
      ),
      them("Dat komt wel goed. Je hebt hard gewerkt.", "It'll be fine. You've worked hard."),
      you("Dank je. Ik ben blij dat je er bent.", "Thank you. I'm glad you're here.", "Thank them; you're glad they're here."),
    ],
    roleplay:
      "You are a close Dutch friend who notices the learner is quieter than usual. Gently ask how they feel and why, listen, and reassure them. Help them practise feeling words (blij, verdrietig, boos, zenuwachtig, moe) with 'omdat' and 'dat' clauses.",
  },
  {
    id: "meeleven",
    unit: "gevoelens",
    title: "Gefeliciteerd en sterkte",
    titleEn: "Congratulations and sympathy",
    canDo: "Congratulate, apologise and sympathise with the right words.",
    level: "A2",
    phrases: [
      p(
        "mee-gefeliciteerd",
        "Gefeliciteerd met je verjaardag!",
        "Happy birthday!",
        [["gefeliciteerd", "congratulated"], ["met je verjaardag", "with your birthday"]],
        "ghuh-fay-lee-see-TAYRT met yuh ver-YAAR-dakh",
        {
          note: "At a Dutch birthday you congratulate everyone in the room, not just the birthday person — 'gefeliciteerd met je moeder!'",
          pattern: pat("Gefeliciteerd met ___!", "Congratulations on ___!", [
            ["Gefeliciteerd met je verjaardag!", "your birthday"],
            ["Gefeliciteerd met je nieuwe baan!", "your new job"],
            ["Gefeliciteerd met je diploma!", "your diploma"],
            ["Gefeliciteerd met de baby!", "the baby"],
          ]),
        }
      ),
      p(
        "mee-wat-fijn-voor-je",
        "Wat fijn voor je!",
        "How lovely for you!",
        [["wat fijn", "how nice"], ["voor je", "for you"]],
        "vat FAYN voar yuh"
      ),
      p(
        "mee-spijt-me-te-laat",
        "Het spijt me dat ik te laat ben.",
        "I'm sorry I'm late.",
        [["het spijt me", "it regrets me"], ["dat", "that"], ["ik te laat ben", "I too late am"]],
        "ut SPAYT muh dat ik tuh LAAT ben",
        { note: "'Sorry' is fine for small things. 'Het spijt me' is a real apology." }
      ),
      p(
        "mee-niet-bedoeling",
        "Sorry, dat was niet mijn bedoeling.",
        "Sorry, I didn't mean to.",
        [["sorry", "sorry"], ["dat was niet", "that was not"], ["mijn bedoeling", "my intention"]],
        "sorry, dat vas neet mayn buh-DOO-ling"
      ),
      p(
        "mee-geeft-niks",
        "Geeft niks, het kan gebeuren.",
        "Never mind, it can happen.",
        [["geeft niks", "gives nothing"], ["het kan gebeuren", "it can happen"]],
        "ghayft NIKS, ut kan ghuh-BUH-run",
        { note: "'Niks' is the spoken form of 'niets'. 'Geeft niks' is how you accept an apology." }
      ),
      p(
        "mee-wat-vervelend",
        "Wat vervelend voor je.",
        "I'm sorry to hear that.",
        [["wat vervelend", "how annoying"], ["voor je", "for you"]],
        "vat ver-VAY-lunt voar yuh",
        { note: "For everyday bad news. For something serious: 'wat erg'." }
      ),
      p(
        "mee-veel-sterkte",
        "Veel sterkte!",
        "Wishing you strength.",
        [["veel", "much"], ["sterkte", "strength"]],
        "vayl STERK-tuh",
        { note: "Said to someone facing something hard — illness, a loss, a tough week. After a death the fixed word is 'gecondoleerd'." }
      ),
      p(
        "mee-succes-met",
        "Succes met je examen!",
        "Good luck with your exam!",
        [["succes", "success"], ["met je examen", "with your exam"]],
        "suk-SES met yuh ek-SAA-mun"
      ),
    ],
    dialogue: [
      them("Ik heb een nieuwe baan!", "I've got a new job!"),
      you("Gefeliciteerd! Wat fijn voor je!", "Congratulations! How lovely for you!", "Congratulate them warmly."),
      them(
        "Dank je. Maar mijn oma is ziek, dus het is een moeilijke week.",
        "Thanks. But my grandma is ill, so it's a difficult week."
      ),
      you(
        "Wat vervelend voor je. Veel sterkte!",
        "I'm sorry to hear that. Wishing you strength!",
        "Sympathise and wish them strength."
      ),
      them("Dank je wel. O, en sorry dat ik gisteren niet heb gebeld.", "Thank you. Oh, and sorry I didn't call yesterday."),
      you("Geeft niks, het kan gebeuren.", "Never mind, it can happen.", "Tell them it's fine — it happens."),
    ],
    roleplay:
      "You are a Dutch friend with a lot of news: something to celebrate (new job, birthday, a baby in the family), something sad or stressful, and something you need to apologise for. Deliver the news piece by piece so the learner has to congratulate, sympathise and accept an apology in turn.",
  },
  {
    id: "karakter",
    unit: "gevoelens",
    title: "Wat voor iemand is het?",
    titleEn: "What is he or she like?",
    canDo: "Describe someone's character and how you get on with them.",
    level: "A2",
    phrases: [
      p(
        "kar-wat-voor-iemand",
        "Wat voor iemand is hij?",
        "What is he like?",
        [["wat voor iemand", "what kind of someone"], ["is hij", "is he"]],
        "vat voar EE-mant is hay"
      ),
      p(
        "kar-vrolijk-spontaan",
        "Ze is heel vrolijk en spontaan.",
        "She's very cheerful and spontaneous.",
        [["ze is", "she is"], ["heel vrolijk", "very cheerful"], ["en spontaan", "and spontaneous"]],
        "zuh is hayl VROA-luk en spon-TAAN",
        { note: "After the verb an adjective never changes: ze is vrolijk, het huis is groot, de mensen zijn aardig." }
      ),
      p(
        "kar-aardige-man",
        "Hij is een aardige man.",
        "He's a nice man.",
        [["hij is", "he is"], ["een aardige man", "a nice man"]],
        "hay is un AAR-duh-ghuh MAN",
        {
          note: "Before a noun the adjective takes -e — except in one case: 'een' + a singular het-word. So: een aardige man, de aardige man, het aardige kind, aardige mensen, but een aardig kind.",
          pattern: pat("… een aardig(e) ___", "… a nice ___", [
            ["Hij is een aardige man.", "man (de)"],
            ["Zij is een aardige vrouw.", "woman (de)"],
            ["Het is een aardig kind.", "child (het) — no -e"],
            ["Het zijn aardige mensen.", "people (plural)"],
          ]),
        }
      ),
      p(
        "kar-zus-verlegen",
        "Mijn zus is een beetje verlegen.",
        "My sister is a bit shy.",
        [["mijn zus", "my sister"], ["is", "is"], ["een beetje verlegen", "a little shy"]],
        "mayn ZUS is un BAY-chuh ver-LAY-ghun"
      ),
      p(
        "kar-soms-eigenwijs",
        "Hij kan soms eigenwijs zijn.",
        "He can be stubborn sometimes.",
        [["hij kan", "he can"], ["soms", "sometimes"], ["eigenwijs zijn", "stubborn be"]],
        "hay kan soms AY-ghun-vays zayn",
        { note: "'Eigenwijs' — literally own-wise: sure you know better. A very Dutch word." }
      ),
      p(
        "kar-op-haar-rekenen",
        "Je kunt altijd op haar rekenen.",
        "You can always count on her.",
        [["je kunt", "you can"], ["altijd", "always"], ["op haar rekenen", "on her count"]],
        "yuh kunt AL-tayt op haar RAY-kuh-nun"
      ),
      p(
        "kar-goed-opschieten",
        "We kunnen goed met elkaar opschieten.",
        "We get on well with each other.",
        [["we kunnen goed", "we can well"], ["met elkaar", "with each other"], ["opschieten", "get along"]],
        "vuh KUN-nun ghoot met el-KAAR OP-skhee-tun"
      ),
      p(
        "kar-lijkt-op-moeder",
        "Ze lijkt op haar moeder.",
        "She takes after her mother.",
        [["ze lijkt op", "she resembles"], ["haar moeder", "her mother"]],
        "zuh laykt op haar MOO-der",
        { note: "'Lijken op' = to resemble. Without 'op' it means 'to seem': dat lijkt me leuk." }
      ),
    ],
    dialogue: [
      them("Hoe is je nieuwe collega?", "What's your new colleague like?"),
      you(
        "Heel aardig. Ze is vrolijk en spontaan.",
        "Very nice. She's cheerful and spontaneous.",
        "Very nice — cheerful and spontaneous."
      ),
      them("Kunnen jullie goed met elkaar opschieten?", "Do you get on well with each other?"),
      you(
        "Ja, heel goed. Je kunt altijd op haar rekenen.",
        "Yes, very well. You can always count on her.",
        "Yes — and you can always count on her."
      ),
      them("En je baas? Wat voor iemand is dat?", "And your boss? What kind of person is that?"),
      you(
        "Hij is een aardige man, maar hij kan soms eigenwijs zijn.",
        "He's a nice man, but he can be stubborn sometimes.",
        "A nice man, but sometimes stubborn."
      ),
    ],
    roleplay:
      "You are a curious Dutch friend asking the learner about the people in their life — a new colleague, their boss, a sibling, a neighbour. Ask what each one is like and how they get on. Have them use character adjectives both after 'is' and before a noun (een aardige man, een aardig kind).",
  },
];
