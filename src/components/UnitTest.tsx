"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, CircleCheck, Lock, RotateCcw, Sparkles, Volume2, X } from "lucide-react";
import Conversation from "./Conversation";
import { CIRCLE } from "./shell/TopBar";
import { cn } from "@/lib/cn";
import { scoreAttempt } from "@/lib/scoring";
import { speak } from "@/lib/speech";
import { markTestPassed } from "@/lib/progress";
import { unitStateById } from "@/lib/gating";
import { useHydrated, useProgress } from "@/lib/hooks";
import type { LanguageConfig, Lesson, Unit } from "@/lib/types";

interface Props {
  language: LanguageConfig;
  level: string;
  unitId: string;
  /** All units and lessons at this level, for gating and question-building. */
  units: Unit[];
  lessons: Lesson[];
}

/** How many of the quiz questions must be right to pass. */
const PASS_RATIO = 0.7;
/** A single answer counts as correct at this intelligibility score. */
const CORRECT_AT = 60;
const MAX_QUESTIONS = 8;

const PRAISE = ["Nice work!", "Exactly right", "Great — that’s it", "Spot on"];
const NUDGE = ["Almost there", "Not quite", "Good try"];

const INK_PILL =
  "press flex h-14 w-full items-center justify-center rounded-full bg-ink text-[16px] font-bold text-white transition-colors hover:bg-ink-soft";
const SOFT_PILL =
  "press flex h-14 w-full items-center justify-center rounded-full bg-soft text-[16px] font-semibold text-ink transition-colors hover:bg-soft-hover";

/**
 * A module's consolidation test: chat with the tutor about the module, then a
 * typed quiz drawn from its phrases. The quiz is the gate — passing it unlocks
 * the next module — while the chat is open practice on the same topics.
 *
 * The quiz runs one phrase per screen, with a hint after each answer, and is
 * graded as a whole at the end. It grades on intelligibility, not spelling, so
 * a close answer still counts; this is a checkpoint, not an exam.
 */
