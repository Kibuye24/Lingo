"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, MessageCircle, Play, X } from "lucide-react";
import AudioButton from "./AudioButton";
import Photo from "./Photo";
import PhraseStep from "./PhraseStep";
import SpeakCheck from "./SpeakCheck";
import { cn } from "@/lib/cn";
import { unitPhoto } from "@/content/art";
import type { LanguageConfig, Lesson } from "@/lib/types";
import { markLessonComplete, recordAttempt } from "@/lib/progress";
import { feedbackComplete, feedbackCorrect, feedbackWrong } from "@/lib/feedback";
import { getSettings } from "@/lib/settings";
import { speak } from "@/lib/speech";

type Stage =
  | { kind: "intro" }
  | { kind: "phrase"; index: number }
  | { kind: "dialogue" }
  | { kind: "done" };

interface Props {
  language: LanguageConfig;
  lesson: Lesson;
}

/** Sound and buzz for a spoken attempt: 65 is a pass, as in the review schedule. */
function scoredFeedback(score: number) {
  if (score >= 65) feedbackCorrect();
  else feedbackWrong();
}

/** Behind the intro photograph until it arrives, dark enough to carry white text on its own. */
const INTRO_TINT = "bg-[linear-gradient(135deg,#b9a6cf_0%,#7d6b8c_55%,#5c4e6a_100%)]";

const ROUND = "press grid size-11 shrink-0 place-items-center rounded-full bg-soft text-ink hover:bg-soft-hover";
const PRIMARY =
  "press flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-[16px] font-bold text-white transition-colors hover:bg-ink-soft";
const SECONDARY =
  "press flex h-14 w-full items-center justify-center gap-2 rounded-full bg-soft text-[16px] font-semibold text-ink transition-colors hover:bg-soft-hover";

/**
 * Full-screen frame for the lesson and review players, which run on immersive
 * routes (no app header or nav): fills the viewport so the action bar rests
 * at the bottom even when the step is short.
 */
export function PlayerFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[calc(100dvh-max(env(safe-area-inset-bottom),24px))] flex-col">{children}</div>
  );
}

/** Top row of a player: close button, thin progress bar, "3/12" counter. */
export function PlayerTop({
  closeHref,
  closeLabel,
  value,
  current,
  total,
}: {
  closeHref: string;
  closeLabel: string;
  /** Progress, 0–1. */
  value: number;
  current: number;
  total: number;
}) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <header className="flex items-center gap-4 pt-[max(env(safe-area-inset-top),20px)] sm:pt-8">
      <Link href={closeHref} aria-label={closeLabel} className={ROUND}>
        <X className="size-5" />
      </Link>
      <div
        role="progressbar"
        aria-label="Progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        className="h-[5px] flex-1 overflow-hidden rounded-full bg-track"
      >
        <div
          className="h-full rounded-full bg-brand-400 transition-[width] duration-500 ease-[var(--ease-out-soft)]"
          style={{ width: `${Math.max(pct, 3)}%` }}
        />
      </div>
      <span className="min-w-10 text-right text-[13px] text-muted tabular-nums">
        {current}/{total}
      </span>
    </header>
  );
}

/** Action bar pinned to the bottom of a player, over a white fade. */
export function PlayerBar({ children }: { children: ReactNode }) {
  return (
    <div className="sticky bottom-0 z-20 -mx-6 flex items-center gap-3 bg-linear-to-t from-white from-75% to-white/0 px-6 pt-8 pb-3 sm:-mx-8 sm:px-8">
      {children}
    </div>
  );
}

/**
 * The lesson player. One focused thing per screen: an overview, each phrase
 * in turn, the scripted dialogue, then a summary. Finishing the dialogue
 * marks the lesson complete; every spoken attempt is recorded for review.
 */
