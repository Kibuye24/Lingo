"use client";

import { useState } from "react";
import { AudioLines, ChevronDown, Lightbulb } from "lucide-react";
import AudioButton from "./AudioButton";
import SpeakCheck from "./SpeakCheck";
import { cn } from "@/lib/cn";
import { speak } from "@/lib/speech";
import type { LanguageConfig, Phrase } from "@/lib/types";
import type { Attempt } from "@/lib/scoring";

interface Props {
  language: LanguageConfig;
  phrase: Phrase;
  onScored?: (attempt: Attempt) => void;
}

/**
 * One phrase, taught whole: the phrase in big type, its meaning, listen
 * buttons, how to say it, then the mic. The gloss and the pattern drill are
 * behind disclosure so the default experience stays "hear it, say it" rather
 * than turning into a grammar table.
 */
export default function PhraseStep({ language, phrase, onScored }: Props) {
  const [showGloss, setShowGloss] = useState(false);
  const [slot, setSlot] = useState(0);

  const { locale } = language;
  const pattern = phrase.pattern;
  const drillTarget = pattern ? pattern.slots[slot].target : phrase.target;
  // "hoy, hoo GHAAT ut — the g is…": the respelling stands out, the remark reads as prose.
  const [sayLike, ...sayRemark] = (phrase.say ?? "").split(" — ");

  return (
    <div>
      <h2 lang={locale} className="text-[38px] leading-[1.05] font-extrabold tracking-[-0.04em] sm:text-[44px]">
        {phrase.target}
      </h2>
      <p className="mt-3 text-[18px] text-muted">{phrase.en}</p>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <AudioButton text={phrase.target} locale={locale} withSlow />
        {phrase.register && phrase.register !== "neutral" && (
          <span className="inline-flex h-8 items-center rounded-full bg-soft px-3 text-[13px] font-medium text-ink-soft">
            {phrase.register}
          </span>
        )}
      </div>

      {phrase.say && (
        <div className="mt-8 flex gap-3 rounded-[24px] bg-cream p-5">
          <AudioLines className="mt-0.5 size-5 shrink-0 text-peach-600" strokeWidth={1.9} />
          <p className="text-[15px] leading-relaxed text-ink-soft">
            Say it like <span className="font-bold text-ink">{sayLike}</span>
            {sayRemark.length > 0 && ` — ${sayRemark.join(" — ")}`}
          </p>
        </div>
      )}

      {phrase.note && (
        <div className="mt-3 flex gap-3 rounded-[24px] bg-soft p-5">
          <Lightbulb className="mt-0.5 size-5 shrink-0 text-muted" strokeWidth={1.9} />
          <p className="text-[15px] leading-relaxed text-ink-soft">{phrase.note}</p>
        </div>
      )}

      <div className="mt-5">
        <button
          type="button"
          onClick={() => setShowGloss((open) => !open)}
          aria-expanded={showGloss}
          className="press inline-flex h-9 items-center gap-1.5 rounded-full bg-soft pr-3 pl-4 text-[13px] font-semibold text-ink hover:bg-soft-hover"
        >
          Word by word
          <ChevronDown className={cn("size-4 transition-transform duration-300", showGloss && "rotate-180")} />
        </button>
        {showGloss && (
          <>
            <div className="mt-3 flex flex-wrap gap-2">
              {phrase.gloss.map((part, index) => (
                <button
                  type="button"
                  key={`${part.target}-${index}`}
                  onClick={() => speak(part.target, { locale, rate: 0.85 })}
                  aria-label={`Play "${part.target}"`}
                  className="press rounded-2xl bg-cream px-3.5 py-2 text-left hover:bg-soft-hover"
                >
                  <span lang={locale} className="block font-display text-[15px] font-bold tracking-[-0.02em]">
                    {part.target}
                  </span>
                  <span className="block text-[12px] text-muted">{part.en}</span>
                </button>
              ))}
            </div>
            <p className="mt-2 text-[12px] text-muted">Tap a word to hear it.</p>
          </>
        )}
      </div>

      {pattern && (
        <div className="mt-8 rounded-[24px] bg-cream p-5">
          <p className="text-[13px] font-bold text-peach-600">Same shape, new meaning</p>
          <p lang={locale} className="mt-1 font-display text-[20px] font-bold tracking-[-0.02em]">
            {pattern.template}
          </p>
          <p className="text-[14px] text-muted">{pattern.templateEn}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {pattern.slots.map((option, index) => (
              <button
                type="button"
                key={option.target}
                onClick={() => setSlot(index)}
                aria-pressed={slot === index}
                className={cn(
                  "press rounded-2xl px-3.5 py-2 text-left transition-colors",
                  slot === index ? "bg-ink text-white" : "bg-white text-ink shadow-soft hover:bg-soft"
                )}
              >
                <span lang={locale} className="block font-display text-[15px] font-bold tracking-[-0.02em]">
                  {option.target}
                </span>
                <span className={cn("block text-[12px]", slot === index ? "text-white/65" : "text-muted")}>
                  {option.en}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-4">
            <AudioButton text={drillTarget} locale={locale} size="sm" tone="white" withSlow />
          </div>
        </div>
      )}

      <div className="mt-10">
        {pattern && (
          <p className="mb-5 text-center text-[14px] text-muted">
            Now you say it:{" "}
            <span lang={locale} className="font-display font-bold text-ink">
              {drillTarget}
            </span>
          </p>
        )}
        <SpeakCheck
          key={drillTarget}
          target={drillTarget}
          locale={locale}
          size="lg"
          onScored={onScored}
          hint="Speak at a normal pace — the recogniser copes better with real rhythm than with careful robot speech."
        />
      </div>
    </div>
  );
}
