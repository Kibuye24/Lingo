import type { Unit } from "@/lib/types";

/**
 * The A1 spine, then the A2 spine, each in dependency order. In A1:
 * situations first, with the two structural loads (verb-second in `routine`,
 * modals in `afspraken`) held back until there are enough phrases to hang
 * them on.
 */
export const units: Unit[] = [
  {
    id: "contact",
    title: "Eerste contact",
    titleEn: "First contact",
    blurb:
      "The phrases you need in the first thirty seconds of any conversation — and the ones that keep it alive when you get lost.",
    level: "A1",
    spine: "first-contact",
  },
  {
    id: "getallen",
    title: "Getallen en tijd",
    titleEn: "Numbers and time",
    blurb:
      "Prices, platforms, appointments, ages. Dutch says its numbers backwards and its half-hours forwards, and both will catch you out until they don't.",
    level: "A1",
    spine: "numbers-time",
  },
  {
    id: "mensen",
    title: "Familie en mensen",
    titleEn: "Family and people",
    blurb:
      "Who you live with, who you miss, and how to describe someone well enough that the other person knows who you mean.",
    level: "A1",
    spine: "people",
  },
  {
    id: "eten",
    title: "Eten en drinken",
    titleEn: "Food and drink",
    blurb:
      "Cafés, restaurants and the supermarket. The situations where you know exactly what you want and just need the Dutch for it.",
    level: "A1",
    spine: "food-drink",
  },
  {
    id: "stad",
    title: "In de stad",
    titleEn: "Around town",
    blurb:
      "Finding things, and getting to them. Directions you can ask for, and answers you can actually follow.",
    level: "A1",
    spine: "around-town",
  },
  {
    id: "wonen",
    title: "Wonen",
    titleEn: "Where you live",
    blurb:
      "Your flat, your street, your neighbours. The small talk that fills the first five minutes of every visit.",
    level: "A1",
    spine: "home",
  },
  {
    id: "winkelen",
    title: "Winkelen en geld",
    titleEn: "Shopping and money",
    blurb: "Browsing, choosing, asking the price, and paying without switching to English.",
    level: "A1",
    spine: "shopping",
  },
  {
    id: "routine",
    title: "Dagelijkse routine",
    titleEn: "Daily routine",
    blurb:
      "What you do and when. This is where Dutch word order stops being decoration and starts mattering.",
    level: "A1",
    spine: "daily-routine",
  },
  {
    id: "weer",
    title: "Weer en seizoenen",
    titleEn: "Weather and seasons",
    blurb:
      "The national small-talk topic. Cheap to learn, endlessly reusable, and it buys you time to think.",
    level: "A1",
    spine: "weather-seasons",
  },
  {
    id: "afspraken",
    title: "Afspraken maken",
    titleEn: "Making plans",
    blurb:
      "Inviting, accepting, declining kindly. Modal verbs do the heavy lifting and unlock far more than their size suggests.",
    level: "A1",
    spine: "making-plans",
  },

  // ── A2 ────────────────────────────────────────────────────────────────────
  // Same idea one level up: situations carry the course, and each structural
  // load is introduced in the module that first cannot do without it — the
  // perfect tense in `verleden`, reflexives in `gezondheid`, verb-final
  // clauses in `werk` and `meningen`, zou/zullen in `reizen` and `toekomst`.
  {
    id: "verleden",
    title: "Wat heb je gedaan?",
    titleEn: "What happened",
    blurb:
      "Yesterday, last weekend, when you were little. The perfect tense does most of the work, and deciding between hebben and zijn is the only real choice you have to make.",
    level: "A2",
    spine: "past-events",
  },
  {
    id: "gezondheid",
    title: "Gezondheid",
    titleEn: "Health and the body",
    blurb:
      "Saying what hurts, getting past the GP's assistant, and following what the pharmacist tells you. Reflexive verbs arrive here, because 'ik voel me' cannot wait.",
    level: "A2",
    spine: "health",
  },
  {
    id: "werk",
    title: "Werk en studie",
    titleEn: "Work and study",
    blurb:
      "What you do, who you do it with, and why. The 'why' is the point: omdat sends the verb to the end, and nothing at A2 matters more.",
    level: "A2",
    spine: "work-study",
  },
  {
    id: "reizen",
    title: "Reizen",
    titleEn: "Travel and transport",
    blurb:
      "Booking, delays, lost luggage, and telling the story afterwards. Politeness moves up a gear with zou, and the two past tenses start working together.",
    level: "A2",
    spine: "travel",
  },
  {
    id: "meningen",
    title: "Meningen en voorkeuren",
    titleEn: "Opinions and preferences",
    blurb:
      "Dutch directness is real, but it has rules. Give an opinion, back it up, compare two things, and disagree in a way that keeps the conversation friendly.",
    level: "A2",
    spine: "opinions",
  },
  {
    id: "diensten",
    title: "Diensten en regelen",
    titleEn: "Services and errands",
    blurb:
      "The gemeente, the bank, the phone call you have been putting off. Formal Dutch with u, and the handful of set phrases that every counter and call centre runs on.",
    level: "A2",
    spine: "services",
  },
  {
    id: "thuis-buren",
    title: "Thuis en buren",
    titleEn: "Home and neighbours",
    blurb:
      "The heating is broken, the washing-up is waiting and the neighbour wants a chat. Separable verbs come apart here, and diminutives make everything friendlier.",
    level: "A2",
    spine: "home-life",
  },
  {
    id: "vrije-tijd",
    title: "Vrije tijd en cultuur",
    titleEn: "Free time and culture",
    blurb:
      "Hobbies, sport, films and music — then planning an evening out and reporting back on how it was.",
    level: "A2",
    spine: "free-time",
  },
  {
    id: "toekomst",
    title: "Plannen en wensen",
    titleEn: "Plans and wishes",
    blurb:
      "What you are going to do, what you would like, what you promise. Gaan, zullen and zou each do a different job, and als-sentences tie conditions to consequences.",
    level: "A2",
    spine: "future-plans",
  },
  {
    id: "gevoelens",
    title: "Gevoelens en relaties",
    titleEn: "Feelings and relationships",
    blurb:
      "How you feel and why, the right words when someone has good or bad news, and describing the people around you — with the adjective endings to match.",
    level: "A2",
    spine: "feelings-relationships",
  },
];
