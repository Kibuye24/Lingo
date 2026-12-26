# Lingo — languages, out loud

A language tutor that teaches in whole phrases and makes you say them out loud.
Built because flashcard apps move one word at a time and books can't tell you
whether your `g` is landing.

Ships with **Dutch** and **French**. Adding a third language is content, not
code — see [Adding a language](#adding-a-language).

## How you move through it

Language → level → mode. Pick Dutch or French, pick A1 or A2, then choose how
you want to work.

| Mode | Route | What it does |
| --- | --- | --- |
| **Learn** | `/[lang]/[level]/pad` | The level at a glance, then every module with its lessons in order and the module test that unlocks the next one. |
| **Lessons** | `/[lang]/les/[id]` | Whole phrases with audio, a pronunciation hint, a word-by-word gloss, and a pattern drill that turns one phrase into four. Ends in a scaffolded dialogue where you speak your own turns. |
| **Vocabulary** | `/[lang]/[level]/woorden` | Themed word sets — family, numbers, colours, food, animals, body, house, verbs. Browse them or drill them one at a time. Nouns always carry their article, because `het boek` is the unit you have to memorise, not `boek`. |
| **Grammar** | `/[lang]/[level]/grammatica` | Pronouns, present tense, de/het, word order, possessives, negation, plurals. The rules you have to be *told* — no amount of repeating phrases reveals what `hij` is. |
| **Build sentences** | `/[lang]/[level]/bouwen` | Pick a subject, a verb and an object; the app conjugates and shows which part changed. Six subjects × six verbs × six objects is 216 sentences from one screen. |
| **Sounds** | `/[lang]/klanken` | The sounds that make English speakers hard to follow. Dutch gets `g`, `ui`, `eu`, `ij/ei`, `ee`, `ee↔ie`, `w/v`, `oe/u`; French gets the uvular `r`, `u↔ou`, nasal vowels, silent endings, and liaison. |
| **Profile** | `/[lang]/profiel` | Streak, practice calendar, your languages, and the daily-reminder switch. |
| **Review** | `/[lang]/review` | Spaced repetition over everything you've practised. Intervals widen as you get it right: 1 → 3 → 7 → 16 → 35 days. |
| **Conversation** | `/[lang]/gesprek` | Free conversation with an AI tutor, or a roleplay from any lesson. Stays in the target language and corrects only what blocks understanding. |

Lessons teach phrases you can say. Vocabulary teaches the words you slot into
them. Grammar tells you the rules. The sentence builder is where those three
meet — and it's the part that turns memorised phrases into a system you can
generate from.

## How the speech works

Each direction has two paths — a hosted one that sounds and hears better, and a
built-in one that needs no key — and [`src/lib/speech.ts`](src/lib/speech.ts)
picks between them at run time:

- **Hearing it** — with `GEMINI_API_KEY` set, phrases and tutor replies are read
  by a neural voice ([`/api/tts`](src/app/api/tts/route.ts), Gemini
  text-to-speech). The learner picks one of four characters in **Settings**
  (Amara, Leo, Zuri, Theo — [`src/lib/voices.ts`](src/lib/voices.ts)). Every clip
  is kept in the browser's Cache Storage after its first play, so repeats are
  instant, free and work offline. Without a key — or whenever the call fails —
  the browser's own `speechSynthesis` reads instead, using the best device voice
  that matches the character (robotic and novelty voices are skipped). Every
  phrase has a normal-speed and a slow button; the default pace follows
  Settings → Audio speed.
- **Being heard** — the browser's `SpeechRecognition` where it works (Chrome,
  Edge, Safari tabs). Where it is missing or refuses — Firefox, the installed
  app on iPhone, some Android browsers — the same mic button records with
  `MediaRecorder`, stops when you go quiet, and sends the clip to
  [`/api/transcribe`](src/app/api/transcribe/route.ts) (Gemini, same key). Either
  way [`src/lib/scoring.ts`](src/lib/scoring.ts) aligns the transcript against
  the target with edit distance. Words come back green (landed), amber (close),
  or red (missed).

So nothing *requires* a key: in Chrome or Edge the whole app speaks and listens
with what the browser ships. The key buys natural voices everywhere and a
working microphone in browsers that have no recogniser of their own. A mic
session always ends — on a result, an error with a plain-English reason, or a
watchdog if the browser goes silent — so the button can't get stuck listening.

What it measures is **intelligibility**: did a listener tuned to that language
hear the right words? That's not the same as a phonetic score — true
pronunciation assessment (phoneme-level, with confidence per sound) is a paid
feature on Azure Speech and similar. Intelligibility is what decides whether a
conversation succeeds, so it's the right proxy, but it's worth knowing the
difference.

