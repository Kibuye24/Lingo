/**
 * The shared course spine.
 *
 * Situations transfer between languages; grammar does not. So the *what* of the
 * course — which modules exist at each level and what a learner can do after
 * each — is written once here, and every language supplies its own phrases,
 * dialogue, grammar notes and sounds for it. A language's `Unit` points at its
 * spine module through `spine`, which lets tooling compare coverage across
 * languages (`npm run validate` reports modules a language has not written
 * yet) and lets shared presentation (photos, icons) be chosen once.
 *
 * A language may order modules differently or split one in two, and it adds
 * its own structural material (Dutch de/het, French liaison, Spanish ser/estar)
 * inside whichever module first needs it.
 */
export interface SpineModule {
  /** Stable, language-neutral key. */
  key: string;
  level: "A1" | "A2";
  titleEn: string;
  /** What the learner can do afterwards — the test of whether it is covered. */
  canDo: string[];
}

export const spine: SpineModule[] = [
  // ── A1 ──────────────────────────────────────────────────────────────────
  { key: "first-contact", level: "A1", titleEn: "First contact", canDo: ["Greet, say goodbye and be polite", "Introduce yourself and ask someone's name", "Say you don't understand and ask to repeat"] },
  { key: "numbers-time", level: "A1", titleEn: "Numbers and time", canDo: ["Count and give a phone number or price", "Tell the time and name days and months", "Say when something happens"] },
  { key: "people", level: "A1", titleEn: "Family and people", canDo: ["Talk about family and friends", "Describe someone simply", "Say where you are from and what you do"] },
  { key: "food-drink", level: "A1", titleEn: "Food and drink", canDo: ["Order in a café or restaurant", "Say what you like and don't like", "Ask for the bill"] },
  { key: "around-town", level: "A1", titleEn: "Around town", canDo: ["Ask for and follow simple directions", "Buy a ticket and use public transport", "Name places in a town"] },
  { key: "home", level: "A1", titleEn: "Where you live", canDo: ["Describe your home and its rooms", "Say where things are", "Give your address"] },
  { key: "shopping", level: "A1", titleEn: "Shopping and money", canDo: ["Ask what something costs", "Ask for a size, colour or quantity", "Pay and ask for a receipt"] },
  { key: "daily-routine", level: "A1", titleEn: "Daily routine", canDo: ["Describe a normal day", "Say how often you do things", "Talk about work or study in simple terms"] },
  { key: "weather-seasons", level: "A1", titleEn: "Weather and seasons", canDo: ["Talk about the weather", "Name seasons and what you do in them", "Say what you are wearing"] },
  { key: "making-plans", level: "A1", titleEn: "Making plans", canDo: ["Invite someone and accept or decline", "Agree a time and a place", "Say what you are going to do"] },

  // ── A2 ──────────────────────────────────────────────────────────────────
  { key: "past-events", level: "A2", titleEn: "What happened", canDo: ["Say what you did yesterday or last weekend", "Tell a short story in order", "Ask someone about their past"] },
  { key: "health", level: "A2", titleEn: "Health and the body", canDo: ["Describe how you feel and what hurts", "Make and handle a doctor's or pharmacy visit", "Understand simple advice"] },
  { key: "work-study", level: "A2", titleEn: "Work and study", canDo: ["Describe your job, tasks and colleagues", "Handle small talk at work", "Talk about skills and plans"] },
  { key: "travel", level: "A2", titleEn: "Travel and transport", canDo: ["Book a room or a trip", "Deal with delays and problems", "Describe a journey"] },
  { key: "opinions", level: "A2", titleEn: "Opinions and preferences", canDo: ["Give an opinion and a reason", "Compare two things", "Agree and disagree politely"] },
  { key: "services", level: "A2", titleEn: "Services and errands", canDo: ["Handle the bank, post office or town hall", "Make a phone call or appointment", "Explain a problem and ask for help"] },
  { key: "home-life", level: "A2", titleEn: "Home and neighbours", canDo: ["Report something broken", "Talk about chores and housing", "Make small talk with a neighbour"] },
  { key: "free-time", level: "A2", titleEn: "Free time and culture", canDo: ["Talk about hobbies, sport, films and music", "Suggest and plan an outing", "Describe an event you went to"] },
  { key: "future-plans", level: "A2", titleEn: "Plans and wishes", canDo: ["Talk about future plans and intentions", "Say what you would like", "Make predictions and promises"] },
  { key: "feelings-relationships", level: "A2", titleEn: "Feelings and relationships", canDo: ["Say how you feel and why", "Congratulate, apologise and sympathise", "Describe people's character"] },
];

export function spineFor(level: "A1" | "A2"): SpineModule[] {
  return spine.filter((module) => module.level === level);
}