export default function LessonRunner({ language, lesson }: Props) {
  const [stage, setStage] = useState<Stage>({ kind: "intro" });
  // Scores from this sitting only, for the average on the summary screen.
  const [scores, setScores] = useState<number[]>([]);
  const { code, locale } = language;
  const pathHref = `/${code}/${lesson.level.toLowerCase()}/pad`;
  const unit = language.units.find((candidate) => candidate.id === lesson.unit);

  const steps = useMemo(
    () => lesson.phrases.length + 2, // phrases + dialogue + done
    [lesson.phrases.length]
  );
  const stepIndex =
    stage.kind === "intro"
      ? 0
      : stage.kind === "phrase"
        ? stage.index + 1
        : stage.kind === "dialogue"
          ? lesson.phrases.length + 1
          : steps;

  // Moving forward to a phrase reads it aloud once, when Settings → Autoplay is
  // on. Called only from the Continue/Start taps, so audio never starts before
  // the learner has touched the page, and going back doesn't replay.
  const showPhrase = (index: number) => {
    setStage({ kind: "phrase", index });
    if (getSettings().autoplay) speak(lesson.phrases[index].target, { locale });
  };

  const next = () => {
    if (stage.kind === "intro") return showPhrase(0);
    if (stage.kind === "phrase") {
      return stage.index + 1 < lesson.phrases.length
        ? showPhrase(stage.index + 1)
        : setStage({ kind: "dialogue" });
    }
    if (stage.kind === "dialogue") {
      markLessonComplete(code, lesson.id);
      feedbackComplete();
      return setStage({ kind: "done" });
    }
  };

  const back = () => {
    if (stage.kind === "phrase") {
      return stage.index === 0
        ? setStage({ kind: "intro" })
        : setStage({ kind: "phrase", index: stage.index - 1 });
    }
    if (stage.kind === "dialogue")
      return setStage({ kind: "phrase", index: lesson.phrases.length - 1 });
    if (stage.kind === "done") return setStage({ kind: "dialogue" });
  };

  if (stage.kind === "done") {
    const average = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
    const stats = [
      { k: "Phrases", v: lesson.phrases.length },
      { k: "Dialogue lines", v: lesson.dialogue.length },
      { k: "Avg. score", v: average === null ? "—" : `${average}%` },
    ];
    return (
      <div className="pt-[max(env(safe-area-inset-top),40px)] pb-10 sm:pt-20">
        <span className="grid size-16 animate-[pop_0.5s_var(--ease-out-soft)] place-items-center rounded-full bg-brand-500 text-white">
          <Check className="size-8" strokeWidth={2.6} />
        </span>
        <p className="mt-8 text-[15px] text-muted">Lesson complete</p>
        <h1 lang={locale} className="mt-1 text-[38px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[44px]">
          {lesson.title}
        </h1>
        <p className="mt-2 text-[16px] leading-relaxed text-muted">
          These phrases are now in your review queue. They’ll come back tomorrow, then at widening intervals.
        </p>

        <dl className="mt-10 grid grid-cols-3 gap-6">
          {stats.map(({ k, v }) => (
            <div key={k}>
              <dd className="font-display text-[34px] leading-none font-extrabold tracking-[-0.04em]">{v}</dd>
              <dt className="mt-1.5 text-[13px] text-muted">{k}</dt>
            </div>
          ))}
        </dl>

        <section className="mt-14">
          <h2 className="mb-5 text-[20px] font-bold tracking-[-0.02em]">Phrases you learned</h2>
          <ul className="space-y-3">
            {lesson.phrases.map((phrase) => (
              <li key={phrase.id} className="flex items-center gap-4 rounded-[20px] bg-cream px-5 py-4">
                <span className="min-w-0 flex-1">
                  <span lang={locale} className="block font-display text-[17px] font-bold tracking-[-0.02em]">
                    {phrase.target}
                  </span>
                  <span className="block text-[13px] text-muted">{phrase.en}</span>
                </span>
                <AudioButton text={phrase.target} locale={locale} size="sm" tone="white" />
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 space-y-2.5">
          <Link href={pathHref} className={PRIMARY}>
            Continue
          </Link>
          <Link href={`/${code}/gesprek?lesson=${lesson.id}`} className={SECONDARY}>
            <MessageCircle className="size-[18px]" /> Use it in conversation
          </Link>
        </div>
      </div>
    );
  }

  return (
    <PlayerFrame>
      <PlayerTop
        closeHref={pathHref}
        closeLabel="Leave lesson"
        value={stepIndex / steps}
        current={stepIndex + 1}
        total={steps}
      />
      <p className="mt-4 text-[13px] text-muted">
        {language.nameEn} · {lesson.titleEn}
      </p>

      {stage.kind === "intro" && (
        <>
          <section className="flex-1 pt-6 pb-6 sm:pt-8">
            {/* Hero — the module's photograph, the lesson's name, one round way in */}
            <div className="group relative overflow-hidden rounded-[28px] shadow-soft">
              <Photo
                id={unitPhoto(code, unit ?? { id: lesson.unit, titleEn: lesson.titleEn })}
                alt=""
                width={1100}
                priority
                tint={INTRO_TINT}
                className="aspect-[4/3] sm:aspect-[21/9]"
                imgClassName="transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(130% 150% at 0% 100%, rgb(23 25 35 / 0.62) 0%, rgb(23 25 35 / 0.3) 40%, rgb(23 25 35 / 0) 66%)",
                }}
              />
              <div className="absolute bottom-0 left-0 max-w-[74%] p-5 pb-6 text-white sm:p-7 sm:pb-8">
                <p className="text-[13px] font-medium text-white/85">
                  {unit ? `${unit.titleEn} · ${lesson.level}` : `Lesson · ${lesson.level}`}
                </p>
                <h1 lang={locale} className="mt-1 text-[26px] leading-[1.1] font-bold tracking-[-0.03em] sm:text-[32px]">
                  {lesson.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={next}
                aria-label={`Start lesson: ${lesson.titleEn}`}
                className="press absolute right-4 bottom-4 grid size-14 place-items-center rounded-full bg-white text-ink shadow-lift transition-transform hover:scale-105 sm:right-6 sm:bottom-6 sm:size-16"
              >
                <Play className="ml-0.5 size-5 fill-ink sm:size-6" />
              </button>
            </div>
            <p className="mt-6 text-[18px] leading-relaxed text-ink-soft">{lesson.canDo}</p>

            <h2 className="mt-10 mb-4 text-[20px] font-bold tracking-[-0.02em]">
              You’ll learn {lesson.phrases.length} phrases
            </h2>
            <ul className="space-y-2.5">
              {lesson.phrases.map((phrase) => (
                <li key={phrase.id} className="rounded-[20px] bg-cream px-5 py-3.5">
                  <span lang={locale} className="block font-display text-[17px] font-bold tracking-[-0.02em]">
                    {phrase.target}
                  </span>
                  <span className="block text-[13px] text-muted">{phrase.en}</span>
                </li>
              ))}
            </ul>
          </section>
          <PlayerBar>
            <button type="button" onClick={next} className={PRIMARY}>
              Start lesson
            </button>
          </PlayerBar>
        </>
      )}

      {stage.kind === "phrase" && (
        <>
          <section className="flex-1 pt-8 pb-6 sm:pt-12">
            <p className="mb-3 text-[15px] text-muted">
              Phrase {stage.index + 1} of {lesson.phrases.length}
            </p>
            <PhraseStep
              key={lesson.phrases[stage.index].id}
              language={language}
              phrase={lesson.phrases[stage.index]}
              onScored={(attempt) => {
                recordAttempt(code, lesson.phrases[stage.index].id, lesson.id, attempt.score);
                scoredFeedback(attempt.score);
                setScores((list) => [...list, attempt.score]);
              }}
            />
          </section>
          <PlayerBar>
            <button type="button" onClick={back} aria-label="Back" className={cn(ROUND, "size-14")}>
              <ArrowLeft className="size-5" />
            </button>
            <button type="button" onClick={next} className={PRIMARY}>
              Continue
            </button>
          </PlayerBar>
        </>
      )}

      {stage.kind === "dialogue" && (
        <>
          <section className="flex-1 pt-8 pb-6 sm:pt-12">
            <p className="text-[15px] text-muted">Conversation</p>
            <h2 className="mt-3 text-[38px] leading-[1.05] font-extrabold tracking-[-0.04em] sm:text-[44px]">
              Put it together
            </h2>
            <p className="mt-3 mb-8 text-[18px] leading-relaxed text-muted">
              Play each line, then speak your turns out loud.
            </p>
            <DialogueRunner
              language={language}
              lesson={lesson}
              onScore={(score) => setScores((list) => [...list, score])}
            />
          </section>
          <PlayerBar>
            <button type="button" onClick={back} aria-label="Back" className={cn(ROUND, "size-14")}>
              <ArrowLeft className="size-5" />
            </button>
            <button type="button" onClick={next} className={PRIMARY}>
              Finish lesson
            </button>
          </PlayerBar>
        </>
      )}
    </PlayerFrame>
  );
}

/** Walks the scripted dialogue, pausing on the learner's turns. */
function DialogueRunner({
  language,
  lesson,
  onScore,
}: {
  language: LanguageConfig;
  lesson: Lesson;
  /** Lets the player fold dialogue attempts into its session average. */
  onScore: (score: number) => void;
}) {
  const [turn, setTurn] = useState(0);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const { locale, code } = language;

  const visible = lesson.dialogue.slice(0, turn + 1);
  const current = lesson.dialogue[turn];
  const atEnd = turn >= lesson.dialogue.length - 1;

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        {visible.map((line, index) => {
          const isYou = line.speaker === "you";
          const isCurrent = index === turn;
          const hide = isYou && isCurrent && !revealed[index];

          return (
            <div key={index} className={cn("flex", isYou ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[85%] rounded-[24px] px-5 py-4",
                  isYou ? "rounded-br-lg bg-brand-100" : "rounded-bl-lg bg-soft"
                )}
              >
                {hide ? (
                  <>
                    <p className="text-[13px] font-bold text-brand-600">Your turn</p>
                    <p className="mt-0.5 text-[15px] text-ink-soft">{line.cue}</p>
                  </>
                ) : (
                  <>
                    <p lang={locale} className="font-display text-[18px] leading-snug font-bold tracking-[-0.02em]">
                      {line.target}
                    </p>
                    <p className="mt-0.5 mb-3 text-[14px] text-muted">{line.en}</p>
                    <AudioButton text={line.target} locale={locale} size="sm" tone="white" withSlow={!isYou} />
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {current.speaker === "you" && (
        <div className="rounded-[24px] bg-cream p-6">
          {!revealed[turn] ? (
            <>
              <SpeakCheck
                key={`turn-${turn}`}
                target={current.target}
                locale={locale}
                size="lg"
                onScored={(attempt) => {
                  recordAttempt(code, `${lesson.id}-dialogue-${turn}`, lesson.id, attempt.score);
                  scoredFeedback(attempt.score);
                  onScore(attempt.score);
                }}
                hint="Say it from the cue — then reveal to compare."
              />
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => setRevealed((map) => ({ ...map, [turn]: true }))}
                  className="press inline-flex h-9 items-center rounded-full bg-white px-4 text-[13px] font-semibold text-ink shadow-soft"
                >
                  Show me the line
                </button>
              </div>
            </>
          ) : (
            <SpeakCheck key={`turn-${turn}-revealed`} target={current.target} locale={locale} size="lg" />
          )}
        </div>
      )}

      {!atEnd && (
        <button type="button" onClick={() => setTurn((t) => t + 1)} className={cn(SECONDARY, "h-12 text-[15px]")}>
          Next line <ArrowRight className="size-4" />
        </button>
      )}
    </div>
  );
}
