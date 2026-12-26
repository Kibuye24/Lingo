import type { Lesson } from "@/lib/types";
import { p, pat, them, you } from "./a2-helpers";

/**
 * A2, part 1 — What happened · Health · Work and study.
 *
 * The perfect tense arrives first because everything after it leans on it:
 * you cannot tell a doctor what happened or a colleague about your weekend
 * without it. Reflexive verbs and the first subordinate clauses (omdat, dat)
 * follow in the modules that first need them.
 */
export const lessonsA2Part1: Lesson[] = [
  // ── Wat heb je gedaan? (past-events) ──────────────────────────────────────
  {
    id: "gisteren",
    unit: "verleden",
    title: "Wat heb je gisteren gedaan?",
    titleEn: "What did you do yesterday?",
    canDo: "Say what you did yesterday, using the perfect tense with hebben.",
    level: "A2",
    phrases: [
      p(
        "gis-wat-gedaan",
        "Wat heb je gisteren gedaan?",
        "What did you do yesterday?",
        [["wat", "what"], ["heb je", "have you"], ["gisteren", "yesterday"], ["gedaan", "done"]],
        "vat hep yuh GHIS-tuh-run ghuh-DAAN",
        {
          note: "The perfect tense is how spoken Dutch talks about the past. 'Hebben' sits in second place and the participle waits at the very end of the sentence.",
        }
      ),
      p(
        "gis-gewerkt",
        "Ik heb de hele dag gewerkt.",
        "I worked all day.",
        [["ik heb", "I have"], ["de hele dag", "the whole day"], ["gewerkt", "worked"]],
        "ik hep duh HAY-luh dakh ghuh-VERKT",
        {
          note: "Regular participle: ge + stem + t or d. It is -t when the stem ends in one of the consonants of 't kofschip (t, k, f, s, ch, p): werk → gewerkt. Otherwise -d: bel → gebeld.",
          pattern: pat("Ik heb gisteren ___.", "Yesterday I ___.", [
            ["Ik heb gisteren gewerkt.", "worked"],
            ["Ik heb gisteren gekookt.", "cooked"],
            ["Ik heb gisteren gelezen.", "read"],
            ["Ik heb gisteren gewinkeld.", "went shopping"],
            ["Ik heb gisteren Nederlands geleerd.", "studied Dutch"],
          ]),
        }
      ),
      p(
        "gis-gekookt",
        "Daarna heb ik thuis gekookt.",
        "After that I cooked at home.",
        [["daarna", "after that"], ["heb ik", "have I"], ["thuis", "at home"], ["gekookt", "cooked"]],
        "daar-NAA hep ik towss ghuh-KOAKT",
        {
          note: "Start with a time word and the verb still has to be second — so 'ik' moves behind 'heb'. The participle does not move.",
        }
      ),
      p(
        "gis-film-gezien",
        "We hebben een film gezien.",
        "We watched a film.",
        [["we hebben", "we have"], ["een film", "a film"], ["gezien", "seen"]],
        "vuh HEB-bun un film ghuh-ZEEN",
        {
          note: "Irregular participles end in -en and often change their vowel: zien → gezien, eten → gegeten, lezen → gelezen. These are simply learned.",
        }
      ),
      p(
        "gis-niets-bijzonders",
        "Ik heb niets bijzonders gedaan.",
        "I didn't do anything special.",
        [["ik heb", "I have"], ["niets bijzonders", "nothing special"], ["gedaan", "done"]],
        "ik hep neets bee-ZON-ders ghuh-DAAN",
        {
          note: "After 'iets' and 'niets' an adjective takes -s: iets leuks, niets bijzonders, iets lekkers.",
        }
      ),
      p(
        "gis-al-gegeten",
        "Heb je al gegeten?",
        "Have you eaten yet?",
        [["heb je", "have you"], ["al", "already"], ["gegeten", "eaten"]],
        "hep yuh al ghuh-GHAY-tun"
      ),
      p(
        "gis-moeder-gebeld",
        "Ik heb mijn moeder gebeld.",
        "I called my mother.",
        [["ik heb", "I have"], ["mijn moeder", "my mother"], ["gebeld", "called"]],
        "ik hep mayn MOO-der ghuh-BELT"
      ),
      p(
        "gis-slecht-geslapen",
        "Ik heb slecht geslapen.",
        "I slept badly.",
        [["ik heb", "I have"], ["slecht", "badly"], ["geslapen", "slept"]],
        "ik hep slekht ghuh-SLAA-pun"
      ),
    ],
    dialogue: [
      them("Hoi! Wat heb je gisteren gedaan?", "Hi! What did you do yesterday?"),
      you("Ik heb de hele dag gewerkt. En jij?", "I worked all day. And you?", "You worked all day. Ask them back."),
      them("Ik heb met een vriendin gegeten. Heb jij 's avonds nog iets gedaan?", "I had dinner with a friend. Did you do anything in the evening?"),
      you("Ja, ik heb thuis een film gezien.", "Yes, I watched a film at home.", "You watched a film at home."),
      them("Leuk! Welke film heb je gezien?", "Nice! Which film did you see?"),
      you("Een Nederlandse film. Hij was heel goed.", "A Dutch film. It was very good.", "A Dutch film — and it was very good."),
    ],
    roleplay:
      "You are a Dutch friend catching up with the learner. Ask what they did yesterday and yesterday evening, react naturally, and tell them what you did. Use the perfect tense with hebben (heb gewerkt, heb gekookt, heb gezien) and keep your sentences short.",
  },
  {
    id: "weekend",
    unit: "verleden",
    title: "Hoe was je weekend?",
    titleEn: "How was your weekend?",
    canDo: "Tell a short story in order — first, then, after that — and use zijn for movement.",
    level: "A2",
    phrases: [
      p(
        "wkd-hoe-was",
        "Hoe was je weekend?",
        "How was your weekend?",
        [["hoe was", "how was"], ["je weekend", "your weekend"]],
        "hoo vas yuh VEE-kent"
      ),
      p(
        "wkd-naar-gegaan",
        "Ik ben naar Utrecht gegaan.",
        "I went to Utrecht.",
        [["ik ben", "I am"], ["naar Utrecht", "to Utrecht"], ["gegaan", "gone"]],
        "ik ben naar UU-trekht ghuh-GHAAN",
        {
          note: "Verbs of movement towards a place, and verbs of change, build the perfect with 'zijn', not 'hebben': ik ben gegaan, ik ben gekomen, ik ben gebleven, ik ben begonnen.",
          pattern: pat("Ik ben naar ___ gegaan.", "I went to ___.", [
            ["Ik ben naar de markt gegaan.", "the market"],
            ["Ik ben naar het strand gegaan.", "the beach"],
            ["Ik ben naar een feest gegaan.", "a party"],
            ["Ik ben naar mijn ouders gegaan.", "my parents"],
          ]),
        }
      ),
      p(
        "wkd-thuis-gebleven",
        "We zijn zaterdag thuis gebleven.",
        "We stayed at home on Saturday.",
        [["we zijn", "we are"], ["zaterdag", "Saturday"], ["thuis", "at home"], ["gebleven", "stayed"]],
        "vuh zayn ZAA-ter-dakh towss ghuh-BLAY-vun",
        { note: "'Blijven' involves no movement at all and still takes 'zijn'. It is one to memorise." }
      ),
      p(
        "wkd-eerst-boodschappen",
        "Eerst heb ik boodschappen gedaan.",
        "First I did the shopping.",
        [["eerst", "first"], ["heb ik", "have I"], ["boodschappen", "groceries"], ["gedaan", "done"]],
        "ayrst hep ik BOAT-skhap-un ghuh-DAAN"
      ),
      p(
        "wkd-toen-gefietst",
        "Toen ben ik naar de markt gefietst.",
        "Then I cycled to the market.",
        [["toen", "then"], ["ben ik", "am I"], ["naar de markt", "to the market"], ["gefietst", "cycled"]],
        "toon ben ik naar duh MARKT ghuh-FEETST",
        {
          note: "Eerst … toen … daarna puts a story in order. With a destination, 'fietsen' and 'lopen' take 'zijn'; without one they take 'hebben': ik heb een uur gefietst.",
        }
      ),
      p(
        "wkd-uit-eten",
        "Daarna zijn we uit eten gegaan.",
        "After that we went out for dinner.",
        [["daarna", "after that"], ["zijn we", "are we"], ["uit eten", "out to eat"], ["gegaan", "gone"]],
        "daar-NAA zayn vuh owt AY-tun ghuh-GHAAN"
      ),
      p(
        "wkd-laat-thuisgekomen",
        "Ik ben laat thuisgekomen.",
        "I got home late.",
        [["ik ben", "I am"], ["laat", "late"], ["thuisgekomen", "come home"]],
        "ik ben laat TOWSS-ghuh-koa-mun",
        {
          note: "A separable verb puts 'ge' in the middle of its participle: thuiskomen → thuis-ge-komen, opstaan → op-ge-staan.",
        }
      ),
      p(
        "wkd-erg-gezellig",
        "Het was erg gezellig.",
        "It was really nice.",
        [["het was", "it was"], ["erg", "very"], ["gezellig", "cosy / fun"]],
        "ut vas erkh ghuh-ZEL-likh",
        { note: "To describe how something was, Dutch uses the simple past of 'zijn': het was leuk, het was druk." }
      ),
    ],
    dialogue: [
      them("Hé, hoe was je weekend?", "Hey, how was your weekend?"),
      you("Heel leuk! Ik ben naar Utrecht gegaan.", "Really nice! I went to Utrecht.", "It was great — you went to Utrecht."),
      them("O, wat heb je daar gedaan?", "Oh, what did you do there?"),
      you(
        "Eerst heb ik een museum bezocht en daarna zijn we uit eten gegaan.",
        "First I visited a museum and after that we went out for dinner.",
        "First a museum, after that out for dinner."
      ),
      them("Gezellig! Ben je laat thuisgekomen?", "Lovely! Did you get home late?"),
      you(
        "Ja, om twaalf uur. En zondag ben ik thuis gebleven.",
        "Yes, at twelve. And on Sunday I stayed at home.",
        "Yes, at twelve. On Sunday you stayed in."
      ),
    ],
    roleplay:
      "You are a Dutch colleague on Monday morning. Ask the learner how their weekend was and what they did, in what order. Encourage them to use eerst, toen and daarna, and the perfect tense with zijn for going somewhere (ik ben gegaan, ik ben gebleven). Share your own weekend briefly.",
  },
  {
    id: "vroeger",
    unit: "verleden",
    title: "Vroeger",
    titleEn: "Back then",
    canDo: "Ask about someone's past and describe how things used to be.",
    level: "A2",
    phrases: [
      p(
        "vrg-waar-geboren",
        "Waar ben je geboren?",
        "Where were you born?",
        [["waar", "where"], ["ben je", "are you"], ["geboren", "born"]],
        "vaar ben yuh ghuh-BOA-run"
      ),
      p(
        "vrg-in-engeland-geboren",
        "Ik ben in Engeland geboren.",
        "I was born in England.",
        [["ik ben", "I am"], ["in Engeland", "in England"], ["geboren", "born"]],
        "ik ben in ENG-uh-lant ghuh-BOA-run",
        { note: "Dutch says 'I am born', not 'I was born' — as long as you are alive, it is 'ik ben geboren'." }
      ),
      p(
        "vrg-woonde-dorp",
        "Vroeger woonde ik in een klein dorp.",
        "I used to live in a small village.",
        [["vroeger", "formerly"], ["woonde ik", "lived I"], ["in een klein dorp", "in a small village"]],
        "VROO-gher VOAN-duh ik in un klayn DORP",
        {
          note: "For how things used to be, Dutch uses the simple past (imperfectum). Regular verbs add -de or -te to the stem: woonde, werkte. 'Vroeger' does the job of English 'used to'.",
          pattern: pat("Vroeger ___ ik …", "I used to …", [
            ["Vroeger woonde ik in Engeland.", "live in England"],
            ["Vroeger had ik een hond.", "have a dog"],
            ["Vroeger was ik erg verlegen.", "be very shy"],
            ["Vroeger ging ik vaak zwemmen.", "go swimming a lot"],
          ]),
        }
      ),
      p(
        "vrg-toen-ik-klein-was",
        "Toen ik klein was, had ik een hond.",
        "When I was little, I had a dog.",
        [["toen", "when"], ["ik klein was", "I little was"], ["had ik", "had I"], ["een hond", "a dog"]],
        "toon ik klayn VAS, hat ik un HONT",
        {
          note: "'Toen' meaning 'when' (in the past) sends the verb to the end of its clause: toen ik klein WAS. The main clause that follows then starts with its verb: HAD ik.",
        }
      ),
      p(
        "vrg-gingen-strand",
        "We gingen elke zomer naar het strand.",
        "We went to the beach every summer.",
        [["we gingen", "we went"], ["elke zomer", "every summer"], ["naar het strand", "to the beach"]],
        "vuh GHING-un EL-kuh ZOA-mer naar ut STRANT",
        { note: "The five simple pasts you cannot do without: was/waren, had/hadden, ging/gingen, kwam/kwamen, kon/konden." }
      ),
      p(
        "vrg-kon-niet-fietsen",
        "Ik kon toen nog niet fietsen.",
        "I couldn't ride a bike yet back then.",
        [["ik kon", "I could"], ["toen", "then"], ["nog niet", "not yet"], ["fietsen", "cycle"]],
        "ik kon toon nokh neet FEET-sun"
      ),
      p(
        "vrg-hoe-lang-al",
        "Hoe lang woon je al in Nederland?",
        "How long have you lived in the Netherlands?",
        [["hoe lang", "how long"], ["woon je", "live you"], ["al", "already"], ["in Nederland", "in the Netherlands"]],
        "hoo lang VOAN yuh al in NAY-der-lant",
        {
          note: "Something that started in the past and is still true takes the PRESENT tense plus 'al': ik woon hier al twee jaar. English 'have lived' is a trap here.",
        }
      ),
      p(
        "vrg-geleden-verhuisd",
        "Ik ben twee jaar geleden verhuisd.",
        "I moved two years ago.",
        [["ik ben", "I am"], ["twee jaar geleden", "two years ago"], ["verhuisd", "moved"]],
        "ik ben tvay yaar ghuh-LAY-dun ver-HOWST",
        {
          note: "Verbs starting with be-, ge-, ver-, ont- or her- get no extra 'ge': verhuizen → verhuisd, bezoeken → bezocht, vertellen → verteld.",
        }
      ),
    ],
    dialogue: [
      them("Waar ben je geboren?", "Where were you born?"),
      you("Ik ben in Engeland geboren, in een klein dorp.", "I was born in England, in a small village.", "In England, in a small village."),
      them("En hoe lang woon je al in Nederland?", "And how long have you lived in the Netherlands?"),
      you("Twee jaar. Ik ben twee jaar geleden verhuisd.", "Two years. I moved two years ago.", "Two years — you moved two years ago."),
      them("Sprak je toen al Nederlands?", "Did you already speak Dutch then?"),
      you("Nee, toen sprak ik nog geen Nederlands.", "No, I didn't speak any Dutch yet then.", "No — back then you spoke no Dutch yet."),
    ],
    roleplay:
      "You are a friendly Dutch acquaintance getting to know the learner. Ask where they were born, where they used to live, what it was like when they were a child, and how long they have lived in the Netherlands. Use the simple past of common verbs (was, had, ging, woonde, kon) and 'toen'.",
  },

  // ── Gezondheid (health) ───────────────────────────────────────────────────
  {
    id: "niet-lekker",
    unit: "gezondheid",
    title: "Ik voel me niet lekker",
    titleEn: "I don't feel well",
    canDo: "Describe how you feel and say what hurts.",
    level: "A2",
    phrases: [
      p(
        "nl-voel-me-niet-lekker",
        "Ik voel me niet lekker.",
        "I don't feel well.",
        [["ik voel me", "I feel myself"], ["niet lekker", "not well"]],
        "ik vool muh neet LEK-ker",
        {
          note: "'Zich voelen' is reflexive: the verb carries a pronoun that points back at the subject. Ik voel me, jij voelt je, hij voelt zich, wij voelen ons.",
        }
      ),
      p(
        "nl-hoe-voel-je-je",
        "Hoe voel je je vandaag?",
        "How are you feeling today?",
        [["hoe", "how"], ["voel je", "feel you"], ["je", "yourself"], ["vandaag", "today"]],
        "hoo VOOL yuh yuh van-DAAKH",
        { note: "Not a typo: the first 'je' is 'you', the second is 'yourself'. Dutch speakers say both without blinking." }
      ),
      p(
        "nl-hoofdpijn",
        "Ik heb hoofdpijn.",
        "I have a headache.",
        [["ik heb", "I have"], ["hoofdpijn", "head-pain"]],
        "ik hep HOAFT-payn",
        {
          note: "No article: you 'have headache' in Dutch. The same goes for koorts and griep.",
          pattern: pat("Ik heb ___.", "I have ___.", [
            ["Ik heb hoofdpijn.", "a headache"],
            ["Ik heb keelpijn.", "a sore throat"],
            ["Ik heb buikpijn.", "a stomach ache"],
            ["Ik heb koorts.", "a fever"],
            ["Ik heb griep.", "the flu"],
          ]),
        }
      ),
      p(
        "nl-keel-doet-pijn",
        "Mijn keel doet pijn.",
        "My throat hurts.",
        [["mijn keel", "my throat"], ["doet pijn", "does pain"]],
        "mayn KAYL doot PAYN",
        { note: "For any body part: mijn rug doet pijn, mijn been doet pijn. With a plural the verb follows: mijn ogen doen pijn." }
      ),
      p(
        "nl-verkouden",
        "Ik ben verkouden.",
        "I have a cold.",
        [["ik ben", "I am"], ["verkouden", "having a cold"]],
        "ik ben ver-KOW-dun",
        { note: "An adjective in Dutch, so you ARE it rather than have it." }
      ),
      p(
        "nl-ziek-gemeld",
        "Ik heb me gisteren ziek gemeld.",
        "I called in sick yesterday.",
        [["ik heb me", "I have myself"], ["gisteren", "yesterday"], ["ziek gemeld", "sick reported"]],
        "ik hep muh GHIS-tuh-run ZEEK ghuh-MELT",
        { note: "In the perfect tense the reflexive pronoun stays right behind 'heb'." }
      ),
      p(
        "nl-veel-hoesten",
        "Ik moet veel hoesten.",
        "I keep coughing.",
        [["ik moet", "I must"], ["veel", "a lot"], ["hoesten", "cough"]],
        "ik moot vayl HOOS-tun"
      ),
      p(
        "nl-beterschap",
        "Beterschap!",
        "Get well soon!",
        [["beterschap", "recovery"]],
        "BAY-ter-skhap",
        { note: "The one word you say to anyone who is ill. No verb needed." }
      ),
    ],
    dialogue: [
      them("Je ziet er moe uit. Gaat het wel?", "You look tired. Are you all right?"),
      you("Nee, ik voel me niet lekker.", "No, I don't feel well.", "No — you don't feel well."),
      them("Wat is er?", "What's the matter?"),
      you("Ik heb hoofdpijn en mijn keel doet pijn.", "I have a headache and my throat hurts.", "A headache, and your throat hurts."),
      them("Dan moet je naar huis gaan. Beterschap!", "Then you should go home. Get well soon!"),
      you("Dank je. Ik ga nu naar bed.", "Thanks. I'm going to bed now.", "Thank them; you're going to bed now."),
    ],
    roleplay:
      "You are the learner's Dutch housemate and you notice they look unwell. Ask how they feel, what hurts and since when, and give simple caring advice (je moet rusten, je moet veel drinken). Use 'zich voelen' and 'pijn'. Wish them 'beterschap'.",
  },
  {
    id: "huisarts",
    unit: "gezondheid",
    title: "Bij de huisarts",
    titleEn: "At the GP's",
    canDo: "Make a doctor's appointment and explain what is wrong.",
    level: "A2",
    phrases: [
      p(
        "ha-afspraak-maken",
        "Ik wil graag een afspraak maken.",
        "I'd like to make an appointment.",
        [["ik wil graag", "I want gladly"], ["een afspraak", "an appointment"], ["maken", "make"]],
        "ik vil ghraakh un AF-spraak MAA-kun",
        { note: "In the Netherlands everything medical starts at the huisarts — you phone the practice first, even for a specialist." }
      ),
      p(
        "ha-vandaag-langskomen",
        "Kan ik vandaag nog langskomen?",
        "Can I still come by today?",
        [["kan ik", "can I"], ["vandaag nog", "still today"], ["langskomen", "come by"]],
        "kan ik van-DAAKH nokh LANGS-koa-mun",
        { note: "After a modal verb, a separable verb stays in one piece at the end: kan … langskomen. On its own it splits: ik kom vandaag langs." }
      ),
      p(
        "ha-wat-zijn-klachten",
        "Wat zijn uw klachten?",
        "What are your symptoms?",
        [["wat zijn", "what are"], ["uw klachten", "your complaints"]],
        "vat zayn uu KLAKH-tun",
        { note: "'Klachten' literally means complaints. At the doctor's it is the normal word for symptoms." }
      ),
      p(
        "ha-drie-dagen-koorts",
        "Ik heb al drie dagen koorts.",
        "I've had a fever for three days.",
        [["ik heb", "I have"], ["al drie dagen", "already three days"], ["koorts", "fever"]],
        "ik hep al dree DAA-ghun KOARTS",
        { note: "Still going on, so present tense plus 'al' — not the perfect." }
      ),
      p(
        "ha-sinds-wanneer",
        "Sinds wanneer heeft u pijn?",
        "Since when have you been in pain?",
        [["sinds wanneer", "since when"], ["heeft u", "have you"], ["pijn", "pain"]],
        "sints van-NAYR hayft uu PAYN"
      ),
      p(
        "ha-last-van-rug",
        "Ik heb last van mijn rug.",
        "My back is bothering me.",
        [["ik heb last van", "I have trouble from"], ["mijn rug", "my back"]],
        "ik hep LAST van mayn RUKH",
        {
          note: "'Last hebben van' covers anything that bothers you — a body part, an allergy, the neighbours.",
          pattern: pat("Ik heb last van ___.", "My ___ is bothering me.", [
            ["Ik heb last van mijn rug.", "my back"],
            ["Ik heb last van mijn maag.", "my stomach"],
            ["Ik heb last van mijn knie.", "my knee"],
            ["Ik heb last van hoofdpijn.", "headaches"],
          ]),
        }
      ),
      p(
        "ha-gisteren-gevallen",
        "Ik ben gisteren gevallen.",
        "I fell yesterday.",
        [["ik ben", "I am"], ["gisteren", "yesterday"], ["gevallen", "fallen"]],
        "ik ben GHIS-tuh-run ghuh-VAL-lun",
        { note: "'Vallen' is a change of position, so the perfect takes 'zijn'." }
      ),
      p(
        "ha-medicijnen-nodig",
        "Heb ik medicijnen nodig?",
        "Do I need medicine?",
        [["heb ik", "have I"], ["medicijnen", "medicines"], ["nodig", "necessary"]],
        "hep ik may-dee-SAY-nun NOA-dikh"
      ),
    ],
    dialogue: [
      them("Goedemorgen, met de assistente van de huisarts.", "Good morning, the GP's assistant speaking."),
      you("Goedemorgen. Ik wil graag een afspraak maken.", "Good morning. I'd like to make an appointment.", "Greet them and ask for an appointment."),
      them("Wat zijn uw klachten?", "What are your symptoms?"),
      you(
        "Ik heb al drie dagen koorts en ik heb last van mijn keel.",
        "I've had a fever for three days and my throat is bothering me.",
        "Three days of fever, and trouble with your throat."
      ),
      them("U kunt vanmiddag om kwart over twee komen.", "You can come this afternoon at quarter past two."),
      you("Dat is goed. Dank u wel.", "That's fine. Thank you.", "Accept and thank them formally."),
    ],
    roleplay:
      "You are the assistant at a Dutch GP practice answering the phone. Ask the learner for their symptoms and since when they have had them, then offer an appointment time. Be polite and use 'u'. If they are vague, ask 'Waar heeft u pijn?' or 'Sinds wanneer?'.",
  },
  {
    id: "apotheek",
    unit: "gezondheid",
    title: "Bij de apotheek",
    titleEn: "At the pharmacy",
    canDo: "Ask for a remedy and understand simple instructions and advice.",
    level: "A2",
    phrases: [
      p(
        "apo-recept-ophalen",
        "Ik kom een recept ophalen.",
        "I've come to pick up a prescription.",
        [["ik kom", "I come"], ["een recept", "a prescription"], ["ophalen", "pick up"]],
        "ik kom un ruh-SEPT OP-haa-lun",
        { note: "'Het recept' is both a prescription and a recipe. Context sorts it out." }
      ),
      p(
        "apo-iets-tegen",
        "Heeft u iets tegen hoofdpijn?",
        "Do you have something for a headache?",
        [["heeft u", "have you"], ["iets", "something"], ["tegen hoofdpijn", "against headache"]],
        "hayft uu eets TAY-ghun HOAFT-payn",
        {
          note: "Dutch takes something AGAINST a complaint, where English takes something FOR it.",
          pattern: pat("Heeft u iets tegen ___?", "Do you have something for ___?", [
            ["Heeft u iets tegen hoofdpijn?", "a headache"],
            ["Heeft u iets tegen keelpijn?", "a sore throat"],
            ["Heeft u iets tegen koorts?", "a fever"],
            ["Heeft u iets tegen verkoudheid?", "a cold"],
          ]),
        }
      ),
      p(
        "apo-drie-keer-per-dag",
        "Neem drie keer per dag één tablet.",
        "Take one tablet three times a day.",
        [["neem", "take"], ["drie keer per dag", "three times per day"], ["één tablet", "one tablet"]],
        "naym dree kayr per DAKH ayn ta-BLET",
        { note: "The imperative is just the stem of the verb: neem, kom, blijf, wacht. It works for 'je' and 'u' alike." }
      ),
      p(
        "apo-geen-alcohol-bij",
        "U mag er geen alcohol bij drinken.",
        "You mustn't drink alcohol with it.",
        [["u mag", "you may"], ["er … bij", "with it"], ["geen alcohol", "no alcohol"], ["drinken", "drink"]],
        "uu makh er ghayn AL-koa-hol bay DRIN-kun",
        {
          note: "'Mogen' with 'niet' or 'geen' means you are not allowed. And 'er … bij' is 'with it': Dutch replaces 'bij het' with 'erbij', and the two halves may split.",
        }
      ),
      p(
        "apo-veel-water",
        "U moet veel water drinken.",
        "You need to drink a lot of water.",
        [["u moet", "you must"], ["veel water", "much water"], ["drinken", "drink"]],
        "uu moot vayl VAA-ter DRIN-kun"
      ),
      p(
        "apo-paar-dagen-thuis",
        "Blijf een paar dagen thuis.",
        "Stay at home for a few days.",
        [["blijf", "stay"], ["een paar dagen", "a few days"], ["thuis", "at home"]],
        "blayf un paar DAA-ghun TOWSS"
      ),
      p(
        "apo-als-niet-beter",
        "Als het niet beter wordt, moet u terugkomen.",
        "If it doesn't get better, you need to come back.",
        [["als", "if"], ["het niet beter wordt", "it not better becomes"], ["moet u", "must you"], ["terugkomen", "come back"]],
        "als ut neet BAY-ter vort, moot uu tuh-RUKH-koa-mun",
        {
          note: "An 'als' clause pushes its verb to the end (… beter WORDT). When it comes first, the main clause starts with its verb: MOET u.",
        }
      ),
      p(
        "apo-hoe-vaak-innemen",
        "Hoe vaak moet ik dit innemen?",
        "How often do I have to take this?",
        [["hoe vaak", "how often"], ["moet ik", "must I"], ["dit", "this"], ["innemen", "take (medicine)"]],
        "hoo vaak moot ik dit IN-nay-mun"
      ),
    ],
    dialogue: [
      them("Goedemiddag, kan ik u helpen?", "Good afternoon, can I help you?"),
      you("Ja, heeft u iets tegen keelpijn?", "Yes, do you have something for a sore throat?", "Ask for something for a sore throat."),
      them("Jazeker. Neem drie keer per dag één tablet.", "Certainly. Take one tablet three times a day."),
      you("Mag ik er alcohol bij drinken?", "Can I drink alcohol with it?", "Ask whether you may drink alcohol with it."),
      them(
        "Nee, liever niet. En als het niet beter wordt, moet u naar de huisarts gaan.",
        "No, better not. And if it doesn't get better, you should go to the GP."
      ),
      you("Goed, dank u wel.", "All right, thank you.", "Acknowledge and thank them."),
    ],
    roleplay:
      "You are a pharmacist in a Dutch apotheek. The learner comes in with a minor complaint. Recommend something, explain how often to take it, and give one or two pieces of simple advice using 'u moet', 'u mag niet' and an 'als …' sentence. Speak clearly and use 'u'.",
  },

  // ── Werk en studie (work-study) ───────────────────────────────────────────
  {
    id: "mijn-werk",
    unit: "werk",
    title: "Wat doe je precies?",
    titleEn: "What exactly do you do?",
    canDo: "Describe your job, your tasks and your colleagues, and say why you like it.",
    level: "A2",
    phrases: [
      p(
        "mw-werk-als",
        "Ik werk als docent op een school.",
        "I work as a teacher at a school.",
        [["ik werk als", "I work as"], ["docent", "teacher"], ["op een school", "at a school"]],
        "ik verk als doa-SENT op un SKHOAL",
        {
          note: "No article before a profession: ik ben docent, ik werk als kok.",
          pattern: pat("Ik werk als ___.", "I work as a ___.", [
            ["Ik werk als docent.", "teacher"],
            ["Ik werk als verpleegkundige.", "nurse"],
            ["Ik werk als programmeur.", "programmer"],
            ["Ik werk als kok.", "cook"],
          ]),
        }
      ),
      p(
        "mw-wat-doe-je-precies",
        "Wat doe je precies?",
        "What exactly do you do?",
        [["wat doe je", "what do you"], ["precies", "exactly"]],
        "vat DOO yuh pruh-SEES"
      ),
      p(
        "mw-geef-les",
        "Ik geef les aan volwassenen.",
        "I teach adults.",
        [["ik geef les", "I give lesson"], ["aan volwassenen", "to adults"]],
        "ik ghayf LES aan vol-VAS-suh-nun"
      ),
      p(
        "mw-veel-vergaderingen",
        "Ik heb veel vergaderingen.",
        "I have a lot of meetings.",
        [["ik heb", "I have"], ["veel vergaderingen", "many meetings"]],
        "ik hep vayl ver-GHAA-duh-ring-un"
      ),
      p(
        "mw-leuk-omdat",
        "Ik vind mijn werk leuk, omdat ik veel mensen ontmoet.",
        "I like my work because I meet a lot of people.",
        [["ik vind", "I find"], ["mijn werk leuk", "my work nice"], ["omdat", "because"], ["ik veel mensen ontmoet", "I many people meet"]],
        "ik vint mayn verk LUHK, om-DAT ik vayl MEN-sun ont-MOOT",
        {
          note: "The rule that carries A2: after 'omdat' the verb goes to the END of the clause. Not 'omdat ik ontmoet veel mensen' but 'omdat ik veel mensen ONTMOET'.",
        }
      ),
      p(
        "mw-collegas-aardig",
        "Mijn collega's zijn erg aardig.",
        "My colleagues are very nice.",
        [["mijn collega's", "my colleagues"], ["zijn", "are"], ["erg aardig", "very nice"]],
        "mayn kol-LAY-ghaas zayn erkh AAR-dikh"
      ),
      p(
        "mw-vier-dagen",
        "Ik werk vier dagen per week.",
        "I work four days a week.",
        [["ik werk", "I work"], ["vier dagen", "four days"], ["per week", "per week"]],
        "ik verk veer DAA-ghun per VAYK",
        { note: "Working four days is entirely normal in the Netherlands — a common small-talk topic." }
      ),
      p(
        "mw-denk-dat-baas",
        "Ik denk dat mijn baas tevreden is.",
        "I think my boss is satisfied.",
        [["ik denk", "I think"], ["dat", "that"], ["mijn baas", "my boss"], ["tevreden is", "satisfied is"]],
        "ik denk dat mayn BAAS tuh-VRAY-dun is",
        { note: "'Dat' behaves like 'omdat': verb last. And unlike English, Dutch never drops the 'that'." }
      ),
    ],
    dialogue: [
      them("Wat voor werk doe je?", "What kind of work do you do?"),
      you("Ik werk als docent op een school.", "I work as a teacher at a school.", "You're a teacher at a school."),
      them("O, leuk! Wat doe je precies?", "Oh, nice! What exactly do you do?"),
      you("Ik geef les aan volwassenen.", "I teach adults.", "You teach adults."),
      them("En vind je het leuk?", "And do you like it?"),
      you("Ja, omdat ik veel mensen ontmoet.", "Yes, because I meet a lot of people.", "Yes — because you meet lots of people."),
    ],
    roleplay:
      "You are someone the learner has just met at a Dutch birthday party. Ask what work they do, what exactly their tasks are, how many days they work and what their colleagues are like. Ask 'waarom?' at least once so they have to answer with 'omdat' and put the verb at the end.",
  },
  {
    id: "op-het-werk",
    unit: "werk",
    title: "Een praatje op het werk",
    titleEn: "Small talk at work",
    canDo: "Handle the small talk of a working day — weekends, coffee, who is in tomorrow.",
    level: "A2",
    phrases: [
      p(
        "ohw-fijn-weekend-gehad",
        "Heb je een fijn weekend gehad?",
        "Did you have a nice weekend?",
        [["heb je", "have you"], ["een fijn weekend", "a nice weekend"], ["gehad", "had"]],
        "hep yuh un fayn VEE-kent ghuh-HAT",
        { note: "'Een fijn weekend' without -e, because it is 'het weekend' and the article is 'een'. Compare: een fijne dag (de dag)." }
      ),
      p(
        "ohw-het-druk",
        "Heb je het druk?",
        "Are you busy?",
        [["heb je", "have you"], ["het druk", "it busy"]],
        "hep yuh ut DRUK",
        { note: "You don't 'be' busy in Dutch — you 'have it busy': ik heb het druk." }
      ),
      p(
        "ohw-koffie-halen",
        "Zullen we even koffie halen?",
        "Shall we grab a coffee?",
        [["zullen we", "shall we"], ["even", "just"], ["koffie halen", "coffee fetch"]],
        "ZUL-un vuh AY-vun KOF-ee HAA-lun",
        {
          pattern: pat("Zullen we even ___?", "Shall we just ___?", [
            ["Zullen we even koffie halen?", "grab a coffee"],
            ["Zullen we even lunchen?", "have lunch"],
            ["Zullen we even pauze nemen?", "take a break"],
            ["Zullen we even bellen?", "have a quick call"],
          ]),
        }
      ),
      p(
        "ohw-afspraak-klant",
        "Ik heb zo een afspraak met een klant.",
        "I have an appointment with a client in a moment.",
        [["ik heb", "I have"], ["zo", "in a moment"], ["een afspraak", "an appointment"], ["met een klant", "with a client"]],
        "ik hep zoa un AF-spraak met un KLANT",
        { note: "'Zo' on its own, about time, means 'in a moment': ik kom zo." }
      ),
      p(
        "ohw-kun-je-helpen",
        "Kun je me even helpen?",
        "Can you give me a hand?",
        [["kun je", "can you"], ["me", "me"], ["even", "briefly"], ["helpen", "help"]],
        "kun yuh muh AY-vun HEL-pun",
        { note: "'Even' shrinks the request and makes it friendly. Leave it out and you sound abrupt." }
      ),
      p(
        "ohw-er-morgen-niet",
        "Ik ben er morgen niet.",
        "I'm not in tomorrow.",
        [["ik ben", "I am"], ["er", "there"], ["morgen", "tomorrow"], ["niet", "not"]],
        "ik ben er MOR-ghun neet",
        { note: "This little 'er' means 'there / present'. Ik ben er = I'm here, I've arrived. Is Sanne er? = Is Sanne in?" }
      ),
      p(
        "ohw-morgen-thuis",
        "Ik werk morgen thuis.",
        "I'm working from home tomorrow.",
        [["ik werk", "I work"], ["morgen", "tomorrow"], ["thuis", "at home"]],
        "ik verk MOR-ghun TOWSS"
      ),
      p(
        "ohw-fijne-avond",
        "Fijne avond en tot morgen!",
        "Have a nice evening and see you tomorrow!",
        [["fijne avond", "nice evening"], ["en", "and"], ["tot morgen", "until tomorrow"]],
        "FAY-nuh AA-vont en tot MOR-ghun"
      ),
    ],
    dialogue: [
      them("Goedemorgen! Heb je een fijn weekend gehad?", "Good morning! Did you have a nice weekend?"),
      you("Ja, heel fijn. En jij?", "Yes, very nice. And you?", "Yes, very nice — and them?"),
      them("Ook goed. Heb je het druk vandaag?", "Good too. Are you busy today?"),
      you("Ja, ik heb zo een afspraak met een klant.", "Yes, I have an appointment with a client in a moment.", "Yes — a client appointment in a moment."),
      them("Zullen we daarna even koffie halen?", "Shall we grab a coffee afterwards?"),
      you("Goed idee. Tot straks!", "Good idea. See you in a bit!", "Good idea — see you later."),
    ],
    roleplay:
      "You are the learner's Dutch colleague at the coffee machine. Make light small talk: their weekend, how busy they are, whether they are in tomorrow or working from home, and suggest lunch or coffee. Keep it informal (je/jij) and short.",
  },
  {
    id: "vaardigheden",
    unit: "werk",
    title: "Wat kun je goed?",
    titleEn: "What are you good at?",
    canDo: "Talk about your skills, your experience and what you plan to do next.",
    level: "A2",
    phrases: [
      p(
        "vdh-met-mensen-omgaan",
        "Ik kan goed met mensen omgaan.",
        "I'm good with people.",
        [["ik kan goed", "I can well"], ["met mensen", "with people"], ["omgaan", "deal"]],
        "ik kan ghoot met MEN-sun OM-ghaan"
      ),
      p(
        "vdh-vloeiend-engels",
        "Ik spreek vloeiend Engels en een beetje Nederlands.",
        "I speak fluent English and a little Dutch.",
        [["ik spreek", "I speak"], ["vloeiend Engels", "fluent English"], ["en", "and"], ["een beetje Nederlands", "a little Dutch"]],
        "ik sprayk VLOO-yunt ENG-uls en un BAY-chuh NAY-der-lants"
      ),
      p(
        "vdh-goed-in",
        "Ik ben goed in talen.",
        "I'm good at languages.",
        [["ik ben goed in", "I am good in"], ["talen", "languages"]],
        "ik ben GHOOT in TAA-lun",
        {
          note: "Good IN something, not 'at' it.",
          pattern: pat("Ik ben goed in ___.", "I'm good at ___.", [
            ["Ik ben goed in talen.", "languages"],
            ["Ik ben goed in wiskunde.", "maths"],
            ["Ik ben goed in koken.", "cooking"],
            ["Ik ben goed in sport.", "sport"],
          ]),
        }
      ),
      p(
        "vdh-om-te-werken",
        "Ik leer Nederlands om hier te kunnen werken.",
        "I'm learning Dutch so that I can work here.",
        [["ik leer Nederlands", "I learn Dutch"], ["om", "in order"], ["hier", "here"], ["te kunnen werken", "to be able to work"]],
        "ik layr NAY-der-lants om heer tuh KUN-nun VER-kun",
        {
          note: "'Om … te' gives the purpose. Everything else goes between 'om' and 'te', and the verb comes after 'te' at the very end.",
        }
      ),
      p(
        "vdh-drie-jaar-ervaring",
        "Ik heb drie jaar ervaring.",
        "I have three years' experience.",
        [["ik heb", "I have"], ["drie jaar", "three year"], ["ervaring", "experience"]],
        "ik hep dree yaar er-VAA-ring",
        { note: "After a number, 'jaar' and 'uur' stay singular: drie jaar, twee uur." }
      ),
      p(
        "vdh-studeer-bijbaan",
        "Ik studeer nog, maar ik zoek een bijbaan.",
        "I'm still studying, but I'm looking for a part-time job.",
        [["ik studeer nog", "I study still"], ["maar", "but"], ["ik zoek", "I seek"], ["een bijbaan", "a side job"]],
        "ik stu-DAYR nokh, maar ik zook un BAY-baan",
        { note: "'Maar', 'en', 'of' and 'want' leave the word order alone — the verb stays second after them." }
      ),
      p(
        "vdh-eigen-bedrijf",
        "Later wil ik mijn eigen bedrijf beginnen.",
        "Later I want to start my own company.",
        [["later", "later"], ["wil ik", "want I"], ["mijn eigen bedrijf", "my own company"], ["beginnen", "begin"]],
        "LAA-ter vil ik mayn AY-ghun buh-DRAYF buh-GHIN-nun"
      ),
      p(
        "vdh-cursus-volgen",
        "Ik ga volgend jaar een cursus volgen.",
        "I'm going to take a course next year.",
        [["ik ga", "I go"], ["volgend jaar", "next year"], ["een cursus", "a course"], ["volgen", "follow"]],
        "ik ghaa VOL-ghunt yaar un KUR-sus VOL-ghun",
        { note: "'Volgend jaar' without -e (het jaar), but 'volgende week' and 'volgende maand' with it (de week, de maand)." }
      ),
    ],
    dialogue: [
      them("Wat kun je goed?", "What are you good at?"),
      you(
        "Ik kan goed met mensen omgaan en ik ben goed in talen.",
        "I'm good with people and I'm good at languages.",
        "You're good with people and at languages."
      ),
      them("Heb je ervaring?", "Do you have experience?"),
      you("Ja, ik heb drie jaar ervaring.", "Yes, I have three years' experience.", "Yes — three years."),
      them("En waarom leer je Nederlands?", "And why are you learning Dutch?"),
      you("Om hier te kunnen werken.", "To be able to work here.", "In order to be able to work here."),
    ],
    roleplay:
      "You are interviewing the learner for a part-time job at a Dutch café or shop. Ask what they are good at, what experience they have, which languages they speak and what their plans for the future are. Keep the questions simple and friendly, and ask one 'waarom' question.",
  },
];
