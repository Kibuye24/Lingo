"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Coffee } from "lucide-react";
import AudioButton from "./AudioButton";
import { PlayerBar, PlayerFrame, PlayerTop } from "./LessonRunner";
import SpeakCheck from "./SpeakCheck";
import { allPhrases } from "@/content";
import { feedbackComplete, feedbackCorrect, feedbackWrong } from "@/lib/feedback";
import { useHydrated } from "@/lib/hooks";
import { duePhraseIds, progressSnapshot, recordAttempt } from "@/lib/progress";
import type { Attempt } from "@/lib/scoring";
import type { LanguageConfig } from "@/lib/types";

const PRIMARY =
  "press flex h-14 w-full items-center justify-center rounded-full bg-ink text-[16px] font-bold text-white transition-colors hover:bg-ink-soft";

/**
 * The review player. Phrases come back just before they'd be forgotten: the
 * learner sees the English, says the phrase from memory, then checks it
 * against the answer. Each scored attempt reschedules the phrase, with a
 * sound and a buzz for how it went, and finishing the queue gets a fanfare.
 */
export default function ReviewSession({ language }: { language: LanguageConfig }) {
  const hydrated = useHydrated();
  const [position, setPosition] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [scores, setScores] = useState<number[]>([]);
  const { locale, code } = language;
  const homeHref = `/${code}`;

  const catalogue = useMemo(() => allPhrases(language), [language]);

  // Fixed for the whole session: answering reschedules phrases, and the queue
  // must not reshuffle underneath the learner as they work through it.
  const queue = useMemo(
    () => (hydrated ? duePhraseIds(progressSnapshot(), code) : null),
    [hydrated, code]
  );

  if (queue === null) return <div className="h-40" />;

  if (!queue.length) {
    return (
      <PlayerFrame>
        <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-soft text-ink">
            <Coffee className="size-7" strokeWidth={1.8} />
          </span>
          <h1 className="mt-8 text-[38px] leading-[1.05] font-extrabold tracking-[-0.04em]">
            Nothing due <span className="text-ghost">right now</span>
          </h1>
          <p className="mt-3 max-w-[34ch] text-[16px] leading-relaxed text-muted">
            Learn a new lesson and come back tomorrow — that gap is what makes it stick.
          </p>
        </div>
        <PlayerBar>
          <Link href={homeHref} className={PRIMARY}>
            Back home
          </Link>
        </PlayerBar>
      </PlayerFrame>
    );
  }

  if (position >= queue.length) {
    const average = Math.round(scores.reduce((a, b) => a + b, 0) / (scores.length || 1));
    const stats = [
      { k: "Phrases", v: queue.length },
      { k: "Spoken", v: scores.length },
      { k: "Avg. score", v: scores.length ? `${average}%` : "—" },
    ];
    return (
      <PlayerFrame>
        <div className="flex-1 pt-[max(env(safe-area-inset-top),40px)] pb-10 sm:pt-20">
          <span className="grid size-16 animate-[pop_0.5s_var(--ease-out-soft)] place-items-center rounded-full bg-brand-500 text-white">
            <Check className="size-8" strokeWidth={2.6} />
          </span>
          <p className="mt-8 text-[15px] text-muted">Review complete</p>
          <h1 className="mt-1 text-[38px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[44px]">
            All caught up
          </h1>
          <p className="mt-2 text-[16px] leading-relaxed text-muted">
            {scores.length
              ? `Average intelligibility this session: ${average}%.`
              : "Every phrase has been rescheduled for when you’ll need it next."}
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-6">
            {stats.map(({ k, v }) => (
              <div key={k}>
                <dd className="font-display text-[34px] leading-none font-extrabold tracking-[-0.04em]">{v}</dd>
                <dt className="mt-1.5 text-[13px] text-muted">{k}</dt>
              </div>
            ))}
          </dl>
        </div>
        <PlayerBar>
          <Link href={homeHref} className={PRIMARY}>
            Continue
          </Link>
        </PlayerBar>
      </PlayerFrame>
    );
  }

  const top = (
    <PlayerTop
      closeHref={homeHref}
      closeLabel="Leave review"
      value={position / queue.length}
      current={position + 1}
      total={queue.length}
    />
  );

  const phraseId = queue[position];
  const entry = catalogue.find(({ phrase }) => phrase.id === phraseId);

  // Dialogue-turn records have no catalogue entry — skip them cleanly.
  if (!entry) {
    return (
      <PlayerFrame>
        {top}
        <div className="flex flex-1 items-center justify-center py-16 text-center">
          <p className="max-w-[30ch] text-[16px] leading-relaxed text-muted">
            This one was a line from a lesson dialogue — nothing to review here.
          </p>
        </div>
        <PlayerBar>
          <button type="button" onClick={() => setPosition((p) => p + 1)} className={PRIMARY}>
            Continue
          </button>
        </PlayerBar>
      </PlayerFrame>
    );
  }

  const { phrase, lesson } = entry;

  const onScored = (attempt: Attempt) => {
    recordAttempt(code, phrase.id, lesson.id, attempt.score);
    // 65 is the pass mark the review schedule uses (see progress.ts).
    if (attempt.score >= 65) feedbackCorrect();
    else feedbackWrong();
    setScores((list) => [...list, attempt.score]);
    setRevealed(true);
  };

  const advance = () => {
    if (position + 1 >= queue.length) feedbackComplete();
    setPosition((p) => p + 1);
    setRevealed(false);
  };

  return (
    <PlayerFrame>
      {top}
      <p className="mt-4 text-[13px] text-muted">
        Review · from{" "}
        <Link href={`/${code}/les/${lesson.id}`} lang={locale} className="font-medium text-ink-soft hover:text-brand-500">
          {lesson.title}
        </Link>
      </p>

      <section className="flex-1 pt-8 pb-6 sm:pt-12">
        <p className="text-[15px] text-muted">Say this in {language.nameEn}</p>
        <h1 className="mt-3 text-[38px] leading-[1.05] font-extrabold tracking-[-0.04em] sm:text-[44px]">
          {phrase.en}
        </h1>

        <div className="mt-12">
          <SpeakCheck key={phrase.id} target={phrase.target} locale={locale} size="lg" onScored={onScored} />
        </div>

        {!revealed && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="press inline-flex h-9 items-center rounded-full bg-soft px-4 text-[13px] font-semibold text-ink hover:bg-soft-hover"
            >
              I don’t know — show me
            </button>
          </div>
        )}

        {revealed && (
          <div className="mt-6 animate-rise rounded-[24px] bg-cream p-5">
            <p className="text-[13px] font-bold text-peach-600">Answer</p>
            <p lang={locale} className="mt-1 font-display text-[26px] leading-[1.1] font-extrabold tracking-[-0.03em]">
              {phrase.target}
            </p>
            {phrase.say && <p className="mt-1.5 text-[14px] text-ink-soft">Say it like {phrase.say}</p>}
            <div className="mt-4">
              <AudioButton text={phrase.target} locale={locale} tone="white" withSlow />
            </div>
          </div>
        )}
      </section>

      <PlayerBar>
        <button type="button" onClick={advance} className={PRIMARY}>
          Continue
        </button>
      </PlayerBar>
    </PlayerFrame>
  );
}
