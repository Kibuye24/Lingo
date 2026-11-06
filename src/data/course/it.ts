import type { RawCourse } from './types'

export const it: RawCourse = {
  basics: [
    ['Hello & goodbye', 'Vocabulary', [
      ['Ciao', 'Hi / Bye', 'Informal — works for both hello and goodbye.'],
      ['Buongiorno', 'Good morning'],
      ['Arrivederci', 'Goodbye'],
      ['A presto', 'See you soon'],
    ]],
    ['Polite essentials', 'Phrases', [
      ['Per favore', 'Please'],
      ['Grazie mille', 'Thanks a lot'],
      ['Prego', 'You’re welcome'],
      ['Mi scusi', 'Excuse me'],
    ]],
    ['Introducing yourself', 'Phrases', [
      ['Mi chiamo Luca', 'My name is Luca'],
      ['Come ti chiami?', 'What’s your name?'],
      ['Piacere', 'Nice to meet you'],
      ['Sono del Canada', 'I’m from Canada'],
    ]],
  ],
  travel: [
    ['At the station', 'Phrases', [
      ['Un biglietto per Roma, per favore', 'A ticket to Rome, please'],
      ['A che ora parte il treno?', 'What time does the train leave?'],
      ['Quale binario?', 'Which platform?'],
      ['Andata e ritorno', 'Return'],
    ]],
    ['Asking directions', 'Phrases', [
      ['Dov’è la metro?', 'Where is the metro?'],
      ['È lontano?', 'Is it far?'],
      ['Giri a sinistra', 'Turn left'],
      ['Vada dritto', 'Go straight ahead'],
    ]],
    ['At the hotel', 'Conversation', [
      ['Ho una prenotazione', 'I have a reservation'],
      ['Per due notti', 'For two nights'],
      ['La colazione è inclusa?', 'Is breakfast included?'],
      ['La chiave, per favore', 'The key, please'],
    ]],
  ],
  food: [
    ['Al bar', 'Phrases', [
      ['Un caffè, per favore', 'An espresso, please'],
      ['Un cornetto', 'A croissant'],
      ['Al banco', 'At the counter', 'Standing at the bar is cheaper than sitting down.'],
      ['Quanto costa?', 'How much is it?'],
    ]],
    ['At the restaurant', 'Conversation', [
      ['Un tavolo per due', 'A table for two'],
      ['Il menù, per favore', 'The menu, please'],
      ['Prendo la pasta', 'I’ll have the pasta'],
      ['Il conto, per favore', 'The bill, please'],
    ]],
  ],
}
