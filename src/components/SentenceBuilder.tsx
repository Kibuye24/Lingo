"use client";

import { useState } from "react";
import AudioButton from "./AudioButton";
import SpeakCheck from "./SpeakCheck";
import { StudyLabel } from "./StudyBlocks";
import { cn } from "@/lib/cn";
import { buildSentence, conjugate } from "@/lib/conjugate";
import { recordAttempt } from "@/lib/progress";
import type { LanguageConfig, SentenceDrill } from "@/lib/types";

/**
 * Pick a subject, a verb and an object; the app conjugates and you say it.
 *
 * The verb form is tinted separately from the rest of the sentence, so the
 * thing that changes when you switch subject is the thing your eye lands on.
 */
export default function SentenceBuilder({
  language,
  drill,
}: {
  language: LanguageConfig;
  drill: SentenceDrill;
}) {
  const [subjectIndex, setSubjectIndex] = useState(0);
  const [verbIndex, setVerbIndex] = useState(0);
  const [objectIndex, setObjectIndex] = useState(0);
  const { locale, code } = language;

  const subject = drill.subjects[subjectIndex];
  const verb = drill.verbs[verbIndex];
  const object = drill.objects[objectIndex];
  const sentence = buildSentence(subject, verb, object);

  const rest = sentence.target
    .replace(new RegExp(`^\\S+\\s+${sentence.verbForm}\\s*`), "")
    .trim();

  return (
    <div>
      <div className="space-y-5">
        <Picker
          label="Who"
          locale={locale}
          options={drill.subjects.map((s) => ({ key: s.target + s.en, main: s.target, sub: s.en }))}
          selected={subjectIndex}
          onSelect={setSubjectIndex}
        />
        <Picker
          label="Verb"
          locale={locale}
          options={drill.verbs.map((v) => ({
            key: v.infinitive,
            main: v.infinitive,
            sub: v.en,
          }))}
          selected={verbIndex}
          onSelect={setVerbIndex}
        />
        <Picker
          label="What"
          locale={locale}
          options={drill.objects.map((o) => ({ key: o.target, main: o.target, sub: o.en }))}
          selected={objectIndex}
          onSelect={setObjectIndex}
        />
      </div>

      <div className="mt-6 rounded-[28px] bg-cream p-6">
        <div className="flex items-start justify-between gap-4">
          <StudyLabel className="pt-1">Your sentence</StudyLabel>
          <AudioButton text={sentence.target} locale={locale} size="sm" tone="white" withSlow />
        </div>
        <p
          lang={locale}
          className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.035em] sm:text-[38px]"
        >
          <span>{subject.target.charAt(0).toUpperCase() + subject.target.slice(1)} </span>
          <span className="text-brand-500">{sentence.verbForm}</span>
          <span> {rest}</span>
        </p>
        <p className="mt-2 text-[16px] text-muted">{sentence.en}</p>

        <p className="mt-4 text-[13px] leading-relaxed text-muted">
          <span lang={locale} className="font-semibold text-ink-soft">
            {verb.infinitive}
          </span>{" "}
          → stem{" "}
          <span lang={locale} className="font-semibold text-ink-soft">
            {verb.stem}
          </span>{" "}
          →{" "}
          <span lang={locale} className="font-bold text-brand-500">
            {sentence.verbForm}
          </span>
          {subject.person === "ik" && " (bare stem for ik)"}
          {subject.person === "jij" && " (stem + t)"}
          {subject.person === "hij" && " (stem + t)"}
          {(subject.person === "wij" ||
            subject.person === "jullie" ||
            subject.person === "zij") &&
            " (back to the infinitive)"}
        </p>

        <div className="mt-6">
          <SpeakCheck
            key={sentence.target}
            target={sentence.target}
            locale={locale}
            onScored={(attempt) =>
              recordAttempt(code, `bouw-${drill.id}`, drill.id, attempt.score)
            }
          />
        </div>
      </div>

      <div className="mt-3 rounded-[24px] bg-soft p-5">
        <StudyLabel>
          Every form of{" "}
          <span lang={locale} className="text-ink">
            {verb.infinitive}
          </span>
        </StudyLabel>
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
          {drill.subjects.map((option) => (
            <p
              key={option.target + option.en}
              lang={locale}
              className={cn(
                "font-display text-[15px] tracking-[-0.02em]",
                option === subject ? "text-brand-500" : "text-ink"
              )}
            >
              <span className={option === subject ? "font-medium" : "font-medium text-muted"}>
                {option.target}
              </span>{" "}
              <span className="font-extrabold">{conjugate(verb, option.person)}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function Picker({
  label,
  locale,
  options,
  selected,
  onSelect,
}: {
  label: string;
  locale: string;
  options: { key: string; main: string; sub: string }[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div>
      <StudyLabel>{label}</StudyLabel>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option, index) => {
          const on = selected === index;
          return (
            <button
              key={option.key}
              type="button"
              aria-pressed={on}
              onClick={() => onSelect(index)}
              className={cn(
                "press rounded-[16px] px-3.5 py-2 text-left transition-colors",
                on ? "bg-ink text-white" : "bg-soft text-ink hover:bg-soft-hover"
              )}
            >
              <span lang={locale} className="block font-display text-[15px] font-bold tracking-[-0.02em]">
                {option.main}
              </span>
              <span className={cn("block text-[12px]", on ? "text-white/65" : "text-muted")}>
                {option.sub}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
