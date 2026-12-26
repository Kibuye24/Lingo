"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronRight, Play, RotateCcw } from "lucide-react";
import Photo from "./Photo";
import PracticeOutLoud from "./PracticeOutLoud";
import { displayName } from "./shell/MenuDrawer";
import { useSession } from "@/lib/auth";
import { cn } from "@/lib/cn";
import { computeUnitStates } from "@/lib/gating";
import { useHydrated, useProgress } from "@/lib/hooks";
import { duePhraseIds } from "@/lib/progress";
import { languageArt } from "@/content/art";
import { contentForLevel, levels, studyLevelFor, type Level } from "@/content/levels";
import { usePlacement } from "@/lib/placement";
import type { LanguageConfig } from "@/lib/types";

/** Time-of-day greeting in the language being learnt. */
const GREETINGS: Record<string, [string, string, string]> = {
  nl: ["Goedemorgen", "Goedemiddag", "Goedenavond"],
  fr: ["Bonjour", "Bonjour", "Bonsoir"],
  es: ["Buenos días", "Buenas tardes", "Buenas noches"],
};
function greeting(code: string, hour: number): string {
  const part = hour >= 5 && hour < 12 ? 0 : hour < 18 ? 1 : 2;
  return (GREETINGS[code] ?? ["Hello", "Hello", "Hello"])[part];
}

/**
 * What the Continue card shows until its photograph arrives — and for good if
 * it never does (offline, first visit): the same mauve the wash is made of.
 */
const HERO_TINT = "bg-[radial-gradient(130%_150%_at_0%_100%,#5c4e6a_0%,#7d6b8c_42%,#b9a6cf_78%,#e6daf3_100%)]";

/**
 * Home — the learning dashboard. White background, one column, generous
 * spacing, quiet tints, and a single focal card: where to pick up. Streak and
 * stats live on Profile; the header carries only two small counters.
 */
