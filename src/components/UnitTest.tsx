"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  Check,
  CircleCheck,
  CircleX,
  Ear,
  Flame,
  Headphones,
  Keyboard,
  Languages,
  Link2,
  Lock,
  Mic,
  MicOff,
  PencilLine,
  Puzzle,
  RotateCcw,
  Square,
  Turtle,
  Volume2,
  X,
  type LucideIcon,
} from "lucide-react";
import Conversation from "./Conversation";
import { CIRCLE } from "./shell/TopBar";
import { cn } from "@/lib/cn";
import {
  alternativeExercise,
  buildTest,
  isCorrect,
  samePhrase,
  similarKinds,
  LISTENING_KINDS,
  SPEAK_PASS,
  type Answer,
  type BuildExercise,
  type Capabilities,
  type ChoiceExercise,
  type Exercise,
  type ExerciseKind,
  type GapExercise,
  type MatchExercise,
  type SpeakExercise,
  type TestSource,
  type TypeExercise,
} from "@/lib/exercises";
import { feedbackComplete, feedbackCorrect, feedbackTap, feedbackWrong } from "@/lib/feedback";
import { scoreAttempt } from "@/lib/scoring";
import {
  listen,
  loadVoices,
  neuralVoicesAvailable,
  recognitionSupported,
  speak,
  speechSupported,
  stopSpeaking,
  voicesFor,
  type Listener,
} from "@/lib/speech";
import { markTestPassed } from "@/lib/progress";
import { unitStateById } from "@/lib/gating";
import { useHydrated, useProgress } from "@/lib/hooks";
import type { LanguageConfig, Lesson, Phrase, Unit } from "@/lib/types";

interface Props {
  language: LanguageConfig;
  level: string;
  unitId: string;
  /** All units and lessons at this level, for gating and question-building. */
  units: Unit[];
  lessons: Lesson[];
}

/** Share of the available credit needed to pass. */
const PASS_RATIO = 0.7;
/**
 * Credit for an exercise that was missed, then answered correctly when it
 * came back. Half, not full: the second go is in an easier-to-recognise form
 * and comes minutes after seeing the answer, so counting it as a clean pass
 * would let a learner who missed most of the test still clear the pass mark.
 */
const RECOVERED_CREDIT = 0.5;

const PRAISE = ["Nice work!", "Exactly right", "Great — that’s it", "Spot on"];
const NUDGE = ["Not quite", "Not this time", "Not quite right"];

const INK_PILL =
  "press flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-[16px] font-bold text-white transition-colors hover:bg-ink-soft";
const SOFT_PILL =
  "press flex h-14 w-full items-center justify-center gap-2 rounded-full bg-soft text-[16px] font-semibold text-ink transition-colors hover:bg-soft-hover";
const TEXT_LINK = "text-[13px] font-semibold text-brand-500 hover:text-brand-600";

const KIND_LABEL: Record<ExerciseKind, { label: string; icon: LucideIcon }> = {
  listenChoose: { label: "Listen and choose", icon: Headphones },
  listenType: { label: "Listen and type", icon: Headphones },
  listenBuild: { label: "Listen and build", icon: Headphones },
  speak: { label: "Speak", icon: Mic },
  chooseMeaning: { label: "Translate", icon: Languages },
  chooseTarget: { label: "Translate", icon: Languages },
  build: { label: "Build the sentence", icon: Puzzle },
  type: { label: "Type the translation", icon: Keyboard },
  match: { label: "Match the pairs", icon: Link2 },
  gap: { label: "Fill the gap", icon: PencilLine },
};

type Status = "answering" | "correct" | "wrong";
/** How each original exercise ended up. */
type Mark = "right" | "recovered" | "missed";

interface Run {
  seed: number;
  caps: Capabilities;
  /** The original exercises, then any that came back for a second go. */
  queue: Exercise[];
  /** Number of original exercises — what the score is out of. */
  total: number;
  pos: number;
  status: Status;
  /** Keyed by the original exercise's id. */
  marks: Record<string, Mark>;
  /** Phrase ids missed on the first go, for "what to revisit". */
  missed: string[];
  /** Correct answers in a row, for the small streak cheer. */
  streak: number;
  /** What the learner entered for the exercise on screen, once checked. */
  given: Answer | null;
  /** For a failed match: the pair to show as the correction. */
  focusPhraseId?: string;
  finished: boolean;
  passed: boolean;
}

const originOf = (exercise: Exercise) => exercise.retryOf ?? exercise.id;

function tally(run: Run) {
  const marks = Object.values(run.marks);
  const right = marks.filter((m) => m === "right").length;
  const recovered = marks.filter((m) => m === "recovered").length;
  const credit = right + recovered * RECOVERED_CREDIT;
  const ratio = run.total ? credit / run.total : 0;
  return { right, recovered, credit, ratio };
}

/** `?seed=123` pins the test, so a particular one can be reproduced while developing. */
function seedFromUrl(): number | null {
  const raw = new URLSearchParams(window.location.search).get("seed");
  const seed = raw === null ? NaN : Number(raw);
  return Number.isFinite(seed) ? seed : null;
}

/**
 * A module's consolidation test: a mixed set of exercises drawn from the
 * module's phrases — listening, speaking, choosing, building, typing, matching
 * and gap-filling — plus open chat with the tutor on the same topics. The quiz
 * is the gate: passing it unlocks the next module.
 *
 * One exercise per screen. Each answer is checked on the spot, with a sound
 * and a buzz, and an exercise that was missed comes back once at the end in a
 * different form. Every attempt draws a fresh test.
 */
