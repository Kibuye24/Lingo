import type { Lesson } from "@/lib/types";
import { p, pat, them, you } from "./a2-helpers";

/**
 * A2, part 2 — Travel · Opinions · Services and errands.
 *
 * Structure carried here: polite 'zou', modal verbs in the past (moesten),
 * 'dat' clauses for opinions, comparatives and superlatives, and the formal
 * register (u) that phone calls and counters demand.
 */
export const lessonsA2Part2: Lesson[] = [
  // ── Reizen (travel) ───────────────────────────────────────────────────────
  {
    id: "kamer-boeken",
    unit: "reizen",
    title: "Een kamer boeken",
    titleEn: "Booking a room",
    canDo: "Book a room or a ticket and ask the questions that go with it.",
    level: "A2",
    phrases: [
      p(
        "kb-zou-graag-kamer",
        "Ik zou graag een kamer willen boeken.",
        "I would like to book a room.",
        [["ik zou graag", "I would gladly"], ["een kamer", "a room"], ["willen boeken", "want to book"]],
        "ik zow ghraakh un KAA-mer VIL-lun BOO-kun",
        {
          note: "'Ik zou graag … willen' is one step politer than 'ik wil graag'. 'Zou' is the past of 'zal' and works like English 'would'.",
        }
      ),
      p(
        "kb-twee-nachten",
        "Voor twee nachten, van vrijdag tot zondag.",
        "For two nights, from Friday to Sunday.",
        [["voor twee nachten", "for two nights"], ["van vrijdag", "from Friday"], ["tot zondag", "until Sunday"]],
        "voar tvay NAKH-tun, van VRAY-dakh tot ZON-dakh"
      ),
      p(
        "kb-kamer-voor-twee",
        "Heeft u een kamer voor twee personen?",
        "Do you have a room for two people?",
        [["heeft u", "have you"], ["een kamer", "a room"], ["voor twee personen", "for two persons"]],
        "hayft uu un KAA-mer voar tvay per-SOA-nun",
        {
          pattern: pat("Heeft u een kamer ___?", "Do you have a room ___?", [
            ["Heeft u een kamer voor twee personen?", "for two people"],
            ["Heeft u een kamer met ontbijt?", "with breakfast"],
            ["Heeft u een kamer met een balkon?", "with a balcony"],
            ["Heeft u een kamer voor één nacht?", "for one night"],
          ]),
        }
      ),
      p(
        "kb-ontbijt-inbegrepen",
        "Is het ontbijt inbegrepen?",
        "Is breakfast included?",
        [["is", "is"], ["het ontbijt", "the breakfast"], ["inbegrepen", "included"]],
        "is ut ont-BAYT IN-buh-ghray-pun"
      ),
      p(
        "kb-per-nacht",
        "Hoeveel kost het per nacht?",
        "How much is it per night?",
        [["hoeveel", "how much"], ["kost het", "costs it"], ["per nacht", "per night"]],
        "hoo-VAYL kost ut per NAKHT"
      ),
      p(
        "kb-reservering-op-naam",
        "Ik heb een reservering op naam van Josh.",
        "I have a reservation in the name of Josh.",
        [["ik heb", "I have"], ["een reservering", "a reservation"], ["op naam van", "in name of"], ["Josh", "Josh"]],
        "ik hep un ray-zer-VAY-ring op NAAM van Josh"
      ),
      p(
        "kb-uitchecken",
        "Hoe laat moeten we uitchecken?",
        "What time do we have to check out?",
        [["hoe laat", "how late"], ["moeten we", "must we"], ["uitchecken", "check out"]],
        "hoo laat MOO-tun vuh OWT-chek-kun"
      ),
      p(
        "kb-retour",
        "Ik wil graag een retour naar Maastricht.",
        "I'd like a return to Maastricht.",
        [["ik wil graag", "I want gladly"], ["een retour", "a return ticket"], ["naar Maastricht", "to Maastricht"]],
        "ik vil ghraakh un ruh-TOOR naar maas-TRIKHT",
        { note: "'Een retour' is there and back; 'een enkele reis' is one way." }
      ),
    ],
    dialogue: [
      them("Goedemiddag, waarmee kan ik u helpen?", "Good afternoon, how can I help you?"),
      you("Ik zou graag een kamer willen boeken.", "I would like to book a room.", "Politely say you'd like to book a room."),
      them("Voor hoeveel nachten?", "For how many nights?"),
      you("Voor twee nachten, van vrijdag tot zondag.", "For two nights, from Friday to Sunday.", "Two nights, Friday to Sunday."),
      them(
        "Dat kan. Een kamer voor twee personen kost negentig euro per nacht.",
        "That's possible. A room for two people costs ninety euros per night."
      ),
      you("Is het ontbijt inbegrepen?", "Is breakfast included?", "Ask whether breakfast is included."),
      them("Ja, het ontbijt is inbegrepen.", "Yes, breakfast is included."),
    ],
    roleplay:
      "You are a hotel receptionist on the Dutch coast taking a booking by phone. Ask for how many nights and how many people, quote a price per night, and answer questions about breakfast and check-out time. Be polite and use 'u'.",
  },
  {
    id: "vertraging",
    unit: "reizen",
    title: "Vertraging en pech",
    titleEn: "Delays and bad luck",
    canDo: "Deal with a delay, a missed connection or something lost.",
    level: "A2",
    phrases: [
      p(
        "vt-uur-vertraging",
        "Mijn trein heeft een uur vertraging.",
        "My train is an hour late.",
        [["mijn trein", "my train"], ["heeft", "has"], ["een uur vertraging", "an hour delay"]],
        "mayn TRAYN hayft un uur ver-TRAA-ghing",
        { note: "A train 'has' a delay in Dutch: de trein heeft vertraging." }
      ),
      p(
        "vt-vlucht-geannuleerd",
        "De vlucht is geannuleerd.",
        "The flight has been cancelled.",
        [["de vlucht", "the flight"], ["is geannuleerd", "is cancelled"]],
        "duh VLUKHT is ghuh-an-nuu-LAYRT"
      ),
      p(
        "vt-aansluiting-gemist",
        "Ik heb mijn aansluiting gemist.",
        "I missed my connection.",
        [["ik heb", "I have"], ["mijn aansluiting", "my connection"], ["gemist", "missed"]],
        "ik hep mayn AAN-slow-ting ghuh-MIST"
      ),
      p(
        "vt-koffer-niet-aangekomen",
        "Mijn koffer is niet aangekomen.",
        "My suitcase hasn't arrived.",
        [["mijn koffer", "my suitcase"], ["is niet", "is not"], ["aangekomen", "arrived"]],
        "mayn KOF-fer is neet AAN-ghuh-koa-mun",
        { note: "'Aankomen' is separable and a verb of movement: aan-ge-komen, with 'zijn'." }
      ),
      p(
        "vt-paspoort-kwijt",
        "Ik ben mijn paspoort kwijt.",
        "I've lost my passport.",
        [["ik ben", "I am"], ["mijn paspoort", "my passport"], ["kwijt", "lost / rid of"]],
        "ik ben mayn PAS-poart KVAYT",
        {
          note: "'Kwijt zijn' is the everyday way to say you can't find something. No participle needed — 'kwijt' is an adjective.",
          pattern: pat("Ik ben ___ kwijt.", "I've lost ___.", [
            ["Ik ben mijn paspoort kwijt.", "my passport"],
            ["Ik ben mijn kaartje kwijt.", "my ticket"],
            ["Ik ben mijn telefoon kwijt.", "my phone"],
            ["Ik ben mijn sleutels kwijt.", "my keys"],
          ]),
        }
      ),
      p(
        "vt-volgende-trein",
        "Wanneer gaat de volgende trein?",
        "When does the next train leave?",
        [["wanneer", "when"], ["gaat", "goes"], ["de volgende trein", "the next train"]],
        "van-NAYR ghaat duh VOL-ghun-duh TRAYN"
      ),
      p(
        "vt-waar-overstappen",
        "Ik weet niet waar ik moet overstappen.",
        "I don't know where I have to change.",
        [["ik weet niet", "I know not"], ["waar", "where"], ["ik moet overstappen", "I must change"]],
        "ik vayt neet vaar ik moot OA-ver-stap-pun",
        {
          note: "A question tucked inside a sentence is a subordinate clause too, so the subject comes before the verb: 'waar IK MOET overstappen', not 'waar moet ik'.",
        }
      ),
      p(
        "vt-geld-terugkrijgen",
        "Kan ik mijn geld terugkrijgen?",
        "Can I get my money back?",
        [["kan ik", "can I"], ["mijn geld", "my money"], ["terugkrijgen", "get back"]],
        "kan ik mayn GHELT tuh-RUKH-kray-ghun"
      ),
    ],
    dialogue: [
      them("Goedemiddag. Kan ik u helpen?", "Good afternoon. Can I help you?"),
      you("Ja, ik heb mijn aansluiting gemist.", "Yes, I missed my connection.", "Yes — you missed your connection."),
      them("Wat vervelend. Waar moet u naartoe?", "How annoying. Where do you need to go?"),
      you(
        "Naar Groningen. Wanneer gaat de volgende trein?",
        "To Groningen. When does the next train leave?",
        "To Groningen — ask when the next train goes."
      ),
      them(
        "Over twintig minuten, van spoor vijf. Maar die heeft tien minuten vertraging.",
        "In twenty minutes, from platform five. But it's ten minutes late."
      ),
      you("Goed. Dank u wel voor uw hulp.", "All right. Thank you for your help.", "Thank them for their help."),
    ],
    roleplay:
      "You work at the service desk of a Dutch railway station. The learner has a travel problem — a missed connection, a delay or something lost. Ask where they need to go, give the next train with platform and time, and mention a small delay. Use 'u' and speak clearly.",
  },
  {
    id: "de-reis",
    unit: "reizen",
    title: "Hoe was de reis?",
    titleEn: "How was the trip?",
    canDo: "Describe a journey: how you travelled, how long it took and what it was like.",
    level: "A2",
    phrases: [
      p(
        "dr-hoe-was-de-reis",
        "Hoe was de reis?",
        "How was the trip?",
        [["hoe was", "how was"], ["de reis", "the trip"]],
        "hoo vas duh RAYS"
      ),
      p(
        "dr-met-de-trein-gereisd",
        "We zijn met de trein naar Parijs gereisd.",
        "We travelled to Paris by train.",
        [["we zijn", "we are"], ["met de trein", "with the train"], ["naar Parijs", "to Paris"], ["gereisd", "travelled"]],
        "vuh zayn met duh TRAYN naar paa-RAYS ghuh-RAYST",
        {
          note: "Transport takes 'met de': met de trein, met de auto, met het vliegtuig. Only walking is different: te voet, or simply 'lopend'.",
          pattern: pat("We zijn met ___ naar Parijs gereisd.", "We travelled to Paris by ___.", [
            ["We zijn met de trein naar Parijs gereisd.", "train"],
            ["We zijn met de auto naar Parijs gereisd.", "car"],
            ["We zijn met het vliegtuig naar Parijs gereisd.", "plane"],
            ["We zijn met de bus naar Parijs gereisd.", "bus"],
          ]),
        }
      ),
      p(
        "dr-duurde-vijf-uur",
        "De reis duurde vijf uur.",
        "The trip took five hours.",
        [["de reis", "the trip"], ["duurde", "lasted"], ["vijf uur", "five hours"]],
        "duh RAYS DUUR-duh vayf UUR"
      ),
      p(
        "dr-moesten-overstappen",
        "We moesten twee keer overstappen.",
        "We had to change twice.",
        [["we moesten", "we had to"], ["twee keer", "two times"], ["overstappen", "change"]],
        "vuh MOOS-tun tvay kayr OA-ver-stap-pun",
        { note: "Modal verbs in the past are nearly always the simple past, not the perfect: moest, kon, wilde, mocht." }
      ),
      p(
        "dr-hotel-lag-centrum",
        "Het hotel lag vlak bij het centrum.",
        "The hotel was right by the centre.",
        [["het hotel", "the hotel"], ["lag", "lay"], ["vlak bij", "right near"], ["het centrum", "the centre"]],
        "ut hoa-TEL lakh vlak bay ut SEN-trum",
        { note: "Buildings and towns 'lie' in Dutch: Utrecht ligt in het midden van het land. 'Lag' is the past of 'liggen'." }
      ),
      p(
        "dr-weer-prachtig",
        "Het weer was prachtig.",
        "The weather was gorgeous.",
        [["het weer", "the weather"], ["was", "was"], ["prachtig", "gorgeous"]],
        "ut VAYR vas PRAKH-tikh"
      ),
      p(
        "dr-veel-gezien",
        "We hebben veel gezien en lekker gegeten.",
        "We saw a lot and ate well.",
        [["we hebben", "we have"], ["veel gezien", "much seen"], ["en", "and"], ["lekker gegeten", "tastily eaten"]],
        "vuh HEB-bun vayl ghuh-ZEEN en LEK-ker ghuh-GHAY-tun",
        { note: "A story mixes the two pasts: the perfect for what you did, the simple past (was, lag, duurde) for the background." }
      ),
      p(
        "dr-nog-een-keer-naartoe",
        "Ik wil er graag nog een keer naartoe.",
        "I'd love to go there again.",
        [["ik wil", "I want"], ["er … naartoe", "to there"], ["graag", "gladly"], ["nog een keer", "one more time"]],
        "ik vil er ghraakh nokh un kayr naar-TOO",
        { note: "'Er … naartoe' means 'to that place'. Dutch can leave out 'gaan' after a modal when a direction is given." }
      ),
    ],
    dialogue: [
      them("Je bent terug! Hoe was de reis?", "You're back! How was the trip?"),
      you(
        "Heel goed. We zijn met de trein naar Parijs gereisd.",
        "Very good. We travelled to Paris by train.",
        "Very good — you went to Paris by train."
      ),
      them("Hoe lang duurde dat?", "How long did that take?"),
      you("Vijf uur. We moesten twee keer overstappen.", "Five hours. We had to change twice.", "Five hours, with two changes."),
      them("En hoe was het hotel?", "And how was the hotel?"),
      you("Prima. Het lag vlak bij het centrum.", "Fine. It was right by the centre.", "Fine — right by the centre."),
    ],
    roleplay:
      "You are a Dutch friend who hasn't seen the learner since their holiday. Ask where they went, how they travelled, how long it took, what the hotel and the weather were like and what they did. React with interest (Wat leuk! Echt waar?).",
  },

  // ── Meningen en voorkeuren (opinions) ─────────────────────────────────────
  {
    id: "ik-vind",
    unit: "meningen",
    title: "Wat vind jij ervan?",
    titleEn: "What do you think of it?",
    canDo: "Give an opinion with a reason, and agree or disagree without sounding rude.",
    level: "A2",
    phrases: [
      p(
        "iv-wat-vind-jij-ervan",
        "Wat vind jij ervan?",
        "What do you think of it?",
        [["wat vind jij", "what find you"], ["ervan", "of it"]],
        "vat vint YAY er-VAN",
        { note: "'Ervan' = 'van het' — of it. When 'jij' follows the verb, the verb loses its -t: jij vindt, but vind jij." }
      ),
      p(
        "iv-vind-dat-te-duur",
        "Ik vind dat het te duur is.",
        "I think it's too expensive.",
        [["ik vind", "I find"], ["dat", "that"], ["het te duur is", "it too expensive is"]],
        "ik vint dat ut tuh DUUR is",
        {
          note: "'Ik vind dat' gives an opinion; 'ik denk dat' gives a guess. Both send the verb to the end.",
          pattern: pat("Ik vind dat ___.", "I think that ___.", [
            ["Ik vind dat het te duur is.", "it's too expensive"],
            ["Ik vind dat het een goed idee is.", "it's a good idea"],
            ["Ik vind dat hij gelijk heeft.", "he's right"],
            ["Ik vind dat we moeten wachten.", "we should wait"],
          ]),
        }
      ),
      p(
        "iv-volgens-mij",
        "Volgens mij is dat geen goed idee.",
        "In my view that's not a good idea.",
        [["volgens mij", "according to me"], ["is dat", "is that"], ["geen goed idee", "no good idea"]],
        "VOL-ghuns may is dat ghayn ghoot ee-DAY",
        { note: "'Volgens mij' softens whatever follows — it is how Dutch people disagree gently. The verb comes straight after it." }
      ),
      p(
        "iv-mee-eens",
        "Ik ben het met je eens.",
        "I agree with you.",
        [["ik ben het", "I am it"], ["met je", "with you"], ["eens", "agreed"]],
        "ik ben ut met yuh AYNS",
        { note: "A fixed expression: het eens zijn met iemand. The 'het' is always there." }
      ),
      p(
        "iv-niet-mee-eens",
        "Daar ben ik het niet mee eens.",
        "I don't agree with that.",
        [["daar … mee", "with that"], ["ben ik het", "am I it"], ["niet", "not"], ["eens", "agreed"]],
        "DAAR ben ik ut neet may AYNS",
        { note: "'Met dat' is impossible in Dutch — it becomes 'daarmee', and the halves split: DAAR ben ik het niet MEE eens." }
      ),
      p(
        "iv-je-hebt-gelijk",
        "Je hebt gelijk.",
        "You're right.",
        [["je hebt", "you have"], ["gelijk", "right"]],
        "yuh hept ghuh-LAYK",
        { note: "You HAVE right in Dutch — never 'je bent gelijk'." }
      ),
      p(
        "iv-hangt-ervan-af",
        "Dat hangt ervan af.",
        "That depends.",
        [["dat hangt", "that hangs"], ["ervan af", "off of it"]],
        "dat hangt er-VAN AF"
      ),
      p(
        "iv-waar-maar-anders",
        "Dat is waar, maar ik zie het anders.",
        "That's true, but I see it differently.",
        [["dat is waar", "that is true"], ["maar", "but"], ["ik zie het", "I see it"], ["anders", "differently"]],
        "dat is VAAR, maar ik zee ut AN-ders",
        { note: "Concede first, then disagree. This is the polite shape of a Dutch disagreement." }
      ),
    ],
    dialogue: [
      them("Ik wil een nieuwe auto kopen. Wat vind jij ervan?", "I want to buy a new car. What do you think?"),
      you("Ik vind dat het te duur is.", "I think it's too expensive.", "You think it's too expensive."),
      them("Maar onze auto is al tien jaar oud.", "But our car is already ten years old."),
      you("Dat is waar, maar hij rijdt nog goed.", "That's true, but it still runs well.", "Concede — but it still drives well."),
      them("Volgens mij moeten we toch een nieuwe kopen.", "I still think we should buy a new one."),
      you("Daar ben ik het niet mee eens.", "I don't agree with that.", "Say you don't agree with that."),
    ],
    roleplay:
      "You are the learner's Dutch partner or housemate and you want to make a purchase or a change (a new car, a bigger television, moving house). Argue your case with simple reasons and ask 'Wat vind jij ervan?'. Let the learner agree or disagree, and push back politely so they need 'ik vind dat', 'volgens mij' and 'omdat'.",
  },
  {
    id: "vergelijken",
    unit: "meningen",
    title: "Beter, goedkoper, het mooist",
    titleEn: "Better, cheaper, the nicest",
    canDo: "Compare two things and say which you prefer.",
    level: "A2",
    phrases: [
      p(
        "vgl-goedkoper-dan",
        "Deze fiets is goedkoper dan die.",
        "This bike is cheaper than that one.",
        [["deze fiets", "this bike"], ["is", "is"], ["goedkoper dan", "cheaper than"], ["die", "that one"]],
        "DAY-zuh feets is ghoot-KOA-per dan DEE",
        {
          note: "The comparative is adjective + er, for every adjective — Dutch has no 'more expensive'. Adjectives ending in -r take -der: duur → duurder.",
          pattern: pat("Deze fiets is ___ dan die.", "This bike is ___ than that one.", [
            ["Deze fiets is goedkoper dan die.", "cheaper"],
            ["Deze fiets is duurder dan die.", "more expensive"],
            ["Deze fiets is groter dan die.", "bigger"],
            ["Deze fiets is kleiner dan die.", "smaller"],
            ["Deze fiets is mooier dan die.", "nicer"],
          ]),
        }
      ),
      p(
        "vgl-sneller-dan",
        "De trein is sneller dan de bus.",
        "The train is faster than the bus.",
        [["de trein", "the train"], ["is", "is"], ["sneller dan", "faster than"], ["de bus", "the bus"]],
        "duh TRAYN is SNEL-ler dan duh BUS"
      ),
      p(
        "vgl-net-zo-als",
        "Deze is net zo duur als die.",
        "This one is just as expensive as that one.",
        [["deze", "this one"], ["is", "is"], ["net zo duur als", "just as expensive as"], ["die", "that one"]],
        "DAY-zuh is net zoa DUUR als DEE",
        { note: "Different → 'dan'. Equal → 'net zo … als'. Mixing these up is the classic mistake, among natives too." }
      ),
      p(
        "vgl-beste-restaurant",
        "Dit is het beste restaurant van de stad.",
        "This is the best restaurant in town.",
        [["dit is", "this is"], ["het beste restaurant", "the best restaurant"], ["van de stad", "of the city"]],
        "dit is ut BES-tuh res-toa-RANT van duh STAT",
        { note: "Goed – beter – best is irregular, like English. So are veel – meer – meest and weinig – minder – minst." }
      ),
      p(
        "vgl-liever-thee",
        "Ik drink liever thee dan koffie.",
        "I prefer tea to coffee.",
        [["ik drink", "I drink"], ["liever", "rather"], ["thee dan koffie", "tea than coffee"]],
        "ik drink LEE-ver TAY dan KOF-ee",
        { note: "Graag – liever – het liefst: gladly, rather, most of all. 'Liever' is how Dutch says 'prefer'." }
      ),
      p(
        "vgl-het-mooist",
        "Welke vind je het mooist?",
        "Which one do you like best?",
        [["welke", "which"], ["vind je", "find you"], ["het mooist", "the most beautiful"]],
        "VEL-kuh vint yuh ut MOYST",
        { note: "The superlative is adjective + st, with 'het' in front when it stands alone: het mooist, het snelst, het best." }
      ),
      p(
        "vgl-hou-meer-van",
        "Ik hou meer van de zomer dan van de winter.",
        "I like summer more than winter.",
        [["ik hou meer van", "I hold more of"], ["de zomer", "the summer"], ["dan van", "than of"], ["de winter", "the winter"]],
        "ik how MAYR van duh ZOA-mer dan van duh VIN-ter",
        { note: "'Houden van' is to like or love. In speech 'ik houd' is almost always 'ik hou'." }
      ),
      p(
        "vgl-grootste-duurste",
        "De grootste kamer is ook de duurste.",
        "The biggest room is also the most expensive.",
        [["de grootste kamer", "the biggest room"], ["is ook", "is also"], ["de duurste", "the most expensive"]],
        "duh GHROAT-stuh KAA-mer is oak duh DUUR-stuh",
        { note: "Before a noun the superlative takes -e like any adjective: de grootste kamer, het beste restaurant." }
      ),
    ],
    dialogue: [
      them("Welke fiets vind je het mooist?", "Which bike do you like best?"),
      you(
        "De blauwe. Maar hij is duurder dan de zwarte.",
        "The blue one. But it's more expensive than the black one.",
        "The blue one — but it costs more than the black one."
      ),
      them("Dat klopt. De zwarte is goedkoper en net zo goed.", "That's right. The black one is cheaper and just as good."),
      you("Is de blauwe sneller?", "Is the blue one faster?", "Ask whether the blue one is faster."),
      them("Een beetje. Het is onze beste fiets.", "A little. It's our best bike."),
      you("Dan neem ik liever de blauwe.", "Then I'd rather take the blue one.", "Then you'd rather take the blue one."),
    ],
    roleplay:
      "You are a shop assistant in a Dutch bike shop (or phone shop). Show the learner two or three options and compare them: price, size, speed, quality. Ask which they like best and why. Use comparatives with 'dan', 'net zo … als' and superlatives.",
  },

  // ── Diensten en regelen (services) ────────────────────────────────────────
  {
    id: "loket",
    unit: "diensten",
    title: "Aan het loket",
    titleEn: "At the counter",
    canDo: "Get things done at the bank, the post office and the town hall.",
    level: "A2",
    phrases: [
      p(
        "lok-rekening-openen",
        "Ik wil een rekening openen.",
        "I want to open an account.",
        [["ik wil", "I want"], ["een rekening", "an account"], ["openen", "open"]],
        "ik vil un RAY-kuh-ning OA-puh-nun",
        {
          note: "'De rekening' is the bill in a restaurant and the account at a bank.",
          pattern: pat("Ik wil ___.", "I want to ___.", [
            ["Ik wil een rekening openen.", "open an account"],
            ["Ik wil een pakje sturen.", "send a parcel"],
            ["Ik wil geld overmaken.", "transfer money"],
            ["Ik wil mijn adres wijzigen.", "change my address"],
          ]),
        }
      ),
      p(
        "lok-pakje-sturen",
        "Ik wil dit pakje naar Engeland sturen.",
        "I want to send this parcel to England.",
        [["ik wil", "I want"], ["dit pakje", "this parcel"], ["naar Engeland", "to England"], ["sturen", "send"]],
        "ik vil dit PAK-yuh naar ENG-uh-lant STUU-run",
        { note: "'Het pakket' is a big parcel; 'het pakje' is the everyday word. Every diminutive is a het-word, so it is 'dit pakje'." }
      ),
      p(
        "lok-inschrijven-gemeente",
        "Ik wil me inschrijven bij de gemeente.",
        "I want to register with the municipality.",
        [["ik wil me", "I want myself"], ["inschrijven", "register"], ["bij de gemeente", "at the municipality"]],
        "ik vil muh IN-skhray-vun bay duh ghuh-MAYN-tuh",
        { note: "Everyone who moves to a Dutch town must register at the gemeente. 'Zich inschrijven' is both reflexive and separable: ik schrijf me in." }
      ),
      p(
        "lok-welke-documenten",
        "Welke documenten moet ik meenemen?",
        "Which documents do I have to bring?",
        [["welke documenten", "which documents"], ["moet ik", "must I"], ["meenemen", "bring along"]],
        "VEL-kuh doa-kuu-MEN-tun moot ik MAY-nay-mun"
      ),
      p(
        "lok-formulier-invullen",
        "U moet dit formulier invullen.",
        "You have to fill in this form.",
        [["u moet", "you must"], ["dit formulier", "this form"], ["invullen", "fill in"]],
        "uu moot dit for-muu-LEER IN-vul-lun"
      ),
      p(
        "lok-hier-tekenen",
        "Wilt u hier even tekenen?",
        "Would you sign here, please?",
        [["wilt u", "want you"], ["hier", "here"], ["even", "just"], ["tekenen", "sign"]],
        "vilt uu heer AY-vun TAY-kuh-nun",
        { note: "'Wilt u …?' is a request, not a question about your wishes. 'Tekenen' is both to sign and to draw." }
      ),
      p(
        "lok-pinpas-verloren",
        "Ik heb mijn pinpas verloren.",
        "I've lost my debit card.",
        [["ik heb", "I have"], ["mijn pinpas", "my debit card"], ["verloren", "lost"]],
        "ik hep mayn PIN-pas ver-LOA-run"
      ),
      p(
        "lok-hoe-lang-duurt",
        "Hoe lang duurt het?",
        "How long does it take?",
        [["hoe lang", "how long"], ["duurt het", "lasts it"]],
        "hoo lang DUURT ut"
      ),
    ],
    dialogue: [
      them("Goedemorgen. Waarmee kan ik u helpen?", "Good morning. How can I help you?"),
      you("Ik wil me inschrijven bij de gemeente.", "I want to register with the municipality.", "You want to register with the municipality."),
      them("Prima. Mag ik uw paspoort zien?", "Fine. May I see your passport?"),
      you(
        "Alstublieft. Welke documenten heeft u nog meer nodig?",
        "Here you are. Which other documents do you need?",
        "Hand it over and ask which other documents they need."
      ),
      them("Uw huurcontract. En u moet dit formulier invullen.", "Your rental contract. And you have to fill in this form."),
      you("Goed. Hoe lang duurt het?", "All right. How long does it take?", "Ask how long it takes."),
    ],
    roleplay:
      "You work at the desk of a Dutch town hall (gemeente), bank or post office — pick one to start. Ask what the learner needs, request a document (passport, rental contract), ask them to fill in a form and sign, and tell them how long it will take. Formal register with 'u'.",
  },
  {
    id: "bellen",
    unit: "diensten",
    title: "Bellen en afspreken",
    titleEn: "Phone calls and appointments",
    canDo: "Make a phone call, ask for someone, leave a message and fix an appointment.",
    level: "A2",
    phrases: [
      p(
        "bel-u-spreekt-met",
        "Goedemiddag, u spreekt met Sanne.",
        "Good afternoon, this is Sanne speaking.",
        [["goedemiddag", "good afternoon"], ["u spreekt met", "you speak with"], ["Sanne", "Sanne"]],
        "ghoo-duh-MID-dakh, uu spraykt met SAN-nuh",
        { note: "The Dutch answer the phone with their name: 'Met Sanne.' Saying only 'Hallo?' sounds odd." }
      ),
      p(
        "bel-kan-ik-spreken",
        "Kan ik mevrouw Jansen spreken?",
        "Can I speak to Mrs Jansen?",
        [["kan ik", "can I"], ["mevrouw Jansen", "Mrs Jansen"], ["spreken", "speak"]],
        "kan ik muh-VROW YAN-sun SPRAY-kun"
      ),
      p(
        "bel-verbind-door",
        "Een ogenblik, ik verbind u door.",
        "One moment, I'll put you through.",
        [["een ogenblik", "a moment"], ["ik verbind u door", "I connect you through"]],
        "un OA-ghun-blik, ik ver-BINT uu DOAR",
        { note: "'Doorverbinden' is separable: verbind … door. You will hear this far more often than you say it." }
      ),
      p(
        "bel-ze-is-er-niet",
        "Ze is er op dit moment niet.",
        "She isn't here at the moment.",
        [["ze is er", "she is there"], ["op dit moment", "at this moment"], ["niet", "not"]],
        "zuh is er op dit moa-MENT neet"
      ),
      p(
        "bel-boodschap-achterlaten",
        "Kan ik een boodschap achterlaten?",
        "Can I leave a message?",
        [["kan ik", "can I"], ["een boodschap", "a message"], ["achterlaten", "leave behind"]],
        "kan ik un BOAT-skhap AKH-ter-laa-tun"
      ),
      p(
        "bel-of-ze-terugbelt",
        "Kunt u vragen of ze me terugbelt?",
        "Could you ask her to call me back?",
        [["kunt u vragen", "can you ask"], ["of", "whether"], ["ze me terugbelt", "she me calls back"]],
        "kunt uu VRAA-ghun of zuh muh tuh-RUKH-belt",
        {
          note: "In a subordinate clause a separable verb does not split — it goes to the end in one piece: of ze me TERUGBELT. In a main clause: ze belt me terug.",
        }
      ),
      p(
        "bel-om-afspraak-te-maken",
        "Ik bel om een afspraak te maken.",
        "I'm calling to make an appointment.",
        [["ik bel", "I call"], ["om", "in order"], ["een afspraak", "an appointment"], ["te maken", "to make"]],
        "ik bel om un AF-spraak tuh MAA-kun",
        {
          pattern: pat("Ik bel om ___.", "I'm calling to ___.", [
            ["Ik bel om een afspraak te maken.", "make an appointment"],
            ["Ik bel om een tafel te reserveren.", "book a table"],
            ["Ik bel om iets te vragen.", "ask something"],
            ["Ik bel om mijn afspraak te verzetten.", "move my appointment"],
          ]),
        }
      ),
      p(
        "bel-komt-goed-uit",
        "Donderdag om tien uur komt goed uit.",
        "Thursday at ten suits me well.",
        [["donderdag", "Thursday"], ["om tien uur", "at ten o'clock"], ["komt goed uit", "comes out well"]],
        "DON-der-dakh om teen uur komt ghoot OWT",
        { note: "'Dat komt goed uit' — that's convenient. The opposite: 'dat komt slecht uit'." }
      ),
    ],
    dialogue: [
      them("Goedemorgen, u spreekt met de assistente.", "Good morning, you're speaking to the assistant."),
      you(
        "Goedemorgen, met Josh. Ik bel om een afspraak te maken.",
        "Good morning, Josh speaking. I'm calling to make an appointment.",
        "Give your name and say why you're calling."
      ),
      them("Dat kan. Wanneer kunt u?", "Certainly. When are you available?"),
      you("Kan het volgende week?", "Is next week possible?", "Ask if next week is possible."),
      them("Donderdag om tien uur is er plaats.", "There's a slot on Thursday at ten."),
      you(
        "Donderdag om tien uur komt goed uit. Dank u wel.",
        "Thursday at ten suits me well. Thank you.",
        "Confirm that this suits you and thank them."
      ),
    ],
    roleplay:
      "You answer the phone at a Dutch dentist's practice or office. The learner calls to make an appointment or to speak to someone who is not in. Offer a day and time, or offer to take a message and promise a call back. Use 'u' and typical phone phrases (u spreekt met…, een ogenblik, ik verbind u door).",
  },
  {
    id: "hulp-vragen",
    unit: "diensten",
    title: "Er is een probleem",
    titleEn: "There's a problem",
    canDo: "Explain a problem to a company or office and ask for help politely.",
    level: "A2",
    phrases: [
      p(
        "hv-probleem-met",
        "Ik heb een probleem met mijn internet.",
        "I have a problem with my internet.",
        [["ik heb", "I have"], ["een probleem", "a problem"], ["met mijn internet", "with my internet"]],
        "ik hep un proa-BLAYM met mayn IN-ter-net",
        {
          pattern: pat("Ik heb een probleem met ___.", "I have a problem with ___.", [
            ["Ik heb een probleem met mijn internet.", "my internet"],
            ["Ik heb een probleem met mijn bestelling.", "my order"],
            ["Ik heb een probleem met mijn rekening.", "my bill"],
            ["Ik heb een probleem met mijn telefoon.", "my phone"],
          ]),
        }
      ),
      p(
        "hv-werkt-niet-meer",
        "Het werkt sinds gisteren niet meer.",
        "It hasn't worked since yesterday.",
        [["het werkt", "it works"], ["sinds gisteren", "since yesterday"], ["niet meer", "no longer"]],
        "ut verkt sints GHIS-tuh-run neet MAYR",
        { note: "'Sinds' with the present tense, because it is still broken now." }
      ),
      p(
        "hv-zou-u-helpen",
        "Zou u me kunnen helpen?",
        "Could you help me?",
        [["zou u", "would you"], ["me", "me"], ["kunnen helpen", "be able to help"]],
        "zow uu muh KUN-nun HEL-pun",
        { note: "'Zou u … kunnen' is the politest way to ask for anything. With several people or 'jullie' it is 'zouden'." }
      ),
      p(
        "hv-zou-u-uitleggen",
        "Zou u dat kunnen uitleggen?",
        "Could you explain that?",
        [["zou u", "would you"], ["dat", "that"], ["kunnen uitleggen", "be able to explain"]],
        "zow uu dat KUN-nun OWT-lekh-ghun"
      ),
      p(
        "hv-brief-gekregen",
        "Ik heb een brief gekregen, maar ik begrijp hem niet.",
        "I got a letter, but I don't understand it.",
        [["ik heb", "I have"], ["een brief gekregen", "a letter received"], ["maar", "but"], ["ik begrijp hem niet", "I understand him not"]],
        "ik hep un BREEF ghuh-KRAY-ghun, maar ik buh-GHRAYP hem neet",
        { note: "'De brief' is a de-word, so 'it' is 'hem' (and as a subject 'hij'). 'Het' only refers back to het-words." }
      ),
      p(
        "hv-klopt-iets-niet",
        "Er klopt iets niet op de rekening.",
        "Something isn't right on the bill.",
        [["er klopt", "there is correct"], ["iets niet", "something not"], ["op de rekening", "on the bill"]],
        "er KLOPT eets neet op duh RAY-kuh-ning",
        { note: "'Dat klopt' = that's correct. 'Er klopt iets niet' = something is off." }
      ),
      p(
        "hv-klacht-indienen",
        "Ik wil graag een klacht indienen.",
        "I'd like to make a complaint.",
        [["ik wil graag", "I want gladly"], ["een klacht", "a complaint"], ["indienen", "submit"]],
        "ik vil ghraakh un KLAKHT IN-dee-nun"
      ),
      p(
        "hv-iemand-langskomen",
        "Wanneer kan er iemand langskomen?",
        "When can someone come round?",
        [["wanneer", "when"], ["kan er iemand", "can there someone"], ["langskomen", "come by"]],
        "van-NAYR kan er EE-mant LANGS-koa-mun",
        { note: "When the subject is vague (iemand, iets, een man), Dutch puts 'er' in the subject's place: er komt iemand." }
      ),
    ],
    dialogue: [
      them("Goedemiddag, klantenservice. Waarmee kan ik u helpen?", "Good afternoon, customer service. How can I help you?"),
      you("Ik heb een probleem met mijn internet.", "I have a problem with my internet.", "You have a problem with your internet."),
      them("Wat is er precies aan de hand?", "What exactly is the matter?"),
      you("Het werkt sinds gisteren niet meer.", "It hasn't worked since yesterday.", "It stopped working yesterday."),
      them("Dat is vervelend. Ik stuur een monteur.", "That's annoying. I'll send an engineer."),
      you("Wanneer kan er iemand langskomen?", "When can someone come round?", "Ask when someone can come round."),
      them("Morgen tussen negen en twaalf.", "Tomorrow between nine and twelve."),
    ],
    roleplay:
      "You are a customer-service agent for a Dutch internet or energy company. The learner calls with a problem (no internet, a wrong bill, a letter they don't understand). Ask what exactly is wrong and since when, then offer a solution: an engineer visit, a corrected bill, or an explanation. Polite, formal, patient.",
  },
];