export default function UnitTest({ language, level, unitId, units, lessons }: Props) {
  const hydrated = useHydrated();
  const progress = useProgress();
  const [tab, setTab] = useState<"quiz" | "chat">("quiz");

  const gate = unitStateById(language.code, units, lessons, progress, unitId);
  const unit = gate?.state.unit;
  const unitLessons = useMemo(
    () => lessons.filter((l) => l.unit === unitId),
    [lessons, unitId]
  );
  const nextUnitId = gate?.nextUnit?.id;
  const testUnlocked = gate?.state.testUnlocked ?? false;
  const alreadyPassed = gate?.state.testPassed ?? false;

  const questions = useMemo(() => {
    const seen = new Set<string>();
    const picked: { prompt: string; answer: string }[] = [];
    for (const lesson of unitLessons) {
      for (const phrase of lesson.phrases) {
        const words = phrase.target.split(/\s+/).length;
        if (words > 7) continue; // keep answers short enough to type
        if (seen.has(phrase.en)) continue;
        seen.add(phrase.en);
        picked.push({ prompt: phrase.en, answer: phrase.target });
        if (picked.length >= MAX_QUESTIONS) return picked;
      }
    }
    return picked;
  }, [unitLessons]);

  const [answers, setAnswers] = useState<string[]>(() => questions.map(() => ""));
  const [checked, setChecked] = useState(false);
  const [passedNow, setPassedNow] = useState(false);
  // Which question is on screen, and whether its answer has been shown yet.
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const results = checked
    ? questions.map((q, i) => scoreAttempt(q.answer, answers[i] ?? "").score)
    : [];
  const correct = results.filter((s) => s >= CORRECT_AT).length;
  const ratio = questions.length ? correct / questions.length : 0;
  const passed = alreadyPassed || passedNow;

  const check = () => {
    const scores = questions.map((q, i) => scoreAttempt(q.answer, answers[i] ?? "").score);
    const ok = questions.length ? scores.filter((s) => s >= CORRECT_AT).length / questions.length : 0;
    setChecked(true);
    if (ok >= PASS_RATIO) {
      markTestPassed(language.code, unitId);
      setPassedNow(true);
    }
  };

  const retry = () => {
    setChecked(false);
    setAnswers(questions.map(() => ""));
    setPos(0);
    setRevealed(false);
  };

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

  const answering = tab === "quiz" && !passed && !checked;
  const q = questions[pos];
  const answer = answers[pos] ?? "";
  const last = pos + 1 >= questions.length;
  const ok = revealed && !!q && scoreAttempt(q.answer, answer).score >= CORRECT_AT;
  const canContinue = !!q && (revealed || answer.trim().length > 0);
  const step = revealed ? pos + 1 : pos;
  const barProgress = questions.length ? step / questions.length : 0;

  // Check this answer, then move on; the last Continue grades the whole quiz.
  const primary = () => {
    if (!canContinue) return;
    if (!revealed) setRevealed(true);
    else if (last) check();
    else {
      setPos(pos + 1);
      setRevealed(false);
    }
  };

  const listen = (text: string) => speak(text, { locale: language.locale });

  return (
    <div className={cn(answering && "pb-56")}>
      <header className="flex items-center gap-4 pt-[max(env(safe-area-inset-top),20px)] sm:pt-8">
        {closeButton}
        {answering && questions.length > 0 ? (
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
            <span className="w-10 text-right text-[13px] text-muted tabular-nums">
              {pos + 1}/{questions.length}
            </span>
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
              onClick={() => setTab(id)}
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
      ) : passed || checked ? (
        <div className="pt-10 pb-10 sm:pt-14">
          <span
            className={cn(
              "grid size-16 animate-[pop_0.5s] place-items-center rounded-full",
              passed ? "bg-brand-500 text-white" : "bg-peach-100 text-peach-600"
            )}
          >
            {passed ? <Check className="size-8" strokeWidth={2.6} /> : <RotateCcw className="size-7" />}
          </span>
          <p className="mt-8 text-[15px] text-muted">{passed ? "Module test passed" : "Not quite there yet"}</p>
          <h1
            lang={language.locale}
            className="mt-1 text-[38px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[44px]"
          >
            {unit.title}
          </h1>
          <p className="mt-2 text-[16px] leading-relaxed text-muted">
            {passed
              ? nextUnitId
                ? "The next module is unlocked. Keep going!"
                : "That’s the last module at this level — nice work."
              : `You need ${Math.ceil(questions.length * PASS_RATIO)} to pass. Try again.`}
          </p>

          {checked && (
            <>
              {/* Stats — big numbers, no boxes */}
              <dl className="mt-10 grid grid-cols-3 gap-6">
                {[
                  { k: "Correct", v: `${correct}/${questions.length}` },
                  { k: "Score", v: `${Math.round(ratio * 100)}%` },
                  { k: "Pass mark", v: `${Math.round(PASS_RATIO * 100)}%` },
                ].map(({ k, v }) => (
                  <div key={k} className="flex flex-col-reverse">
                    <dt className="mt-1.5 text-[13px] text-muted">{k}</dt>
                    <dd className="font-display text-[34px] leading-none font-extrabold tracking-[-0.04em]">{v}</dd>
                  </div>
                ))}
              </dl>

              <section className="mt-14">
                <h2 className="mb-5 text-[20px] font-bold tracking-[-0.02em]">Your answers</h2>
                <ul className="space-y-3">
                  {questions.map((item, i) => {
                    const right = results[i] >= CORRECT_AT;
                    return (
                      <li key={item.prompt} className="flex items-center gap-4 rounded-[20px] bg-cream px-5 py-4">
                        <span
                          className={cn(
                            "grid size-8 shrink-0 place-items-center rounded-full",
                            right ? "bg-brand-100 text-brand-600" : "bg-peach-100 text-peach-600"
                          )}
                        >
                          {right ? (
                            <Check className="size-4" strokeWidth={3} aria-label="Correct" />
                          ) : (
                            <X className="size-4" strokeWidth={3} aria-label="Missed" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            lang={language.locale}
                            className="block font-display text-[17px] font-bold tracking-[-0.02em]"
                          >
                            {item.answer}
                          </span>
                          <span className="block text-[13px] text-muted">{item.prompt}</span>
                          {!right && (answers[i] ?? "").trim() && (
                            <span className="mt-0.5 block text-[13px] text-peach-600">
                              You wrote <span lang={language.locale}>“{answers[i].trim()}”</span>
                            </span>
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() => listen(item.answer)}
                          aria-label={`Listen to “${item.answer}”`}
                          className="press grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink shadow-soft"
                        >
                          <Volume2 className="size-[18px]" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            </>
          )}

          <div className="mt-12 space-y-2.5">
            {passed ? (
              <>
                <Link href={backTo} className={INK_PILL}>
                  Back to lessons
                </Link>
                <button type="button" onClick={() => setTab("chat")} className={SOFT_PILL}>
                  Practise with the tutor
                </button>
              </>
            ) : (
              <>
                <button type="button" onClick={retry} className={INK_PILL}>
                  Try again
                </button>
                <Link href={backTo} className={SOFT_PILL}>
                  Back to lessons
                </Link>
              </>
            )}
          </div>
        </div>
      ) : q ? (
        <>
          <div key={pos} className="animate-rise pt-10 sm:pt-14">
            <p className="text-[14px] text-muted">How would you say this in {language.nameEn}?</p>
            <h1 className="mt-6 text-[30px] leading-tight font-extrabold tracking-[-0.035em] sm:text-[36px]">
              “{q.prompt}”
            </h1>

            <input
              value={answer}
              onChange={(e) =>
                setAnswers((prev) => {
                  const next = [...prev];
                  next[pos] = e.target.value;
                  return next;
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  primary();
                }
              }}
              readOnly={revealed}
              autoFocus={pos > 0}
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              lang={language.locale}
              aria-label={`“${q.prompt}” in ${language.nameEn}`}
              placeholder={`Type it in ${language.nameEn}`}
              className={cn(
                "mt-10 h-16 w-full rounded-[18px] px-5 font-display text-[18px] font-bold tracking-[-0.02em] outline-none transition-colors placeholder:font-sans placeholder:text-[16px] placeholder:font-normal placeholder:tracking-normal placeholder:text-muted",
                !revealed && "bg-soft focus:bg-brand-50 focus:ring-2 focus:ring-brand-400",
                revealed && ok && "bg-brand-50 ring-2 ring-brand-500",
                revealed && !ok && "animate-[shake_0.4s] bg-bad-soft ring-2 ring-bad/30"
              )}
            />

            <div className="mt-4 flex items-start justify-between gap-4">
              <p className="text-[13px] leading-relaxed text-muted">
                Close answers count — this checks understanding, not spelling.
              </p>
              {!revealed && (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="shrink-0 text-[13px] font-semibold text-brand-500 hover:text-brand-600"
                >
                  I don’t know
                </button>
              )}
            </div>
          </div>

          {/* Sticky footer: Check / Continue, with gentle feedback after an answer */}
          <div
            className={cn(
              "fixed inset-x-0 bottom-0 z-30 pb-[max(env(safe-area-inset-bottom),20px)] transition-colors duration-300",
              !revealed ? "bg-white/90 backdrop-blur" : ok ? "bg-brand-50" : "bg-peach-50"
            )}
          >
            <div className="mx-auto flex max-w-[720px] flex-col gap-4 px-6 pt-5 sm:px-8">
              {revealed && (
                <div aria-live="polite" className="flex animate-rise gap-3">
                  {ok ? (
                    <CircleCheck className="mt-0.5 size-6 shrink-0 text-brand-500" />
                  ) : (
                    <Sparkles className="mt-0.5 size-6 shrink-0 text-peach-600" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className={cn("text-[17px] font-bold", ok ? "text-brand-600" : "text-peach-600")}>
                      {ok ? PRAISE[pos % PRAISE.length] : NUDGE[pos % NUDGE.length]}
                    </p>
                    <p className="mt-0.5 text-[14px] text-ink-soft">
                      {!ok && "The answer is "}
                      <span lang={language.locale} className="font-semibold">
                        {q.answer}
                      </span>{" "}
                      — “{q.prompt}”
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => listen(q.answer)}
                    aria-label={`Listen to “${q.answer}”`}
                    className="press grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink shadow-soft"
                  >
                    <Volume2 className="size-[18px]" />
                  </button>
                </div>
              )}
              <button
                type="button"
                disabled={!canContinue}
                onClick={primary}
                className="press h-14 w-full rounded-full bg-ink text-[16px] font-bold text-white transition-colors hover:bg-ink-soft disabled:bg-soft-hover disabled:text-muted"
              >
                {!revealed ? "Check" : last ? "See result" : "Continue"}
              </button>
            </div>
          </div>
        </>
      ) : (
        <p className="mt-10 rounded-[24px] bg-cream p-6 text-[15px] leading-relaxed text-ink-soft">
          This module has no test questions yet.
        </p>
      )}
    </div>
  );
}