export default function UnitTest({ language, level, unitId, units, lessons }: Props) {
  const hydrated = useHydrated();
  const progress = useProgress();
  const [tab, setTab] = useState<"quiz" | "chat">("quiz");
  const { locale } = language;

  const gate = unitStateById(language.code, units, lessons, progress, unitId);
  const unit = gate?.state.unit;
  const unitLessons = useMemo(() => lessons.filter((l) => l.unit === unitId), [lessons, unitId]);
  const nextUnitId = gate?.nextUnit?.id;
  const testUnlocked = gate?.state.testUnlocked ?? false;
  const alreadyPassed = gate?.state.testPassed ?? false;

  // The module's phrases are what gets tested; the rest of the language
  // supplies believable wrong answers.
  const source = useMemo<TestSource>(
    () => ({
      phrases: unitLessons.flatMap((l) => l.phrases),
      pool: language.lessons.filter((l) => l.unit !== unitId).flatMap((l) => l.phrases),
      words: language.vocabSets.flatMap((set) => set.items.map((item) => ({ target: item.target, en: item.en }))),
      articles: [...language.articles, ...language.indefiniteArticles],
    }),
    [language, unitLessons, unitId]
  );
  const phraseById = useMemo(() => new Map(source.phrases.map((p) => [p.id, p])), [source]);

  // What this device can do decides which exercise types are on offer:
  // no voice for the language means no listening, no recogniser no speaking.
  const [caps, setCaps] = useState<Capabilities | null>(null);
  useEffect(() => {
    let alive = true;
    const neural = Promise.race([
      neuralVoicesAvailable(),
      new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 2000)),
    ]);
    Promise.all([loadVoices(), neural]).then(([, hasNeural]) => {
      if (!alive) return;
      setCaps({
        audio: speechSupported() && (hasNeural || voicesFor(locale).length > 0),
        speaking: recognitionSupported(),
      });
    });
    return () => {
      alive = false;
    };
  }, [locale]);

  useEffect(() => () => stopSpeaking(), []);

  const [run, setRun] = useState<Run | null>(null);
  // An already-passed module opens on its result; this flips it back to the start screen.
  const [retake, setRetake] = useState(false);
  // The answer being put together for the exercise on screen.
  const [answer, setAnswer] = useState<Answer | null>(null);
  // Which text is being read aloud, so its button can show it.
  const [playing, setPlaying] = useState<string | null>(null);

  const say = (text: string, slow = false) => {
    const key = `${slow ? "slow" : "normal"}:${text}`;
    let ended = false;
    speak(text, {
      locale,
      // Normal speed follows Settings → Audio speed; 0.4 is the turtle.
      rate: slow ? 0.4 : undefined,
      onEnd: () => {
        ended = true;
        setPlaying((current) => (current === key ? null : current));
      },
    });
    if (!ended) setPlaying(key);
  };

  /** A listening exercise reads its phrase as it appears — always from inside a tap. */
  const announce = (exercise: Exercise | undefined) => {
    if (exercise && LISTENING_KINDS.includes(exercise.kind)) say(exercise.phrase.target);
    else stopSpeaking();
  };

  const start = () => {
    if (!caps) return;
    // A fresh seed per attempt, so trying again is a different test.
    const pinned = seedFromUrl();
    const seed =
      pinned === null ? (Date.now() ^ (Math.random() * 2 ** 31)) >>> 0 : run ? run.seed + 1 : pinned;
    const queue = buildTest(source, { seed, ...caps });
    setAnswer(null);
    setRetake(true);
    setRun({
      seed,
      caps,
      queue,
      total: queue.length,
      pos: 0,
      status: "answering",
      marks: {},
      missed: [],
      streak: 0,
      given: null,
      finished: false,
      passed: false,
    });
    announce(queue[0]);
  };

  const exercise = run && !run.finished ? run.queue[run.pos] : undefined;

  /** Grade the exercise on screen. `given` is null for "I don't know". */
  const check = (given: Answer | null, focusPhraseId?: string) => {
    if (!run || !exercise || run.status !== "answering") return;
    const correct = given !== null && isCorrect(exercise, given);
    if (correct) feedbackCorrect();
    else feedbackWrong();

    const origin = originOf(exercise);
    const isRetry = !!exercise.retryOf;
    const marks = { ...run.marks };
    const queue = [...run.queue];
    let missed = run.missed;

    if (correct) {
      marks[origin] = isRetry ? "recovered" : "right";
    } else if (isRetry) {
      marks[origin] = "missed";
    } else {
      const missedId = focusPhraseId ?? exercise.phrase.id;
      missed = missed.includes(missedId) ? missed : [...missed, missedId];
      // A missed exercise comes back once, at the end, in a different form.
      const again = alternativeExercise(source, exercise, {
        seed: run.seed,
        ...run.caps,
        avoid: similarKinds(exercise.kind),
        phraseId: focusPhraseId,
        retry: true,
      });
      if (again) queue.push(again);
      else marks[origin] = "missed";
    }

    setRun({
      ...run,
      queue,
      marks,
      missed,
      given,
      focusPhraseId,
      status: correct ? "correct" : "wrong",
      streak: correct ? run.streak + 1 : 0,
    });
  };

  const next = () => {
    if (!run || run.status === "answering") return;
    setAnswer(null);
    if (run.pos + 1 < run.queue.length) {
      setRun({ ...run, pos: run.pos + 1, status: "answering", given: null, focusPhraseId: undefined });
      announce(run.queue[run.pos + 1]);
      return;
    }
    stopSpeaking();
    const passed = tally(run).ratio >= PASS_RATIO;
    if (passed) {
      markTestPassed(language.code, unitId);
      feedbackComplete();
    }
    setRun({ ...run, finished: true, passed });
  };

  /**
   * "Can't speak right now": swap this and every later speaking exercise for
   * another type, and keep speaking out of the rest of the test.
   */
  const skipSpeaking = () => {
    if (!run || run.status !== "answering") return;
    const nextCaps = { ...run.caps, speaking: false };
    let dropped = 0;
    const queue = run.queue.flatMap((item, index) => {
      if (index < run.pos || item.kind !== "speak") return [item];
      const swapped = alternativeExercise(source, item, { seed: run.seed, ...nextCaps, avoid: ["speak"] });
      if (swapped) return [swapped];
      if (!item.retryOf) dropped++;
      return [];
    });
    setAnswer(null);
    const total = run.total - dropped;
    if (run.pos >= queue.length) {
      // Nothing left to ask: finish on what has been answered so far.
      const ended = { ...run, caps: nextCaps, queue, total };
      const passed = total > 0 && tally(ended).ratio >= PASS_RATIO;
      if (passed) {
        markTestPassed(language.code, unitId);
        feedbackComplete();
      }
      setRun({ ...ended, finished: true, passed });
      return;
    }
    setRun({ ...run, caps: nextCaps, queue, total });
    announce(queue[run.pos]);
  };

  const answering = tab === "quiz" && !!exercise;
  const canCheck = !!exercise && (run?.status !== "answering" || answer !== null);
  const selfChecking = exercise?.kind === "speak" || exercise?.kind === "match";

  const primary = () => {
    if (!run || !exercise) return;
    if (run.status !== "answering") next();
    else if (answer !== null && !selfChecking) check(answer);
  };

  // Enter checks the answer, then continues. Buttons keep their own Enter —
  // except the option that is already chosen, where Enter means "that one".
  useEffect(() => {
    if (!answering) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Enter" || event.repeat || event.isComposing) return;
      const target = event.target as HTMLElement | null;
      const onControl = !!target?.closest("button, a, [role=tab]");
      if (onControl && !target?.closest("[data-chosen=true]")) return;
      event.preventDefault();
      primary();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Once an answer is checked, focus moves to Continue so Enter carries on.
  const primaryRef = useRef<HTMLButtonElement>(null);
  const status = run?.status;
  useEffect(() => {
    if (status && status !== "answering") primaryRef.current?.focus();
  }, [status]);

  const firstLessonId = unitLessons[0]?.id;
  const backTo = `/${language.code}/${level}/pad`;

  if (!unit) return null;

  const closeButton = (
    <Link href={backTo} aria-label="Leave the test" className={cn(CIRCLE, "shrink-0")}>
      <X className="size-5" />
    </Link>
  );

  if (hydrated && !testUnlocked && !alreadyPassed) {
    return (
      <div className="pb-10">
        <header className="flex items-center pt-[max(env(safe-area-inset-top),20px)] sm:pt-8">{closeButton}</header>
        <span className="mt-12 grid size-16 place-items-center rounded-full bg-soft text-muted">
          <Lock className="size-7" />
        </span>
        <p className="mt-8 text-[15px] text-muted">Module test</p>
        <h1 className="mt-1 text-[38px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[44px]">
          Not available yet
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-muted">
          Finish every lesson in this module first, then come back for the test.
        </p>
        <Link href={backTo} className={cn(INK_PILL, "mt-10")}>
          Back to lessons
        </Link>
      </div>
    );
  }

  const done = run && !run.finished ? run.pos + (run.status === "answering" ? 0 : 1) : 0;
  const barProgress = run && run.queue.length ? done / run.queue.length : 0;
  const showResult = !!run?.finished || (alreadyPassed && !retake && !run);

  return (
    <div className={cn(answering && "pb-60")}>
      <header className="flex items-center gap-4 pt-[max(env(safe-area-inset-top),20px)] sm:pt-8">
        {closeButton}
        {answering && run ? (
          <>
            <div
              role="progressbar"
              aria-label="Test progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(barProgress * 100)}
              className="h-[5px] flex-1 overflow-hidden rounded-full bg-track"
            >
              <div
                className="h-full rounded-full bg-brand-400 transition-[width] duration-500"
                style={{ width: `${Math.max(barProgress * 100, 3)}%` }}
              />
            </div>
            {run.pos < run.total ? (
              <span className="min-w-10 text-right text-[13px] text-muted tabular-nums">
                {run.pos + 1}/{run.total}
              </span>
            ) : (
              <span
                className="inline-flex min-w-10 items-center justify-end gap-1 text-[13px] text-peach-600 tabular-nums"
                aria-label={`Second go ${run.pos - run.total + 1} of ${run.queue.length - run.total}`}
              >
                <RotateCcw className="size-3.5" strokeWidth={2.2} aria-hidden />
                {run.pos - run.total + 1}/{run.queue.length - run.total}
              </span>
            )}
          </>
        ) : (
          <span className="flex-1" />
        )}
      </header>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <p className="min-w-0 truncate text-[13px] text-muted">
          {language.nameEn} · Module test · {unit.titleEn}
        </p>
        <div role="tablist" aria-label="Test mode" className="flex gap-1 rounded-full bg-soft p-1 text-[13px] font-semibold">
          {(["quiz", "chat"] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => {
                stopSpeaking();
                // Leaving the quiz unmounts the exercise, and its half-made answer with it.
                if (run?.status === "answering") setAnswer(null);
                setTab(id);
              }}
              className={cn(
                "h-8 rounded-full px-4 transition-colors",
                tab === id ? "bg-white text-ink shadow-soft" : "text-muted hover:text-ink"
              )}
            >
              {id === "quiz" ? "Quiz" : "Chat"}
            </button>
          ))}
        </div>
      </div>

      {tab === "chat" ? (
        <div className="mt-8">
          <p className="mb-4 text-[15px] leading-relaxed text-muted">
            Practise the module with the tutor — then take the quiz to unlock the next one.
          </p>
          <Conversation language={language} initialScenarioId={firstLessonId} />
        </div>
      ) : showResult ? (
        <Result
          language={language}
          unit={unit}
          run={run?.finished ? run : null}
          unlocked={alreadyPassed || !!run?.passed}
          hasNext={!!nextUnitId}
          backTo={backTo}
          phraseById={phraseById}
          playing={playing}
          onSay={say}
          onRetry={start}
          onRetake={() => setRetake(true)}
          onChat={() => setTab("chat")}
          canStart={!!caps}
        />
      ) : exercise && run ? (
        <>
          <div key={exercise.id} className="animate-rise pt-8 sm:pt-12">
            <ExerciseHeading exercise={exercise} />
            <ExerciseBody
              exercise={exercise}
              language={language}
              status={run.status}
              playing={playing}
              onSay={say}
              onAnswer={setAnswer}
              onResolve={check}
              onSkipSpeaking={skipSpeaking}
            />
          </div>

          <FeedbackBar
            exercise={exercise}
            run={run}
            language={language}
            canCheck={canCheck && (run.status !== "answering" || !selfChecking)}
            playing={playing}
            onSay={say}
            onPrimary={primary}
            primaryRef={primaryRef}
          />
        </>
      ) : run ? (
        <p className="mt-10 rounded-[24px] bg-cream p-6 text-[15px] leading-relaxed text-ink-soft">
          This module has no test questions yet.
        </p>
      ) : (
        <Intro
          language={language}
          unit={unit}
          caps={caps}
          phraseCount={source.phrases.length}
          practice={alreadyPassed}
          onStart={start}
        />
      )}
    </div>
  );
}

