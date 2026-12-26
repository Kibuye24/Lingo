import type { Unit } from "@/lib/types";

/**
 * The A1 spine for Spanish, one unit per shared module, in dependency order.
 *
 * Spanish front-loads two structural ideas that English lacks — two verbs for
 * "to be" (ser / estar) and gender agreement — so both are introduced inside
 * the first situations that need them (introductions, describing people)
 * rather than held back for a grammar unit.
 */
export const units: Unit[] = [
  {
    id: "contacto",
    title: "Primer contacto",
    titleEn: "First contact",
    blurb:
      "The phrases you need in the first thirty seconds of any conversation — and the ones that keep it alive when you get lost.",
    level: "A1",
    spine: "first-contact",
  },
  {
    id: "numeros",
    title: "Números y tiempo",
    titleEn: "Numbers and time",
    blurb:
      "Ages, phone numbers, prices, the clock and the calendar. Spanish numbers are regular once you have the first fifteen.",
    level: "A1",
    spine: "numbers-time",
  },
  {
    id: "gente",
    title: "Familia y gente",
    titleEn: "Family and people",
    blurb:
      "Who is in your family, what they are like, where you are from and what you do. This is where endings start agreeing with people.",
    level: "A1",
    spine: "people",
  },
  {
    id: "comida",
    title: "Comida y bebida",
    titleEn: "Food and drink",
    blurb:
      "Cafés and restaurants: ordering, saying what you like, and getting the bill without waving your arms.",
    level: "A1",
    spine: "food-drink",
  },
  {
    id: "ciudad",
    title: "En la ciudad",
    titleEn: "Around town",
    blurb:
      "Finding things and getting to them. Directions you can ask for, and answers you can actually follow.",
    level: "A1",
    spine: "around-town",
  },
  {
    id: "casa",
    title: "Donde vives",
    titleEn: "Where you live",
    blurb:
      "Your home, its rooms, where things are, and your address. Also where 'hay' and 'está' finally make sense together.",
    level: "A1",
    spine: "home",
  },
  {
    id: "compras",
    title: "Compras y dinero",
    titleEn: "Shopping and money",
    blurb: "Asking the price, finding your size and colour, and paying without switching to English.",
    level: "A1",
    spine: "shopping",
  },
  {
    id: "rutina",
    title: "La rutina diaria",
    titleEn: "Daily routine",
    blurb:
      "What you do and when. Spanish verbs carry the person in their ending, so this is where the present tense becomes a system.",
    level: "A1",
    spine: "daily-routine",
  },
  {
    id: "clima",
    title: "El tiempo y las estaciones",
    titleEn: "Weather and seasons",
    blurb:
      "Small talk that works everywhere. Spanish weather is something the sky 'makes' — once you accept that, the rest is easy.",
    level: "A1",
    spine: "weather-seasons",
  },
  {
    id: "planes",
    title: "Hacer planes",
    titleEn: "Making plans",
    blurb:
      "Inviting, accepting, declining kindly, and fixing a time and a place. 'Ir a' plus a verb gives you the future for free.",
    level: "A1",
    spine: "making-plans",
  },
];