**Browser support:** without a key, speaking practice needs Chrome, Edge or
Safari; Firefox plays audio and runs everything else. With a key, any browser
that can record the microphone works.

## Running it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Progress is stored in `localStorage`, namespaced per
language — no account, no backend, works offline.

### Conversation mode (optional)

`/[lang]/gesprek` is the only part that needs a key:

```bash
cp .env.example .env.local
# add AI_GATEWAY_API_KEY from https://vercel.com/ai-gateway
```

Without it the app runs normally and that one page explains what's missing.

## Installable app and push reminders

Lingo is a PWA: `src/app/manifest.ts` plus the service worker in `public/sw.js`
make it installable, and pages you have opened keep working offline (unvisited
pages fall back to `public/offline.html`). The worker only registers in
production builds (`npm run build && npm start`).

Daily reminders are opt-in per device, from the account menu. They need
Supabase sign-in, because the reminder is built from the account's streak and
due phrases:

1. Run `supabase/migrations/0004_push_subscriptions.sql`.
2. `npx web-push generate-vapid-keys`, then set `NEXT_PUBLIC_VAPID_PUBLIC_KEY`,
   `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`, `SUPABASE_SERVICE_ROLE_KEY` and
   `CRON_SECRET` (see `.env.example`).
3. Schedule `GET /api/push/send` with `Authorization: Bearer $CRON_SECRET`.
   `vercel.json` runs it daily at 16:00 UTC; on a plan that allows it, an hourly
   schedule (`0 * * * *`) honours each learner's chosen hour exactly. Repeat
   runs never double-send.

A reminder goes out only if the learner hasn't practised that day. On iPhone
and iPad, push works only after the app is added to the Home Screen (iOS 16.4+).

## The lexicon pipeline

The lexicon is both the in-app dictionary and the gate that `npm run validate`
checks every lesson against. It comes from two places:

| File | Contents | Licence |
| --- | --- | --- |
| `lexicon.ts` | Hand-written. Always wins. | Original work |
| `lexicon.generated.ts` | Filled in from Wiktionary. | CC BY-SA — see [docs/ATTRIBUTION.md](docs/ATTRIBUTION.md) |

```bash
npm run lexicon:fetch nl   # once — streams the Wiktionary dump into data/
npm run lexicon:build nl   # after adding lessons — fills gaps automatically
npm run validate           # the gate
```

**Nothing heavy ships.** `lexicon:fetch` streams a ~250 MB Wiktionary extract and
keeps a ~9 MB cache in `data/` (gitignored, dev-machine only).
`lexicon:build` then selects *only* the words the curriculum actually uses —
currently **12 KB**. Users download that, never the cache. Adding a language or a
unit is a rerun of `lexicon:build`, not a new runtime dependency.

`validate` covers **everything** — lesson phrases, glosses, pattern slots,
dialogue, sound drills, vocabulary items and their plurals, grammar examples,
and every part offered by the sentence builders. It fails on a noun whose
article disagrees with the lexicon, a word missing entirely, a duplicate id, a
learner turn with no cue, or a lesson that blows its new-word budget. Run it before shipping content — it's what makes
AI-drafted lessons safe.

Two rules encoded in the pipeline, both learned the hard way:

- **Unknown gender stays blank, never guessed.** An early run read gender from
  the wrong field and labelled every neuter noun `de`. A wrong article is worse
  than a missing one, because the learner drills it.
- **Every Dutch noun ending in `-je` is neuter.** Diminutives get their own
  entry rather than inheriting the base noun's gender, so `het bonnetje` doesn't
  become `de bonnetje` via `de bon`.

## Adding a language

Everything language-specific lives under `src/content/[code]/`:

```
src/content/fr/
  lessons.ts    units + lessons
  sounds.ts     pronunciation drills
  lexicon.ts    dictionary + validator source
  index.ts      LanguageConfig — locale, articles, UI labels
```

Then add it to the registry in [`src/content/index.ts`](src/content/index.ts).
Routes, progress tracking, review scheduling, speech, and the language switcher
all pick it up automatically.

Two things are genuinely per-language and shouldn't be copied across:

- **Sound drills.** Dutch `g` and French nasals share nothing.
- **Structural grammar.** Dutch needs `de`/`het` and verb-final clauses; French
  needs gender agreement and conjugation. The *situational* spine (greetings,
  café, directions) does transfer — that part is worth reusing.

UI chrome lives in each language's `ui` block, so the interface itself is in the
language you're learning (`Lessen`/`Leçons`, `Zeg het`/`Dis-le`).

The type definitions are in [`src/lib/types.ts`](src/lib/types.ts).