// ── Start screen ────────────────────────────────────────────────────────────

function Intro({
  language,
  unit,
  caps,
  phraseCount,
  practice,
  onStart,
}: {
  language: LanguageConfig;
  unit: Unit;
  caps: Capabilities | null;
  phraseCount: number;
  /** The module is already passed, so this run is for practice. */
  practice: boolean;
  onStart: () => void;
}) {
  const parts: { icon: LucideIcon; title: string; text: string; on: boolean }[] = [
    { icon: Ear, title: "Listening", text: "Hear a phrase, then choose, type or build it.", on: !!caps?.audio },
    { icon: Mic, title: "Speaking", text: "Say it out loud. You can skip these if you can’t talk right now.", on: !!caps?.speaking },
    { icon: Puzzle, title: "Building and matching", text: "Word tiles, pairs and missing words.", on: true },
    { icon: Languages, title: "Translating", text: "Both ways — by choosing and by typing.", on: true },
  ];
  return (
    <div className="pt-8 pb-10 sm:pt-12">
      <p className="text-[15px] text-muted">Module test</p>
      <h1 lang={language.locale} className="mt-2 text-[38px] leading-[1.05] font-extrabold tracking-[-0.04em] sm:text-[44px]">
        {unit.title}
      </h1>
      <p className="mt-3 text-[16px] leading-relaxed text-muted">
        {practice
          ? "You’ve passed this one already — take it again for practice. It’s a new test every time."
          : `A mixed check on the ${phraseCount} phrases of this module. Reach ${Math.round(PASS_RATIO * 100)}% to unlock the next one.`}
      </p>

      <ul className="mt-8 space-y-2.5">
        {parts
          .filter((part) => part.on)
          .map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="flex items-center gap-4 rounded-[20px] bg-cream px-5 py-4">
              <span className={cn(`tile-${(index % 6) + 1}`, "tile-bg tile-fg grid size-11 shrink-0 place-items-center rounded-full")}>
                <Icon className="size-5" strokeWidth={1.9} />
              </span>
              <span className="min-w-0">
                <span className="block text-[16px] font-bold tracking-[-0.01em]">{title}</span>
                <span className="block text-[13px] leading-snug text-muted">{text}</span>
              </span>
            </li>
          ))}
      </ul>

      {caps && !caps.audio && (
        <p className="mt-4 flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
          <Volume2 className="mt-0.5 size-4 shrink-0" />
          This device has no {language.nameEn} voice, so the test leaves out listening.
        </p>
      )}
      {caps && !caps.speaking && (
        <p className="mt-2 flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
          <MicOff className="mt-0.5 size-4 shrink-0" />
          Speech recognition isn’t available in this browser, so the test leaves out speaking.
        </p>
      )}

      <button type="button" onClick={onStart} disabled={!caps} className={cn(INK_PILL, "mt-10 disabled:bg-soft-hover disabled:text-muted")}>
        Start test
      </button>
      <p className="mt-3 text-center text-[13px] text-muted">
        Missed one? It comes back once at the end for half credit.
      </p>
    </div>
  );
}

