import type { Phrase } from '@/data/course'

/**
 * Exercise generation. Lessons are authored as phrase lists; this turns them into a varied
 * sequence (introduce → recognise → recall → listen → build). Adding a new exercise type
 * means adding a variant here and a renderer in the lesson player.
 */
export type Exercise =
  | { kind: 'intro'; key: string; phrase: Phrase }
  | { kind: 'meaning'; key: string; phrase: Phrase; options: string[]; answer: string }
  | { kind: 'recall'; key: string; phrase: Phrase; options: string[]; answer: string }
  | { kind: 'listen'; key: string; phrase: Phrase; options: string[]; answer: string }
  | { kind: 'build'; key: string; phrase: Phrase; tiles: string[]; answer: string[] }

export type ChoiceExercise = Extract<Exercise, { options: string[] }>

const shuffle = <T,>(xs: readonly T[]) => {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const uniq = <T,>(xs: T[]) => [...new Set(xs)]

/** Words for sentence building: drop stand-alone punctuation and trailing commas/periods. */
export const tokenize = (text: string) =>
  text
    .split(/\s+/)
    .map((w) => w.replace(/[.,!]+$/, '').replace(/^¿|^¡/, '').replace(/[?]$/, ''))
    .filter((w) => w && !/^[?!.,:;]+$/.test(w))

const normalize = (s: string) => s.toLocaleLowerCase().normalize('NFC')
export const sameWords = (a: string[], b: string[]) => a.length === b.length && a.every((w, i) => normalize(w) === normalize(b[i]))

function choices(correct: string, pool: string[], n = 4) {
  const distractors = shuffle(uniq(pool.filter((p) => normalize(p) !== normalize(correct)))).slice(0, n - 1)
  return shuffle([correct, ...distractors])
}

interface Options {
  /** Other phrases from the same language, used for distractors. */
  pool: Phrase[]
  audio: boolean
  /** Review sessions skip the introductions. */
  review?: boolean
}

export function buildExercises(phrases: Phrase[], { pool, audio, review }: Options): Exercise[] {
  const texts = [...phrases, ...pool].map((p) => p.text)
  const meanings = [...phrases, ...pool].map((p) => p.translation)
  const words = uniq([...phrases, ...pool].flatMap((p) => tokenize(p.text)))

  const meaning = (p: Phrase): Exercise => ({ kind: 'meaning', key: `m-${p.id}`, phrase: p, options: choices(p.translation, meanings), answer: p.translation })
  const recall = (p: Phrase): Exercise => ({ kind: 'recall', key: `r-${p.id}`, phrase: p, options: choices(p.text, texts), answer: p.text })
  const listen = (p: Phrase): Exercise =>
    audio ? { kind: 'listen', key: `l-${p.id}`, phrase: p, options: choices(p.text, texts), answer: p.text } : recall(p)
  const build = (p: Phrase): Exercise => {
    const answer = tokenize(p.text)
    if (answer.length < 2) return listen(p)
    const extra = shuffle(words.filter((w) => !answer.some((a) => normalize(a) === normalize(w)))).slice(0, Math.min(3, Math.max(2, 6 - answer.length)))
    return { kind: 'build', key: `b-${p.id}`, phrase: p, tiles: shuffle([...answer, ...extra]), answer }
  }

  if (review) {
    const kinds = [meaning, build, listen, recall]
    return shuffle(phrases).map((p, i) => kinds[i % kinds.length](p))
  }

  // Introduce two at a time, check each pair straight away, then a mixed recall round.
  const out: Exercise[] = []
  for (let i = 0; i < phrases.length; i += 2) {
    const pair = phrases.slice(i, i + 2)
    pair.forEach((p) => out.push({ kind: 'intro', key: `i-${p.id}`, phrase: p }))
    pair.forEach((p, j) => out.push(j === 0 ? meaning(p) : recall(p)))
  }
  const round = [build, listen, build, meaning]
  shuffle(phrases).forEach((p, i) => out.push(round[i % round.length](p)))
  return out
}
