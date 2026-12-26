"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Award, Check, ChevronDown, Lock, Play } from "lucide-react";
import Photo from "./Photo";
import { cn } from "@/lib/cn";
import { useProgress, useHydrated } from "@/lib/hooks";
import { computeUnitStates } from "@/lib/gating";
import { photoTint, unitIcon, unitPhoto } from "@/content/art";
import { levels } from "@/content/levels";
import type { LanguageConfig, Lesson, Unit } from "@/lib/types";

interface Props {
  language: LanguageConfig;
  level: string;
  units: Unit[];
  lessons: Lesson[];
}

/**
 * The course for one level: a level card (how far along, one way to continue)
 * and then every module as a card — its photograph, its lessons and its test.
 *
 * Each module ends in a consolidation test that gates the next one: its
 * lessons stay locked until the previous module's test is passed. Completing a
 * module's lessons turns its test row live; passing it opens the next module.
 */
export default function LessonTrail({ language, level, units, lessons }: Props) {
  const hydrated = useHydrated();
  const progress = useProgress();
  const code = language.code;
  // Modules the learner has opened or closed by hand; the rest follow "where you are".
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  const states = computeUnitStates(code, units, lessons, progress).filter((s) => s.lessons.length > 0);

  const done = (lessonId: string) => hydrated && progress.lessonsCompleted.includes(`${code}:${lessonId}`);

  // "Where you are": first unfinished lesson inside an unlocked module.
  const current = hydrated
    ? states.filter((s) => s.unlocked).flatMap((s) => s.lessons).find((l) => !done(l.id))
    : undefined;

  // The module in focus: the next lesson's, or the one whose test is waiting.
  const waiting = hydrated ? states.find((s) => s.testUnlocked && !s.testPassed) : undefined;
  const focus = states.find((s) => s.unit.id === current?.unit) ?? waiting ?? states[0];
  const focusNumber = focus ? states.indexOf(focus) + 1 : 1;
  const testWaiting = !current && waiting;

  const meta = levels.find((l) => l.slug === level);
  const levelId = meta?.id ?? level.toUpperCase();
  const levelName = meta?.title.split(" — ")[1] ?? levelId;

  const doneCount = lessons.filter((l) => done(l.id)).length;
  const ratio = lessons.length ? doneCount / lessons.length : 0;
  const percent = Math.round(ratio * 100);
  const started = doneCount > 0;
  const phraseCount = lessons.reduce((n, l) => n + l.phrases.length, 0);

  const cta = !hydrated
    ? null
    : current
      ? { href: `/${code}/les/${current.id}`, label: started ? "Continue" : "Start learning" }
      : testWaiting
        ? { href: `/${code}/${level}/toets/${testWaiting.unit.id}`, label: "Take the module test" }
        : null;

  return (
    <>
      {/* Level card — stats, progress and the one primary action */}
      <section aria-label={`${language.nameEn} ${levelId} course`} className="mt-6 rounded-[28px] bg-cream p-6 sm:p-7">
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-[16px] bg-white font-display text-[19px] font-bold text-brand-600">
            {levelId}
          </span>
          <div>
            <h1 className="text-[26px] leading-tight font-extrabold tracking-[-0.03em]">{levelName}</h1>
            <p className="text-[13px] text-muted">CEFR level track</p>
          </div>
        </div>
        {meta && <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{meta.blurb}</p>}

        <dl className="mt-5 grid grid-cols-3 divide-x divide-line rounded-[20px] bg-white py-4">
          {[
            { k: "Lessons", v: lessons.length },
            { k: "Modules", v: states.length },
            { k: "Phrases", v: phraseCount },
          ].map(({ k, v }) => (
            <div key={k} className="flex flex-col-reverse text-center">
              <dt className="mt-1.5 text-[12px] text-muted">{k}</dt>
              <dd className="font-display text-[22px] leading-none font-extrabold tracking-[-0.03em]">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <div
            role="progressbar"
            aria-label={`${levelId} progress`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            className="h-[5px] overflow-hidden rounded-full bg-track"
          >
            <div
              className="h-full rounded-full bg-brand-400 transition-[width] duration-700"
              style={{ width: `${Math.max(ratio * 100, started ? 3 : 0)}%` }}
            />
          </div>
          <p className="mt-2.5 flex justify-between text-[13px]">
            <span className="font-semibold text-brand-500">{percent}% complete</span>
            <span className="text-muted">
              Module {focusNumber} of {states.length}
            </span>
          </p>
        </div>

        {cta && (
          <Link
            href={cta.href}
            className="press mt-6 flex h-14 items-center justify-center gap-2 rounded-full bg-ink text-[16px] font-bold text-white hover:bg-ink-soft"
          >
            {cta.label} <ArrowRight className="size-5" />
          </Link>
        )}
      </section>

      {/* Every module, with its lessons and its test */}
      <section aria-labelledby="modules-h" className="mt-16">
        <h2 id="modules-h" className="mb-5 text-[20px] font-bold tracking-[-0.02em]">
          Modules
        </h2>
        <ol className="space-y-2.5">
          {states.map((state, index) => {
            const { unit, lessons: unitLessons, unlocked, allLessonsDone, testPassed, testUnlocked } = state;
            const number = index + 1;
            const moduleLocked = hydrated && !unlocked;
            const complete = hydrated && allLessonsDone && testPassed;
            const isFocus = hydrated && focus?.unit.id === unit.id && !complete;
            const open = toggled[unit.id] ?? (focus?.unit.id === unit.id);
            const doneHere = unitLessons.filter((l) => done(l.id)).length;
            const total = unitLessons.length;
            const status = moduleLocked
              ? `Pass the Module ${number - 1} test to unlock`
              : complete
                ? "Completed"
                : hydrated && allLessonsDone
                  ? "Module test ready"
                  : doneHere
                    ? `${doneHere} of ${total} lessons`
                    : isFocus
                      ? "Up next"
                      : `${total} lesson${total === 1 ? "" : "s"}`;
            const panelId = `module-${unit.id}`;
            const UnitIcon = unitIcon(code, unit);

            return (
              <li
                key={unit.id}
                className={cn(
                  "rounded-[24px] transition-colors",
                  isFocus ? "bg-brand-50 ring-1 ring-brand-100" : "bg-cream"
                )}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setToggled((prev) => ({ ...prev, [unit.id]: !open }))}
                    className="press flex w-full items-center gap-4 rounded-[24px] p-4 text-left sm:p-5"
                  >
                    <span className="relative shrink-0">
                      <Photo
                        id={unitPhoto(code, unit)}
                        alt=""
                        width={200}
                        tint={photoTint(index)}
                        className={cn("size-16 rounded-[16px]", moduleLocked && "opacity-60 grayscale")}
                      >
                        {/* Stands in for the photograph until it has loaded */}
                        <span className="absolute inset-0 grid place-items-center text-ink/35">
                          <UnitIcon className="size-6" strokeWidth={1.6} />
                        </span>
                      </Photo>
                      {moduleLocked && (
                        <span className="absolute -right-1.5 -bottom-1.5 grid size-7 place-items-center rounded-full bg-white text-muted shadow-soft">
                          <Lock className="size-3.5" aria-label="Locked" />
                        </span>
                      )}
                    </span>
                    <span className={cn("min-w-0 flex-1", moduleLocked && "opacity-60")}>
                      <span className="block font-sans text-[13px] font-normal tracking-normal text-muted">
                        Module {number}
                      </span>
                      <span lang={language.locale} className="block text-[19px] leading-snug font-extrabold">
                        {unit.title}
                      </span>
                      <span className="block font-sans text-[14px] font-normal tracking-normal text-muted">
                        {unit.titleEn}
                      </span>
                      <span
                        role="progressbar"
                        aria-label={`Module ${number} progress`}
                        aria-valuemin={0}
                        aria-valuemax={total}
                        aria-valuenow={doneHere}
                        className="mt-3 flex gap-1"
                      >
                        {unitLessons.map((l) => (
                          <span
                            key={l.id}
                            className={cn(
                              "h-[5px] flex-1 rounded-full",
                              done(l.id)
                                ? "bg-brand-400"
                                : current?.id === l.id
                                  ? "bg-brand-200"
                                  : "bg-track"
                            )}
                          />
                        ))}
                      </span>
                      <span
                        className={cn(
                          "mt-2 block font-sans text-[12px] tracking-normal",
                          isFocus ? "font-semibold text-brand-500" : "font-normal text-muted"
                        )}
                      >
                        {status}
                      </span>
                    </span>
                    {complete ? (
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-600">
                        <Check className="size-4" strokeWidth={3} />
                      </span>
                    ) : null}
                    <ChevronDown
                      className={cn("size-4 shrink-0 text-muted transition-transform", open && "rotate-180")}
                    />
                  </button>
                </h3>

                {open && (
                  <ol id={panelId} className="px-4 pb-3 sm:px-5">
                    {unitLessons.map((lesson, i) => {
                      const isDone = done(lesson.id);
                      const isCurrent = current?.id === lesson.id;
                      const locked = hydrated && !unlocked && !isDone;

                      const row = (
                        <>
                          <span
                            aria-hidden
                            className={cn(
                              "grid size-10 shrink-0 place-items-center rounded-full text-[14px] font-bold",
                              locked
                                ? "bg-white text-muted"
                                : isDone
                                  ? "bg-brand-100 text-brand-600"
                                  : isCurrent
                                    ? "bg-ink text-white"
                                    : "bg-white text-muted"
                            )}
                          >
                            {locked ? (
                              <Lock className="size-4" />
                            ) : isDone ? (
                              <Check className="size-4" strokeWidth={3} />
                            ) : isCurrent ? (
                              <Play className="ml-0.5 size-3.5 fill-current" />
                            ) : (
                              i + 1
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              lang={language.locale}
                              className={cn(
                                "block truncate font-display text-[16px] font-bold tracking-[-0.02em]",
                                (isDone || locked) && "text-ink-soft"
                              )}
                            >
                              {lesson.title}
                            </span>
                            <span className="flex text-[13px] whitespace-pre text-muted">
                              <span className="truncate">
                                {lesson.titleEn} · {lesson.phrases.length} phrases
                              </span>
                              {isDone && <span className="shrink-0"> · Done</span>}
                              {isCurrent && <span className="shrink-0 text-brand-500"> · Up next</span>}
                            </span>
                          </span>
                          {!locked && (
                            <ArrowRight className="size-4 shrink-0 text-muted/60 transition-transform group-hover:translate-x-0.5" />
                          )}
                        </>
                      );

                      return (
                        <li key={lesson.id}>
                          {locked ? (
                            <div className="flex items-center gap-4 py-3 opacity-60">{row}</div>
                          ) : (
                            <Link
                              href={`/${code}/les/${lesson.id}`}
                              aria-current={isCurrent ? "step" : undefined}
                              className="group flex items-center gap-4 py-3"
                            >
                              {row}
                            </Link>
                          )}
                        </li>
                      );
                    })}

                    {/* The module test closes the module */}
                    <li>
                      <TestRow
                        href={`/${code}/${level}/toets/${unit.id}`}
                        passed={testPassed}
                        available={testUnlocked}
                        hydrated={hydrated}
                        allDone={allLessonsDone}
                      />
                    </li>
                  </ol>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}

function TestRow({
  href,
  passed,
  available,
  hydrated,
  allDone,
}: {
  href: string;
  passed: boolean;
  available: boolean;
  hydrated: boolean;
  allDone: boolean;
}) {
  if (passed || available) {
    return (
      <Link href={href} className="group flex items-center gap-4 py-3">
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-peach-200 text-ink">
          {passed ? <Check className="size-4" strokeWidth={3} /> : <Award className="size-[18px]" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-[16px] font-bold tracking-[-0.02em]">Module test</span>
          <span className="block text-[13px] text-muted">
            {passed ? "Passed" : "Take it to unlock the next module"}
          </span>
        </span>
        <ArrowRight className="size-4 shrink-0 text-muted/60 transition-transform group-hover:translate-x-0.5" />
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-4 py-3">
      <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-muted">
        <Lock className="size-4" />
      </span>
      <span className="min-w-0">
        <span className="block font-display text-[16px] font-bold tracking-[-0.02em] text-ink-soft">Module test</span>
        <span className="block text-[13px] text-muted">
          {hydrated && !allDone ? "Unlocks after the last lesson" : "Locked"}
        </span>
      </span>
    </div>
  );
}