// ── Exercises ───────────────────────────────────────────────────────────────

function ExerciseHeading({ exercise }: { exercise: Exercise }) {
  const { label, icon: Icon } = KIND_LABEL[exercise.kind];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-soft pr-3.5 pl-3 text-[13px] font-semibold text-ink-soft">
        <Icon className="size-4" strokeWidth={1.9} />
        {label}
      </span>
      {exercise.retryOf && (
        <span className="inline-flex h-8 animate-[pop_0.35s] items-center gap-1.5 rounded-full bg-peach-100 pr-3.5 pl-3 text-[13px] font-semibold text-peach-600">
          <RotateCcw className="size-3.5" strokeWidth={2.2} />
          Let’s try that one again
        </span>
      )}
    </div>
  );
}

interface BodyProps {
  exercise: Exercise;
  language: LanguageConfig;
  status: Status;
  playing: string | null;
  onSay: (text: string, slow?: boolean) => void;
  /** Report the answer in progress; null when there is nothing to check yet. */
  onAnswer: (answer: Answer | null) => void;
  /** For exercises that finish themselves (speaking, matching): grade now. */
  onResolve: (answer: Answer | null, focusPhraseId?: string) => void;
  onSkipSpeaking: () => void;
}

function ExerciseBody(props: BodyProps) {
  const { exercise } = props;
  switch (exercise.kind) {
    case "listenChoose":
    case "chooseMeaning":
    case "chooseTarget":
      return <ChoiceView {...props} exercise={exercise} />;
    case "build":
    case "listenBuild":
      return <BuildView {...props} exercise={exercise} />;
    case "type":
    case "listenType":
      return <TypeView {...props} exercise={exercise} />;
    case "speak":
      return <SpeakView {...props} exercise={exercise} />;
    case "match":
      return <MatchView {...props} exercise={exercise} />;
    case "gap":
      return <GapView {...props} exercise={exercise} />;
  }
}

const PROMPT = "mt-6 text-[15px] text-muted";
const BIG = "mt-2 text-[30px] leading-[1.12] font-extrabold tracking-[-0.035em] sm:text-[36px]";

/** The big play button of a listening exercise, with the half-speed turtle beside it. */
function ListenControls({
  text,
  playing,
  onSay,
  hint,
}: {
  text: string;
  playing: string | null;
  onSay: (text: string, slow?: boolean) => void;
  hint: string;
}) {
  const normal = playing === `normal:${text}`;
  const slow = playing === `slow:${text}`;
  return (
    <div className="mt-6 flex items-center gap-4">
      <button
        type="button"
        onClick={() => onSay(text)}
        aria-label="Play again"
        className={cn(
          "press relative grid size-20 shrink-0 place-items-center rounded-full text-white transition-colors duration-300",
          normal ? "bg-brand-500" : "bg-ink hover:bg-ink-soft"
        )}
      >
        {normal && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-brand-400/30" />}
        <Volume2 className="relative size-8" strokeWidth={1.8} />
      </button>
      <button
        type="button"
        onClick={() => onSay(text, true)}
        aria-label="Play slowly"
        className={cn(
          "press grid size-12 shrink-0 place-items-center rounded-full transition-colors",
          slow ? "bg-brand-100 text-brand-600" : "bg-soft text-ink hover:bg-soft-hover"
        )}
      >
        <Turtle className="size-5" />
      </button>
      <span className="text-[14px] leading-snug text-muted">{hint}</span>
    </div>
  );
}

/** A small round listen button for a phrase that is also shown in writing. */
function SayButton({
  text,
  playing,
  onSay,
  tone = "soft",
}: {
  text: string;
  playing: string | null;
  onSay: (text: string, slow?: boolean) => void;
  tone?: "soft" | "white";
}) {
  const active = playing === `normal:${text}`;
  return (
    <button
      type="button"
      onClick={() => onSay(text)}
      aria-label={`Listen to “${text}”`}
      className={cn(
        "press grid size-10 shrink-0 place-items-center rounded-full transition-colors",
        active ? "bg-brand-100 text-brand-600" : tone === "white" ? "bg-white text-ink shadow-soft" : "bg-soft text-ink hover:bg-soft-hover"
      )}
    >
      <Volume2 className="size-[18px]" />
    </button>
  );
}

/** One answer in a list of options: numbered while open, ticked or crossed once checked. */
function OptionButton({
  index,
  label,
  lang,
  chosen,
  locked,
  isAnswer,
  onChoose,
  compact,
}: {
  index: number;
  label: string;
  lang?: string;
  chosen: boolean;
  locked: boolean;
  isAnswer: boolean;
  onChoose: () => void;
  compact?: boolean;
}) {
  const right = locked && isAnswer;
  const wrong = locked && chosen && !isAnswer;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={chosen}
      data-chosen={chosen}
      disabled={locked}
      onClick={onChoose}
      lang={lang}
      className={cn(
        "press flex items-center gap-3.5 rounded-[18px] px-4 py-3 text-left font-medium transition-colors",
        compact ? "min-h-[56px] text-[17px]" : "min-h-[60px] text-[16px]",
        !locked && (chosen ? "bg-brand-50 ring-2 ring-brand-400" : "bg-soft hover:bg-soft-hover"),
        right && "bg-good-soft ring-2 ring-good/50",
        wrong && "animate-[shake_0.4s] bg-bad-soft ring-2 ring-bad/40",
        locked && !right && !wrong && "bg-soft opacity-45"
      )}
    >
      <span
        className={cn(
          "grid size-8 shrink-0 place-items-center rounded-full text-[13px] font-semibold",
          right ? "bg-good text-white" : wrong ? "bg-bad text-white" : chosen ? "bg-brand-500 text-white" : "bg-white text-muted"
        )}
      >
        {right ? (
          <Check className="size-4" strokeWidth={3} aria-label="Correct answer" />
        ) : wrong ? (
          <X className="size-4" strokeWidth={3} aria-label="Your answer — wrong" />
        ) : (
          index + 1
        )}
      </span>
      <span className="min-w-0 flex-1">{label}</span>
    </button>
  );
}

