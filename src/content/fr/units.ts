import type { Unit } from "@/lib/types";

/**
 * The French course, one unit per module of the shared spine (`content/spine.ts`).
 *
 * A1 unit ids are the ones the artwork tables in `content/art.ts` already key
 * on (they follow the Dutch course); `contact` is also the id learners' saved
 * progress refers to, so none of these may be renamed. Structural load is
 * spread out: gender and articles arrive with family and food, contractions
 * (au, du) with the town, reflexives with the daily routine, the near future
 * with plans; A2 opens with the passé composé and adds one tense or pronoun
 * family per unit.
 */
export const units: Unit[] = [
  // ── A1 ────────────────────────────────────────────────────────────────────
  {
    id: "contact",
    title: "Premiers contacts",
    titleEn: "First contact",
    blurb:
      "The phrases you need in the first thirty seconds of any conversation — and the ones that keep it alive when you get lost.",
    level: "A1",
    spine: "first-contact",
  },
  {
    id: "getallen",
    title: "Les nombres et l'heure",
    titleEn: "Numbers and time",
    blurb:
      "Ages, prices, phone numbers, train times. French counts in twenties once it gets past sixty-nine, and nobody will slow down for you.",
    level: "A1",
    spine: "numbers-time",
  },
  {
    id: "mensen",
    title: "La famille et les gens",
    titleEn: "Family and people",
    blurb:
      "Who is who, what they look like and what they do — and your first real meeting with gender, because every person and every adjective has one.",
    level: "A1",
    spine: "people",
  },
  {
    id: "eten",
    title: "Manger et boire",
    titleEn: "Food and drink",
    blurb:
      "Ordering, liking, refusing and paying. In France the table is where the language is actually used, so this is not a side topic.",
    level: "A1",
    spine: "food-drink",
  },
  {
    id: "stad",
    title: "En ville",
    titleEn: "Around town",
    blurb:
      "Finding the station, buying the ticket, getting off at the right stop. This is where 'à' and 'de' start fusing with 'le' into au and du.",
    level: "A1",
    spine: "around-town",
  },
  {
    id: "wonen",
    title: "Chez moi",
    titleEn: "Where you live",
    blurb:
      "Rooms, furniture, where the keys have gone, and an address a delivery driver can actually find.",
    level: "A1",
    spine: "home",
  },
  {
    id: "winkelen",
    title: "Les courses et l'argent",
    titleEn: "Shopping and money",
    blurb:
      "Prices, sizes, colours and quantities — and the small words (ce, cette, le, la) that have to match whatever you're pointing at.",
    level: "A1",
    spine: "shopping",
  },
  {
    id: "routine",
    title: "La vie quotidienne",
    titleEn: "Daily routine",
    blurb:
      "From getting up to going to bed, and how often you do it all. Reflexive verbs live here: in French you get yourself up.",
    level: "A1",
    spine: "daily-routine",
  },
  {
    id: "weer",
    title: "Le temps et les saisons",
    titleEn: "Weather and seasons",
    blurb:
      "The safest small talk there is. The weather 'makes' cold, you 'have' cold, and three seasons take 'en' while the fourth refuses.",
    level: "A1",
    spine: "weather-seasons",
  },
  {
    id: "afspraken",
    title: "Faire des projets",
    titleEn: "Making plans",
    blurb:
      "Inviting, accepting, declining, fixing a time — and your first future tense, which is just 'going to' in French clothes.",
    level: "A1",
    spine: "making-plans",
  },

  // ── A2 ────────────────────────────────────────────────────────────────────
  {
    id: "passe",
    title: "Raconter le passé",
    titleEn: "What happened",
    blurb:
      "Yesterday, last weekend, two years ago. The passé composé does almost all the work — once you know which verbs take 'avoir' and which take 'être'.",
    level: "A2",
    spine: "past-events",
  },
  {
    id: "sante",
    title: "La santé et le corps",
    titleEn: "Health and the body",
    blurb:
      "Saying what hurts, getting an appointment, and understanding what the pharmacist tells you to do.",
    level: "A2",
    spine: "health",
  },
  {
    id: "travail",
    title: "Le travail et les études",
    titleEn: "Work and study",
    blurb:
      "What you do all day, who you do it with, and the office small talk in between — with the little pronouns (le, lui, leur) that make it sound natural.",
    level: "A2",
    spine: "work-study",
  },
  {
    id: "voyage",
    title: "Voyager",
    titleEn: "Travel and transport",
    blurb:
      "Booking politely, coping when the train is cancelled, and telling the story afterwards with two past tenses working together.",
    level: "A2",
    spine: "travel",
  },
  {
    id: "opinions",
    title: "Opinions et préférences",
    titleEn: "Opinions and preferences",
    blurb:
      "Saying what you think and why, comparing two things, and disagreeing in a way that keeps the conversation going.",
    level: "A2",
    spine: "opinions",
  },
  {
    id: "services",
    title: "Démarches et services",
    titleEn: "Services and errands",
    blurb:
      "The post office, the bank, the phone call you've been putting off. Polite formulas carry you most of the way.",
    level: "A2",
    spine: "services",
  },
  {
    id: "maison",
    title: "La maison et les voisins",
    titleEn: "Home and neighbours",
    blurb:
      "Broken heating, whose turn it is to wash up, and what to say to the person across the landing.",
    level: "A2",
    spine: "home-life",
  },
  {
    id: "loisirs",
    title: "Les loisirs et la culture",
    titleEn: "Free time and culture",
    blurb:
      "Sport, music, films and books; suggesting a night out, and saying afterwards whether it was any good.",
    level: "A2",
    spine: "free-time",
  },
  {
    id: "avenir",
    title: "Projets et souhaits",
    titleEn: "Plans and wishes",
    blurb:
      "What you will do, what you would like to do, and what you promise to do. The futur simple and the polite conditional share one stem.",
    level: "A2",
    spine: "future-plans",
  },
  {
    id: "sentiments",
    title: "Sentiments et relations",
    titleEn: "Feelings and relationships",
    blurb:
      "Happy, sad, stressed, sorry, delighted for you — and how to describe the people who make you feel that way.",
    level: "A2",
    spine: "feelings-relationships",
  },
];