export default function HomeDashboard({ language }: { language: LanguageConfig }) {
  const hydrated = useHydrated();
  const progress = useProgress();
  const { user } = useSession();
  const [another, setAnother] = useState(0);
  // Fixed for the visit, so the phrase doesn't change under the learner at midnight.
  const [day] = useState(() => Math.floor(Date.now() / 86_400_000));

  const code = language.code;
  // Home follows the level the learner picked, when that level has lessons.
  const placed = usePlacement(code);
  const level: Level = useMemo(() => {
    const ready = levels.map((l) => l.id).filter((id) => contentForLevel(language, id).lessons.length > 0);
    return studyLevelFor(placed ?? "A1", ready) ?? "A1";
  }, [language, placed]);
  const base = `/${code}/${levels.find((l) => l.id === level)!.slug}`;
  const { lessons, units } = useMemo(() => contentForLevel(language, level), [language, level]);

  const states = useMemo(
    () => computeUnitStates(code, units, lessons, progress),
    [code, units, lessons, progress]
  );
  const isDone = (id: string) => hydrated && progress.lessonsCompleted.includes(`${code}:${id}`);

  // Only lessons in unlocked modules can be opened — the rest wait on a module test.
  const open = states.filter((s) => s.unlocked).flatMap((s) => s.lessons);
  const upNext = open.filter((lesson) => !isDone(lesson.id));
  const next = upNext[0];
  const started = hydrated && progress.lessonsCompleted.some((key) => key.startsWith(`${code}:`));

  // The module to feature: the next lesson's, or — when everything open is
  // done — the one whose test is waiting.
  const current =
    states.find((s) => s.unit.id === next?.unit) ??
    states.find((s) => s.testUnlocked && !s.testPassed) ??
    states[0];
  const moduleNumber = current ? states.indexOf(current) + 1 : 1;
  const testWaiting = !next && current?.testUnlocked && !current.testPassed;
  const playHref = next
    ? `/${code}/les/${next.id}`
    : testWaiting
      ? `${base}/toets/${current.unit.id}`
      : `${base}/pad`;

  const due = hydrated ? duePhraseIds(progress, code).length : 0;
  const name = displayName(user?.email);

  // Phrase of the day: drawn from what's been studied once there is something,
  // otherwise from the very first lesson. "Another" steps through the pool.
  const daily = useMemo(() => {
    const pool = (started ? lessons.filter((l) => isDone(l.id)) : lessons.slice(0, 1)).flatMap((lesson) =>
      lesson.phrases.map((phrase) => ({ phrase, lesson }))
    );
    if (!pool.length) return null;
    // A new learner always meets the very first phrase first.
    return pool[started ? (day + another) % pool.length : 0];
    // isDone reads progress + hydrated, both listed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessons, started, another, day, progress, hydrated]);

  const sound = language.soundDrills[0]?.symbol;
  const study = [
    {
      href: `${base}/woorden`,
      title: "Vocabulary",
      desc: "Build your word bank",
      hook: String(language.vocabSets.reduce((n, set) => n + set.items.length, 0)),
      hookCls: "text-[44px]",
      tile: "tile-1",
      show: language.vocabSets.length > 0,
    },
    {
      href: `${base}/grammatica`,
      title: "Grammar",
      desc: "Understand how it works",
      hook: code === "nl" ? "de / het" : code === "fr" ? "tu / vous" : code === "es" ? "ser / estar" : "Aa",
      hookCls: "text-[26px]",
      tile: "tile-2",
      show: language.grammar.length > 0,
    },
    {
      href: `/${code}/klanken`,
      title: "Pronunciation",
      desc: "Sound more natural",
      hook: sound ? `/${sound.split(" ")[0]}/` : "",
      hookCls: "text-[36px]",
      tile: "tile-3",
      show: language.soundDrills.length > 0,
    },
    {
      href: `${base}/bouwen`,
      title: "Build sentences",
      desc: "Make your own from parts",
      hook: "ik + …",
      hookCls: "text-[26px]",
      tile: "tile-4",
      show: language.sentenceDrills.length > 0,
    },
    {
      href: `${base}/werkwoorden`,
      title: "Verbs",
      desc: "Every tense, one verb at a time",
      hook: language.verbs[0]?.infinitive ?? "",
      hookCls: "text-[26px]",
      tile: "tile-5",
      show: language.verbs.length > 0,
    },
  ].filter((tile) => tile.show);

  const art = languageArt(code);
  const cutout = art.cutout;
  const unitProgress = current && current.lessons.length ? current.lessonsDone / current.lessons.length : 0;

  return (
    <div>
      {/* Greeting */}
      <div className="mt-12">
        <p className="text-[15px] text-muted" suppressHydrationWarning>
          {greeting(code, new Date().getHours())}
          {name ? `, ${name}` : ""}
        </p>
        <h1 className="mt-2 text-[38px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[48px]">
          {started ? (
            <>
              Pick up where
              <br />
              <span className="text-ghost">you left off.</span>
            </>
          ) : (
            <>
              Let’s get you
              <br />
              <span className="text-ghost">speaking {language.nameEn}.</span>
            </>
          )}
        </h1>
      </div>

      {/* Continue — the one focal card on the page */}
      {current && (
        <section
          aria-label={`${started ? "Continue learning" : "Your first lesson"} ${language.nameEn}`}
          className={cn("group relative mt-6", cutout && "mt-[clamp(48px,14vw,120px)]")}
        >
          <Link
            href={`${base}/pad`}
            className="press relative block aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] shadow-soft sm:aspect-[21/9]"
          >
            {/* The language's photograph, under a mauve wash that keeps the text legible */}
            <Photo
              key={code}
              id={art.hero}
              alt={`${language.nameEn} cityscape`}
              width={1200}
              priority
              tint={HERO_TINT}
              className="absolute inset-0"
              imgClassName={cn(
                art.heroPosition,
                "transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
              )}
            >
              {/* Until the photo is there, the language's own name is the texture */}
              {!cutout && (
                <span
                  aria-hidden
                  lang={language.locale}
                  className="pointer-events-none absolute -top-3 -right-4 font-display text-[88px] leading-none font-extrabold tracking-[-0.05em] text-white/20 select-none sm:text-[120px]"
                >
                  {language.name}
                </span>
              )}
            </Photo>
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(130% 150% at 0% 100%, rgb(92 78 106 / 0.86) 0%, rgb(108 92 120 / 0.6) 40%, rgb(120 104 130 / 0) 66%)",
              }}
            />
            {cutout && (
              <Image
                src={cutout.src}
                alt={cutout.alt}
                width={300}
                height={520}
                priority
                className="pointer-events-none absolute right-[3%] bottom-0 h-[126%] w-auto max-w-none select-none"
              />
            )}
            <div className="absolute inset-y-0 left-0 flex w-[64%] max-w-[420px] flex-col justify-end p-5 pb-6 text-white sm:p-8 sm:pb-9">
              <p className="text-[13px] font-medium text-white/85 sm:text-[15px]">
                {started ? "Continue learning" : "Your first lesson"}
              </p>
              <h2 className="mt-1.5 flex items-center gap-2 text-[28px] leading-none font-bold sm:text-[38px]">
                {language.nameEn}
                <ChevronRight className="size-6 transition-transform group-hover:translate-x-1" strokeWidth={2.2} />
              </h2>
              <p className="mt-3 truncate text-[13px] text-white/90 sm:text-[15px]">
                Module {moduleNumber} · {current.unit.titleEn}
              </p>
              <div
                role="progressbar"
                aria-label={`Module ${moduleNumber} progress`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(unitProgress * 100)}
                className="mt-3.5 h-[5px] w-full max-w-[300px] overflow-hidden rounded-full bg-white/30"
              >
                <div
                  className="h-full origin-left animate-fill rounded-full bg-brand-300"
                  style={{ width: `${unitProgress > 0 ? Math.max(unitProgress * 100, 6) : 0}%` }}
                />
              </div>
            </div>
          </Link>

          {/* The part of the landmark above the card is drawn again outside it */}
          {cutout && (
            <Image
              src={cutout.src}
              alt=""
              aria-hidden
              width={300}
              height={520}
              className="pointer-events-none absolute right-[3%] bottom-0 h-[126%] w-auto max-w-none select-none"
              style={{ clipPath: "inset(0 0 79.4% 0)" }}
            />
          )}

          <Link
            href={playHref}
            aria-label={
              next
                ? `Start the next ${language.nameEn} lesson: ${next.titleEn}`
                : testWaiting
                  ? "Take the module test"
                  : "See all lessons"
            }
            className="press absolute right-4 bottom-4 grid size-14 place-items-center rounded-full bg-white text-ink shadow-lift transition-transform hover:scale-105 sm:right-6 sm:bottom-6 sm:size-16"
          >
            <Play className="ml-0.5 size-5 fill-ink sm:size-6" />
          </Link>
        </section>
      )}

      {/* Reviews due — only when there is something to do */}
      {due > 0 && (
        <Link
          href={`/${code}/review`}
          className="press mt-4 flex items-center gap-3 rounded-[24px] bg-peach-100 p-4"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-peach-600">
            <RotateCcw className="size-5" strokeWidth={2} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-bold">
              {due} phrase{due === 1 ? "" : "s"} to review
            </span>
            <span className="block text-[13px] text-ink-soft">Say them once more before they fade.</span>
          </span>
          <ChevronRight className="size-4 text-peach-600" />
        </Link>
      )}

      {/* Practice out loud */}
      {hydrated && daily && (
        <section aria-labelledby="home-practice" className="mt-16">
          <Heading id="home-practice">Practice out loud</Heading>
          <PracticeOutLoud
            key={daily.phrase.id}
            language={language}
            phrase={daily.phrase}
            lesson={daily.lesson}
            label={!started ? "Your first phrase" : another ? "Another phrase" : "Phrase of the day"}
            onAnother={started ? () => setAnother((n) => n + 1) : undefined}
          />
        </section>
      )}

      {/* Study — quiet tinted tiles, the character comes from type */}
      <section aria-labelledby="home-study" className="mt-16">
        <Heading id="home-study">Study the essentials</Heading>
        <div className="grid grid-cols-2 gap-3">
          {study.map((tile, i) => (
            <Link
              key={tile.href}
              href={tile.href}
              className={cn(
                "press flex flex-col rounded-[24px] p-5 tile-bg",
                tile.tile,
                // An odd tile out spans the row rather than leaving a hole.
                study.length % 2 === 1 && i === study.length - 1 ? "col-span-2 min-h-[132px]" : "min-h-[168px]"
              )}
            >
              <span
                lang={language.locale}
                className={cn(
                  "tile-fg truncate font-display leading-[1.05] font-extrabold tracking-[-0.035em]",
                  tile.hookCls
                )}
              >
                {tile.hook}
              </span>
              <span className="mt-auto pt-4">
                <span className="block text-[15px] font-bold">{tile.title}</span>
                <span className="block text-[13px] text-muted">{tile.desc}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Up next — a calm numbered list of the next unfinished lessons */}
      {upNext.length > 0 && (
        <section aria-labelledby="home-next" className="mt-16">
          <Heading id="home-next" link={{ href: `${base}/pad`, label: "View all" }}>
            Up next
          </Heading>
          <ol>
            {upNext.slice(0, 4).map((lesson, i) => (
              <li key={lesson.id}>
                <Link href={`/${code}/les/${lesson.id}`} className="group flex items-center gap-5 py-4">
                  <span
                    className={cn(
                      "w-10 font-display text-[28px] leading-none font-extrabold tracking-[-0.04em] tabular-nums",
                      i === 0 ? "text-brand-400" : "text-brand-300"
                    )}
                  >
                    {String(lessons.indexOf(lesson) + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span lang={language.locale} className="block truncate text-[16px] font-bold">
                      {lesson.title}
                    </span>
                    <span className="block truncate text-[13px] text-muted">
                      {lesson.titleEn} · {lesson.phrases.length} phrases
                    </span>
                  </span>
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-full transition-transform group-hover:scale-105",
                      i === 0 ? "bg-ink text-white" : "bg-soft text-ink"
                    )}
                  >
                    <Play className="ml-0.5 size-3.5 fill-current" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}

/** Section heading — calm, single weight, optional quiet link on the right. */
function Heading({
  id,
  children,
  link,
}: {
  id: string;
  children: React.ReactNode;
  link?: { href: string; label: string };
}) {
  return (
    <div className="mb-5 flex items-baseline justify-between">
      <h2 id={id} className="text-[20px] font-bold tracking-[-0.02em]">
        {children}
      </h2>
      {link && (
        <Link href={link.href} className="text-[14px] font-medium text-muted transition-colors hover:text-ink">
          {link.label}
        </Link>
      )}
    </div>
  );
}