/** Keys 1–4 pick an option, unless the learner is typing somewhere. */
function useNumberKeys(count: number, enabled: boolean, onPick: (index: number) => void) {
  useEffect(() => {
    if (!enabled) return;
    const onKey = (event: KeyboardEvent) => {
      const index = Number(event.key) - 1;
      if (!Number.isInteger(index) || index < 0 || index >= count) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if ((event.target as HTMLElement | null)?.closest("input, textarea")) return;
      onPick(index);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
}

function ChoiceView({ exercise, language, status, playing, onSay, onAnswer }: BodyProps & { exercise: ChoiceExercise }) {
  const [choice, setChoice] = useState<string | null>(null);
  const locked = status !== "answering";
  const { phrase } = exercise;

  const choose = (value: string) => {
    feedbackTap();
    setChoice(value);
    onAnswer({ type: "choice", value });
  };
  useNumberKeys(exercise.options.length, !locked, (index) => choose(exercise.options[index]));

  return (
    <>
      {exercise.kind === "listenChoose" ? (
        <>
          <p className={PROMPT}>What does it mean?</p>
          <ListenControls text={phrase.target} playing={playing} onSay={onSay} hint="Listen, then choose the meaning" />
        </>
      ) : exercise.kind === "chooseMeaning" ? (
        <>
          <p className={PROMPT}>What does this mean?</p>
          <div className="flex items-start gap-4">
            <h1 lang={language.locale} className={cn(BIG, "min-w-0 flex-1")}>
              {phrase.target}
            </h1>
            <span className="mt-2">
              <SayButton text={phrase.target} playing={playing} onSay={onSay} />
            </span>
          </div>
        </>
      ) : (
        <>
          <p className={PROMPT}>How would you say this in {language.nameEn}?</p>
          <h1 className={BIG}>“{phrase.en}”</h1>
        </>
      )}

      <div role="radiogroup" aria-label="Answers" className="mt-8 grid gap-2.5">
        {exercise.options.map((option, index) => (
          <OptionButton
            key={option}
            index={index}
            label={option}
            lang={exercise.optionsIn === "target" ? language.locale : undefined}
            chosen={choice === option}
            locked={locked}
            isAnswer={option === exercise.answer}
            onChoose={() => choose(option)}
          />
        ))}
      </div>
    </>
  );
}

function BuildView({ exercise, language, status, playing, onSay, onAnswer }: BodyProps & { exercise: BuildExercise }) {
  // Tile indices, in the order they were placed.
  const [built, setBuilt] = useState<number[]>([]);
  const locked = status !== "answering";

  const update = (next: number[]) => {
    feedbackTap();
    setBuilt(next);
    onAnswer(next.length ? { type: "tiles", value: next.map((i) => exercise.tiles[i]) } : null);
  };

  return (
    <>
      {exercise.kind === "listenBuild" ? (
        <>
          <p className={PROMPT}>Build what you hear</p>
          <ListenControls text={exercise.phrase.target} playing={playing} onSay={onSay} hint="Listen, then put the words in order" />
        </>
      ) : (
        <>
          <p className={PROMPT}>Build this in {language.nameEn}</p>
          <h1 className={BIG}>“{exercise.phrase.en}”</h1>
        </>
      )}

      <div
        role="group"
        aria-label="Your answer"
        className={cn(
          "mt-8 flex min-h-[116px] flex-wrap content-start gap-2 rounded-[22px] p-3.5 transition-colors",
          status === "correct"
            ? "bg-good-soft ring-2 ring-good/50"
            : status === "wrong"
              ? "animate-[shake_0.4s] bg-bad-soft ring-2 ring-bad/40"
              : "bg-soft"
        )}
      >
        {built.length === 0 && <span className="m-auto text-[14px] text-muted">Tap the words below, in order</span>}
        {built.map((tile, position) => (
          <button
            key={tile}
            type="button"
            disabled={locked}
            onClick={() => update(built.filter((_, i) => i !== position))}
            aria-label={`Remove “${exercise.tiles[tile]}”`}
            lang={language.locale}
            className="press animate-[pop_0.25s] rounded-[14px] bg-white px-4 py-2.5 text-[16px] font-semibold shadow-soft"
          >
            {exercise.tiles[tile]}
          </button>
        ))}
      </div>

      <div role="group" aria-label="Word bank" className="mt-7 flex flex-wrap justify-center gap-2">
        {exercise.tiles.map((word, tile) => {
          const used = built.includes(tile);
          return (
            <button
              key={tile}
              type="button"
              disabled={used || locked}
              aria-hidden={used}
              onClick={() => update([...built, tile])}
              lang={language.locale}
              className={cn(
                "press rounded-[14px] px-4 py-2.5 text-[16px] font-semibold transition-colors",
                used ? "bg-soft text-transparent" : "bg-white text-ink ring-1 ring-line hover:ring-brand-300"
              )}
            >
              {word}
            </button>
          );
        })}
      </div>
    </>
  );
}

function TypeView({ exercise, language, status, playing, onSay, onAnswer, onResolve }: BodyProps & { exercise: TypeExercise }) {
  const [text, setText] = useState("");
  const locked = status !== "answering";
  const dictation = exercise.kind === "listenType";

  return (
    <>
      {dictation ? (
        <>
          <p className={PROMPT}>Type what you hear</p>
          <ListenControls text={exercise.answer} playing={playing} onSay={onSay} hint={`Listen, then write it in ${language.nameEn}`} />
        </>
      ) : (
        <>
          <p className={PROMPT}>How would you say this in {language.nameEn}?</p>
          <h1 className={BIG}>“{exercise.phrase.en}”</h1>
        </>
      )}

      <input
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onAnswer(e.target.value.trim() ? { type: "text", value: e.target.value } : null);
        }}
        readOnly={locked}
        autoFocus
        autoCapitalize="none"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="done"
        lang={language.locale}
        aria-label={dictation ? `What you heard, in ${language.nameEn}` : `“${exercise.phrase.en}” in ${language.nameEn}`}
        placeholder={`Type it in ${language.nameEn}`}
        className={cn(
          "mt-8 h-16 w-full rounded-[18px] px-5 font-display text-[18px] font-bold tracking-[-0.02em] outline-none transition-colors placeholder:font-sans placeholder:text-[16px] placeholder:font-normal placeholder:tracking-normal placeholder:text-muted",
          status === "answering" && "bg-soft focus:bg-brand-50 focus:ring-2 focus:ring-brand-400",
          status === "correct" && "bg-good-soft ring-2 ring-good/50",
          status === "wrong" && "animate-[shake_0.4s] bg-bad-soft ring-2 ring-bad/40"
        )}
      />

      <div className="mt-4 flex items-start justify-between gap-4">
        <p className="text-[13px] leading-relaxed text-muted">
          {dictation ? "Accents, capitals and punctuation don’t matter." : "Close answers count — this checks understanding, not spelling."}
        </p>
        {!locked && (
          <button type="button" onClick={() => onResolve(null)} className={cn(TEXT_LINK, "shrink-0")}>
            I don’t know
          </button>
        )}
      </div>
    </>
  );
}

const BARS = [30, 55, 80, 45, 95, 60, 35, 70, 50, 85, 40, 65];

/**
 * "Say this in <language>". The first attempt that isn't understood gets one
 * more go — recognisers mishear — and the answer stays hidden in between.
 */
function SpeakView({ exercise, language, status, onResolve, onSkipSpeaking }: BodyProps & { exercise: SpeakExercise }) {
  const [state, setState] = useState<"idle" | "listening" | "processing">("idle");
  const [partial, setPartial] = useState("");
  const [heard, setHeard] = useState<{ text: string; score: number } | null>(null);
  const [tries, setTries] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const listener = useRef<Listener | null>(null);
  const locked = status !== "answering";

  useEffect(() => () => listener.current?.cancel(), []);

  const startListening = () => {
    setError(null);
    setPartial("");
    setState("listening");
    listener.current = listen({
      locale: language.locale,
      onPartial: setPartial,
      onProcessing: () => setState("processing"),
      onFinal: (text) => {
        setState("idle");
        setPartial("");
        if (!text) {
          setError("Didn’t catch anything — tap the mic and try again.");
          return;
        }
        const score = scoreAttempt(exercise.answer, text).score;
        setHeard({ text, score });
        if (score >= SPEAK_PASS || tries >= 1) {
          onResolve({ type: "speech", score });
        } else {
          feedbackTap();
          setTries(tries + 1);
        }
      },
      onError: (message) => {
        setState("idle");
        setError(message);
      },
    });
  };

  const stopListening = () => listener.current?.stop();
  const listening = state === "listening";
  const processing = state === "processing";

  return (
    <>
      <p className={PROMPT}>Say this in {language.nameEn}</p>
      <h1 className={BIG}>“{exercise.phrase.en}”</h1>

      <div className="mt-10 flex flex-col items-center">
        <button
          type="button"
          onClick={listening ? stopListening : startListening}
          disabled={locked || processing}
          aria-pressed={listening}
          aria-label={listening ? "Stop listening" : "Start speaking"}
          className={cn(
            "press relative grid size-20 place-items-center rounded-full text-white transition-colors duration-300 disabled:opacity-40",
            listening ? "bg-brand-500" : "bg-ink shadow-[0_18px_40px_-16px_rgb(23_25_35/0.7)] hover:bg-ink-soft"
          )}
        >
          {listening && (
            <>
              <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-brand-400/35" />
              <span aria-hidden className="absolute -inset-3 animate-ping rounded-full bg-brand-300/20 [animation-delay:0.4s]" />
            </>
          )}
          {listening ? <Square className="relative size-6 fill-current" /> : <Mic className="relative size-8" strokeWidth={1.8} />}
        </button>

        <span className="mt-4 flex h-6 items-center gap-[3px]" aria-live="polite">
          {listening ? (
            <>
              <span className="sr-only">Listening…</span>
              {BARS.map((height, i) => (
                <span
                  key={i}
                  aria-hidden
                  className="w-[3px] animate-[eq_0.8s_ease-in-out_infinite] rounded-full bg-brand-500"
                  style={{ height: `${height}%`, animationDelay: `${i * 0.07}s` }}
                />
              ))}
            </>
          ) : (
            <span className="text-[14px] font-semibold text-ink">
              {processing ? "Working out what you said…" : locked ? "Done" : tries ? "One more try" : "Tap and say it out loud"}
            </span>
          )}
        </span>

        {partial && (
          <p lang={language.locale} className="mt-3 text-center text-[15px] text-muted italic">
            “{partial}”
          </p>
        )}

        {heard && !partial && !listening && (
          <p className="mt-3 max-w-[36ch] animate-rise text-center text-[14px] leading-relaxed text-ink-soft">
            Heard{" "}
            <span lang={language.locale} className="font-semibold text-ink">
              “{heard.text}”
            </span>
            {!locked && " — that’s not quite it. Have another go."}
          </p>
        )}

        {error && <p className="mt-4 rounded-[16px] bg-bad-soft px-4 py-3 text-center text-[14px] text-bad">{error}</p>}
      </div>

      {!locked && (
        <div className="mt-8 flex flex-col items-center gap-2.5">
          <button
            type="button"
            onClick={onSkipSpeaking}
            className="press inline-flex h-10 items-center gap-2 rounded-full bg-soft px-4 text-[13px] font-semibold text-ink hover:bg-soft-hover"
          >
            <MicOff className="size-4" strokeWidth={1.9} />
            Can’t speak right now
          </button>
          <button type="button" onClick={() => onResolve(null)} className={TEXT_LINK}>
            I don’t know
          </button>
        </div>
      )}
    </>
  );
}

function MatchView({ exercise, language, status, onResolve }: BodyProps & { exercise: MatchExercise }) {
  const [pickedTarget, setPickedTarget] = useState<string | null>(null);
  const [pickedMeaning, setPickedMeaning] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [mismatches, setMismatches] = useState(0);
  // The two tiles of the last wrong pairing, shaken until their animation ends.
  const [wrong, setWrong] = useState<{ target: string; meaning: string } | null>(null);
  const [firstMiss, setFirstMiss] = useState<string | undefined>();
  const locked = status !== "answering";
  const byKey = new Map(exercise.pairs.map((pair) => [pair.key, pair]));

  const pick = (side: "target" | "meaning", key: string) => {
    const target = side === "target" ? key : pickedTarget;
    const meaning = side === "meaning" ? key : pickedMeaning;
    setWrong(null);
    if (!target || !meaning) {
      feedbackTap();
      setPickedTarget(target);
      setPickedMeaning(meaning);
      return;
    }
    setPickedTarget(null);
    setPickedMeaning(null);
    if (target === meaning) {
      feedbackTap();
      const all = [...matched, target];
      setMatched(all);
      if (all.length === exercise.pairs.length) onResolve({ type: "match", mismatches }, firstMiss);
      return;
    }
    feedbackWrong();
    setWrong({ target, meaning });
    setMismatches(mismatches + 1);
    if (!firstMiss) setFirstMiss(byKey.get(target)?.phraseId);
  };

  const tile = (side: "target" | "meaning", key: string) => {
    const pair = byKey.get(key);
    if (!pair) return null;
    const isMatched = matched.includes(key);
    const isPicked = (side === "target" ? pickedTarget : pickedMeaning) === key;
    const isWrong = wrong?.[side] === key;
    return (
      <button
        key={key}
        type="button"
        disabled={locked || isMatched}
        aria-pressed={isPicked}
        onClick={() => pick(side, key)}
        onAnimationEnd={() => isWrong && setWrong(null)}
        lang={side === "target" ? language.locale : undefined}
        className={cn(
          // Fixed height, so the two columns stay in rows whatever wraps.
          "press flex h-[64px] w-full items-center gap-2 rounded-[18px] px-3.5 text-left text-[15px] leading-[1.25] transition-colors",
          side === "target" ? "font-display font-bold tracking-[-0.02em]" : "font-medium",
          isMatched
            ? "bg-good-soft text-good"
            : isWrong
              ? "animate-[shake_0.4s] bg-bad-soft ring-2 ring-bad/40"
              : isPicked
                ? "bg-brand-50 ring-2 ring-brand-400"
                : "bg-soft hover:bg-soft-hover"
        )}
      >
        <span className="min-w-0 flex-1 break-words">{side === "target" ? pair.target : pair.en}</span>
        {isMatched && <Check className="size-4 shrink-0" strokeWidth={3} aria-label="Matched" />}
        {isWrong && <X className="size-4 shrink-0 text-bad" strokeWidth={3} aria-label="Not a pair" />}
      </button>
    );
  };

  return (
    <>
      <p className={PROMPT}>Tap a {language.nameEn} phrase, then its meaning</p>
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <div role="group" aria-label={language.nameEn} className="space-y-2.5">
          {exercise.targetOrder.map((key) => tile("target", key))}
        </div>
        <div role="group" aria-label="English" className="space-y-2.5">
          {exercise.meaningOrder.map((key) => tile("meaning", key))}
        </div>
      </div>
      <p className="mt-4 text-[13px] text-muted" aria-live="polite">
        {matched.length}/{exercise.pairs.length} matched
        {mismatches > 0 && ` · ${mismatches} mix-up${mismatches === 1 ? "" : "s"} (one is allowed)`}
      </p>
    </>
  );
}

function GapView({ exercise, language, status, onAnswer }: BodyProps & { exercise: GapExercise }) {
  const [choice, setChoice] = useState<string | null>(null);
  const locked = status !== "answering";
  const shown = locked ? exercise.answer : choice;

  const choose = (value: string) => {
    feedbackTap();
    setChoice(value);
    onAnswer({ type: "choice", value });
  };
  useNumberKeys(exercise.options.length, !locked, (index) => choose(exercise.options[index]));

  return (
    <>
      <p className={PROMPT}>Choose the missing word</p>
      <h1 lang={language.locale} className={cn(BIG, "leading-[1.35]")}>
        {exercise.before}
        <span
          className={cn(
            "inline-block min-w-[3.2ch] rounded-[10px] border-b-[3px] px-2 text-center align-baseline transition-colors",
            // Once checked the slot holds the right word, whatever was chosen.
            locked
              ? "border-good bg-good-soft text-good"
              : shown
                  ? "border-brand-400 bg-brand-50 text-brand-600"
                  : "border-ghost bg-soft"
          )}
        >
          {shown ?? <span aria-label="blank">&nbsp;</span>}
        </span>
        {exercise.after}
      </h1>
      <p className="mt-3 text-[16px] text-muted">“{exercise.phrase.en}”</p>

      <div role="radiogroup" aria-label="Missing word" className="mt-8 grid grid-cols-2 gap-2.5">
        {exercise.options.map((option, index) => (
          <OptionButton
            key={option}
            index={index}
            label={option}
            lang={language.locale}
            chosen={choice === option}
            locked={locked}
            isAnswer={option === exercise.answer}
            onChoose={() => choose(option)}
            compact
          />
        ))}
      </div>
    </>
  );
}

// ── Check / Continue, with the verdict ──────────────────────────────────────

function FeedbackBar({
  exercise,
  run,
  language,
  canCheck,
  playing,
  onSay,
  onPrimary,
  primaryRef,
}: {
  exercise: Exercise;
  run: Run;
  language: LanguageConfig;
  canCheck: boolean;
  playing: string | null;
  onSay: (text: string, slow?: boolean) => void;
  onPrimary: () => void;
  primaryRef: RefObject<HTMLButtonElement | null>;
}) {
  const { status } = run;
  const ok = status === "correct";
  const last = run.pos + 1 >= run.queue.length;

  // What to show as "the answer": for a failed match, the pair that was mixed up.
  const focus = exercise.kind === "match" ? exercise.pairs.find((p) => p.phraseId === run.focusPhraseId) : undefined;
  const shownTarget = focus?.target ?? exercise.phrase.target;
  const shownMeaning = focus?.en ?? exercise.phrase.en;

  let title = ok ? PRAISE[run.pos % PRAISE.length] : NUDGE[run.pos % NUDGE.length];
  if (ok && run.streak >= 3) title = `${run.streak} in a row!`;
  // A typed answer can pass with a slip in it — say so, and show the exact spelling.
  const slip =
    ok && run.given?.type === "text" && !samePhrase(run.given.value, exercise.phrase.target)
      ? "Nearly perfect — here’s the exact spelling."
      : null;

  let note: ReactNode = null;
  if (status !== "answering") {
    if (exercise.kind === "match") {
      note = ok ? (
        "Every pair matched."
      ) : (
        <>
          Too many mix-ups. Remember{" "}
          <span lang={language.locale} className="font-semibold">
            {shownTarget}
          </span>{" "}
          — “{shownMeaning}”.
        </>
      );
    } else {
      note = (
        <>
          {slip && <span className="block">{slip}</span>}
          {!ok && "The answer is "}
          <span lang={language.locale} className="font-semibold">
            {shownTarget}
          </span>{" "}
          — “{shownMeaning}”
          {!ok && !exercise.retryOf && <span className="text-muted"> We’ll come back to it.</span>}
        </>
      );
    }
  }

  const selfChecking = exercise.kind === "speak" || exercise.kind === "match";
  const label =
    status !== "answering"
      ? last
        ? "See result"
        : "Continue"
      : exercise.kind === "speak"
        ? "Speak to answer"
        : exercise.kind === "match"
          ? "Match every pair"
          : "Check";

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 pb-[max(env(safe-area-inset-bottom),20px)] transition-colors duration-300",
        status === "answering" ? "bg-white/90 backdrop-blur" : ok ? "bg-good-soft" : "bg-bad-soft"
      )}
    >
      <div className="mx-auto flex max-w-[720px] flex-col gap-4 px-6 pt-5 sm:px-8">
        {status !== "answering" && (
          <div aria-live="polite" className="flex animate-rise gap-3">
            {ok ? (
              run.streak >= 3 ? (
                <Flame className="mt-0.5 size-6 shrink-0 text-good" />
              ) : (
                <CircleCheck className="mt-0.5 size-6 shrink-0 text-good" />
              )
            ) : (
              <CircleX className="mt-0.5 size-6 shrink-0 text-bad" />
            )}
            <div className="min-w-0 flex-1">
              <p className={cn("text-[17px] font-bold", ok ? "text-good" : "text-bad")}>
                <span className="sr-only">{ok ? "Correct. " : "Wrong. "}</span>
                {title}
              </p>
              <p className="mt-0.5 text-[14px] leading-snug text-ink-soft">{note}</p>
            </div>
            {(exercise.kind !== "match" || !ok) && (
              <SayButton text={shownTarget} playing={playing} onSay={onSay} tone="white" />
            )}
          </div>
        )}
        <button
          ref={primaryRef}
          type="button"
          disabled={!canCheck}
          aria-disabled={!canCheck}
          onClick={onPrimary}
          className={cn(
            "press h-14 w-full rounded-full bg-ink text-[16px] font-bold text-white transition-colors hover:bg-ink-soft disabled:bg-soft-hover disabled:text-muted",
            status === "answering" && selfChecking && "disabled:bg-transparent"
          )}
        >
          {label}
        </button>
      </div>
    </div>
  );
}

