"use client";

import { useState } from "react";
import { Lightbulb } from "lucide-react";
import AudioButton from "./AudioButton";
import SpeakCheck from "./SpeakCheck";
import { cn } from "@/lib/cn";
import { PRONOUNS, futureForm, imperfectumForm, perfectumForm, presentForm } from "@/lib/conjugate";
import { recordAttempt } from "@/lib/progress";
import type { LanguageConfig, Person, VerbEntry } from "@/lib/types";

interface Tense {
  id: "present" | "imperfectum" | "future" | "perfectum";
  tab: string;
  title: string;
  titleEn: string;
  blurb: string;
  form: (verb: VerbEntry, person: Person) => string;
}

const TENSES: Tense[] = [
  {
    id: "present",
    tab: "Present",
    title: "Tegenwoordige tijd",
    titleEn: "Present",
    blurb: "What's happening now, or happens regularly.",
    form: presentForm,
  },
  {
    id: "imperfectum",
    tab: "Past",
    title: "Onvoltooid verleden tijd",
    titleEn: "Simple past",
    blurb: "A past habit or a story you're narrating step by step.",
    form: imperfectumForm,
  },
  {
    id: "perfectum",
    tab: "Perfect",
    title: "Voltooid tegenwoordige tijd",
    titleEn: "Present perfect",
    blurb: "The tense Dutch actually reaches for in speech to mean 'I did X'.",
    form: perfectumForm,
  },
  {
    id: "future",
    tab: "Future",
    title: "Toekomende tijd",
    titleEn: "Future",
    blurb: "What will happen — zullen plus the plain infinitive.",
    form: futureForm,
  },
];

function capitalise(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/**
 * One tense at a time, chosen by a sticky segmented control.
 *
 * The four tenses stacked ran to a long scroll — you'd lose the verb you were
 * studying before reaching its future form. Tabs keep every tense one tap
 * away and the paradigm always on screen.
 */
export default function VerbConjugationView({
  language,
  verb,
}: {
  language: LanguageConfig;
  verb: VerbEntry;
}) {
  const { locale, code } = language;
  const [activeId, setActiveId] = useState<Tense["id"]>("present");
  const activeIndex = Math.max(0, TENSES.findIndex((t) => t.id === activeId));
  const tense = TENSES[activeIndex];
  const example = verb.examples[tense.id];

  return (
    <>
      {verb.note && (
        <aside className="mt-8 flex gap-3.5 rounded-[24px] bg-soft p-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-brand-500">
            <Lightbulb className="size-[18px]" strokeWidth={2} />
          </span>
          <p className="min-w-0 self-center text-[15px] leading-relaxed text-ink-soft">{verb.note}</p>
        </aside>
      )}

      {/* Sticky tense selector */}
      <div className="sticky top-0 z-10 -mx-6 mt-6 bg-white/90 px-6 py-3 backdrop-blur-md sm:-mx-8 sm:px-8">
        <div role="tablist" aria-label="Tense" className="relative grid h-12 grid-cols-4 rounded-full bg-soft p-1">
          <span
            aria-hidden
            className="absolute inset-y-1 left-1 w-[calc(25%-2px)] rounded-full bg-white shadow-soft transition-transform duration-500 ease-[var(--ease-out-soft)]"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
          {TENSES.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === activeId}
              onClick={() => setActiveId(t.id)}
              className={cn(
                "relative z-10 rounded-full text-[14px] font-semibold transition-colors",
                t.id === activeId ? "text-ink" : "text-muted hover:text-ink"
              )}
            >
              {t.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 animate-rise" key={tense.id}>
        <div className="flex items-baseline justify-between gap-3">
          <h2 lang={locale} className="text-[20px] font-bold tracking-[-0.02em]">
            {tense.title}
          </h2>
          <span className="shrink-0 text-[13px] text-muted">{tense.titleEn}</span>
        </div>
        <p className="mt-1 text-[15px] leading-relaxed text-muted">{tense.blurb}</p>

        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {PRONOUNS.map(({ person, target, en }) => {
            const form = tense.form(verb, person);
            const sentence = `${capitalise(target)} ${form}.`;
            return (
              <li
                key={person}
                className="flex items-center justify-between gap-3 rounded-[18px] bg-soft py-2.5 pr-2.5 pl-4"
              >
                <span className="min-w-0">
                  <span lang={locale} className="block font-display text-[17px] tracking-[-0.02em]">
                    <span className="font-medium text-muted">{target} </span>
                    <span className="font-extrabold text-ink">{form}</span>
                  </span>
                  <span className="block truncate text-[13px] text-muted">{en}</span>
                </span>
                <AudioButton text={sentence} locale={locale} size="sm" tone="white" />
              </li>
            );
          })}
        </ul>

        <section aria-labelledby="verb-example-h" className="mt-10">
          <h3 id="verb-example-h" className="mb-4 text-[20px] font-bold tracking-[-0.02em]">
            In a sentence
          </h3>
          <div className="rounded-[24px] bg-cream p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p
                  lang={locale}
                  className="font-display text-[24px] leading-[1.15] font-extrabold tracking-[-0.03em]"
                >
                  {example.target}
                </p>
                <p className="mt-1.5 text-[15px] text-muted">{example.en}</p>
              </div>
              <AudioButton text={example.target} locale={locale} size="sm" tone="white" withSlow />
            </div>
            <div className="mt-6">
              <SpeakCheck
                key={`${verb.id}-${tense.id}`}
                target={example.target}
                locale={locale}
                onScored={(attempt) =>
                  recordAttempt(code, `verb-${verb.id}-${tense.id}`, `werkwoorden`, attempt.score)
                }
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
