import type { Lesson } from './types'

/**
 * What each lesson teaches you to do — keyed by lesson title, which is shared across
 * languages (Hello & goodbye, At the station…). Shown on the module page as "What you'll learn".
 */
const GOALS: Record<string, string> = {
  'Hello & goodbye': 'Say hello and goodbye at any time of day',
  'Polite essentials': 'Use please, thank you and excuse me naturally',
  'Introducing yourself': 'Introduce yourself and ask someone’s name',
  'How are you?': 'Ask how someone is and answer back',
  'At the station': 'Buy a train ticket and find your platform',
  'Asking directions': 'Ask for directions and understand the answer',
  'At the hotel': 'Check in and ask about your stay',
  'Taking a taxi': 'Tell a driver where to go and pay the fare',
  'At the café': 'Order a coffee and ask for the bill',
  'At the bakery': 'Buy bread and pastries like a local',
  'At the restaurant': 'Get a table, order a meal and say thanks',
  Drinks: 'Order water, wine and other drinks',
  'Ordering tapas': 'Order tapas and ask for recommendations',
  'Kaffee und Kuchen': 'Order coffee and cake, to stay or to go',
  'Al bar': 'Order an espresso at the bar like a local',
  'Small talk': 'Make easy small talk with new people',
  Family: 'Talk about your family',
  'Making plans': 'Suggest plans and accept or decline',
  'At the market': 'Ask prices and buy fresh produce',
  Clothes: 'Ask for sizes and colours, and try things on',
  Paying: 'Pay, ask about cards and get a receipt',
  'Telling the time': 'Ask and tell the time',
  'Your routine': 'Describe your daily routine',
  'The weather': 'Talk about the weather',
  'At the office': 'Handle everyday moments at work',
  'In class': 'Ask a teacher to repeat or slow down',
  'Talking about work': 'Say what you do and what you think of it',
}

export const lessonGoal = (lesson: Lesson) => GOALS[lesson.title] ?? lesson.title