// ── Result ──────────────────────────────────────────────────────────────────

function Result({
  language,
  unit,
  run,
  unlocked,
  hasNext,
  backTo,
  phraseById,
  playing,
  onSay,
  onRetry,
  onRetake,
  onChat,
  canStart,
}: {
  language: LanguageConfig;
  unit: Unit;
  /** The attempt just finished; null when showing a pass from an earlier visit. */
  run: Run | null;
  /** The module's test is passed — now or before. */
  unlocked: boolean;
  hasNext: boolean;
  backTo: string;
  phraseById: Map<string, Phrase>;
  playing: string | null;
  onSay: (text: string, slow?: boolean) => void;
  onRetry: () => void;
  onRetake: () => void;
  onChat: () => void;
  canStart: boolean;
}) {
  const passedNow = run ? run.passed : true;
  const score = run ? tally(run) : null;
  const needed = run ? Math.ceil(run.total * PASS_RATIO) : 0;

  // Phrases missed on the first go, and whether the second go rescued them.
  const revisit = run
    ? run.missed.flatMap((id) => {
        const phrase = phraseById.get(id);
        if (!phrase) return [];
        const exercises = run.queue.filter((e) => e.retryOf && e.phrase.id === id);
        const recovered = exercises.length > 0 && exercises.every((e) => run.marks[originOf(e)] === "recovered");
        return [{ phrase, recovered }];
      })
    : [];

  return (
    <div className="pt-10 pb-10 sm:pt-14">
      <span
        className={cn(
          "grid size-16 animate-[pop_0.5s] place-items-center rounded-full",
          passedNow ? "bg-brand-500 text-white" : "bg-peach-100 text-peach-600"
        )}
      >
        {passedNow ? <Check className="size-8" strokeWidth={2.6} /> : <RotateCcw className="size-7" />}
      </span>
      <p className="mt-8 text-[15px] text-muted">{passedNow ? "Module test passed" : "Not quite there yet"}</p>
      <h1 lang={language.locale} className="mt-1 text-[38px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[44px]">
        {unit.title}
      </h1>
      <p className="mt-2 text-[16px] leading-relaxed text-muted">
        {passedNow
          ? hasNext
            ? "The next module is unlocked. Keep going!"
            : "That’s the last module at this level — nice work."
          : unlocked
            ? "This one was for practice — the module stays passed. Try again for a new set of questions."
            : `You need ${needed} of ${run?.total ?? 0} to pass. Try again — it’ll be a different test.`}
      </p>

      {run && score && (
        <>
          {/* Stats — big numbers, no boxes */}
          <dl className="mt-10 grid grid-cols-3 gap-6">
            {[
              { k: "Score", v: `${Math.round(score.ratio * 100)}%` },
              { k: "First try", v: `${score.right}/${run.total}` },
              { k: "Pass mark", v: `${Math.round(PASS_RATIO * 100)}%` },
            ].map(({ k, v }) => (
              <div key={k} className="flex flex-col-reverse">
                <dt className="mt-1.5 text-[13px] text-muted">{k}</dt>
                <dd className="font-display text-[34px] leading-none font-extrabold tracking-[-0.04em]">{v}</dd>
              </div>
            ))}
          </dl>
          {score.recovered > 0 && (
            <p className="mt-4 text-[13px] leading-relaxed text-muted">
              {score.recovered} answered right on the second go — those count for half.
            </p>
          )}

          <section className="mt-12">
            <h2 className="mb-5 text-[20px] font-bold tracking-[-0.02em]">
              {revisit.length ? "Worth another look" : "Nothing to revisit"}
            </h2>
            {revisit.length ? (
              <ul className="space-y-3">
                {revisit.map(({ phrase, recovered }) => (
                  <li key={phrase.id} className="flex items-center gap-4 rounded-[20px] bg-cream px-5 py-4">
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full",
                        recovered ? "bg-brand-100 text-brand-600" : "bg-peach-100 text-peach-600"
                      )}
                    >
                      {recovered ? (
                        <RotateCcw className="size-4" strokeWidth={2.6} aria-hidden />
                      ) : (
                        <X className="size-4" strokeWidth={3} aria-hidden />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span lang={language.locale} className="block font-display text-[17px] font-bold tracking-[-0.02em]">
                        {phrase.target}
                      </span>
                      <span className="block text-[13px] text-muted">{phrase.en}</span>
                      <span className={cn("mt-0.5 block text-[13px]", recovered ? "text-brand-600" : "text-peach-600")}>
                        {recovered ? "Got it on the second go" : "Missed"}
                      </span>
                    </span>
                    <SayButton text={phrase.target} playing={playing} onSay={onSay} tone="white" />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-[20px] bg-cream px-5 py-4 text-[15px] leading-relaxed text-ink-soft">
                Every answer was right the first time.
              </p>
            )}
          </section>
        </>
      )}

      <div className="mt-12 space-y-2.5">
        {passedNow ? (
          <>
            <Link href={backTo} className={INK_PILL}>
              Back to lessons
            </Link>
            <button type="button" onClick={onChat} className={SOFT_PILL}>
              Practise with the tutor
            </button>
            <button
              type="button"
              onClick={run ? onRetry : onRetake}
              disabled={!!run && !canStart}
              className="press flex h-12 w-full items-center justify-center gap-2 text-[15px] font-semibold text-brand-500 hover:text-brand-600"
            >
              <RotateCcw className="size-4" /> Take a new test
            </button>
          </>
        ) : (
          <>
            <button type="button" onClick={onRetry} disabled={!canStart} className={INK_PILL}>
              Try again
            </button>
            <Link href={backTo} className={SOFT_PILL}>
              Back to lessons
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
