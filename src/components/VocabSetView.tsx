"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import AudioButton from "./AudioButton";
import SpeakCheck from "./SpeakCheck";
import { StudyHeading } from "./StudyBlocks";
import { cn } from "@/lib/cn";
import { recordAttempt } from "@/lib/progress";
import type { LanguageConfig, VocabSet } from "@/lib/types";

const MODES = [
  { id: "browse", label: "Browse" },
  { id: "drill", label: "Practise" },
] as const;

/**
 * A word set in two modes: browse the whole list, or drill one word at a time.
 *
 * Nouns are always rendered with their article attached, because that is the
 * unit that has to be memorised — "het boek", never "boek".
 */
export default function VocabSetView({
  language,
  set,
}: {
  language: LanguageConfig;
  set: VocabSet;
}) {
  const [mode, setMode] = useState<"browse" | "drill">("browse");
  const [index, setIndex] = useState(0);
  const { locale, code } = language;

  const item = set.items[index];
  const spoken = (i: (typeof set.items)[number]) =>
    i.article ? `${i.article} ${i.target}` : i.target;

  return (
    <>
      {/* Browse / Practise — quiet segmented control */}
      <div
        role="tablist"
        aria-label="Mode"
        className="relative mt-8 grid h-12 grid-cols-2 rounded-full bg-soft p-1 sm:max-w-[360px]"
      >
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-soft transition-transform duration-500 ease-[var(--ease-out-soft)]",
            mode === "drill" && "translate-x-full"
          )}
        />
        {MODES.map((option) => (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={mode === option.id}
            onClick={() => setMode(option.id)}
            className={cn(
              "relative z-10 rounded-full text-[15px] font-semibold transition-colors",
              mode === option.id ? "text-ink" : "text-muted hover:text-ink"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      {mode === "browse" ? (
        <ul key="browse" className="mt-8 grid animate-rise grid-cols-2 gap-2.5 sm:grid-cols-3">
          {set.items.map((entry, i) => (
            <li key={entry.target} className="flex flex-col rounded-[20px] bg-cream p-4">
              <span className="flex items-start justify-between gap-2">
                <span
                  aria-hidden
                  className="font-display text-[22px] leading-none font-extrabold tracking-[-0.04em] text-ghost/70 tabular-nums"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <AudioButton text={spoken(entry)} locale={locale} size="sm" tone="white" />
              </span>
              <span
                lang={locale}
                className="mt-4 block font-display text-[19px] leading-tight font-bold tracking-[-0.02em] break-words"
              >
                {entry.article && <span className="text-brand-500">{entry.article} </span>}
                {entry.target}
              </span>
              <span className="mt-0.5 block text-[13px] text-muted">{entry.en}</span>
              {entry.plural && (
                <span className="mt-2 block text-[12px] text-muted">
                  plural{" "}
                  <span lang={locale} className="font-semibold text-ink-soft">
                    {/* One plural article in Dutch and French; Spanish has two, so none is shown. */}
                    {locale.startsWith("nl") ? "de " : locale.startsWith("fr") ? "les " : ""}
                    {entry.plural}
                  </span>
                </span>
              )}
              {entry.say && (
                <span className="mt-2 block text-[12px] text-muted">
                  say <span className="font-semibold text-ink-soft">{entry.say}</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div key="drill" className="mt-8 max-w-[520px] animate-rise">
          {/* Position — one segment per word */}
          <div className="flex gap-1" aria-hidden>
            {set.items.map((entry, i) => (
              <span
                key={entry.target}
                className={cn("h-[5px] flex-1 rounded-full", i <= index ? "bg-brand-400" : "bg-track")}
              />
            ))}
          </div>
          <p className="mt-2.5 text-[13px] text-muted">
            Word {index + 1} of {set.items.length}
          </p>

          <div className="mt-6 rounded-[28px] bg-cream px-6 pt-6 pb-7">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p
                  lang={locale}
                  className="font-display text-[40px] leading-[1.05] font-extrabold tracking-[-0.04em] break-words"
                >
                  {item.article && <span className="text-brand-500">{item.article} </span>}
                  {item.target}
                </p>
                <p className="mt-2 text-[17px] text-muted">{item.en}</p>
                {item.say && (
                  <p className="mt-1 text-[13px] text-muted">
                    say <span className="font-semibold text-ink-soft">{item.say}</span>
                  </p>
                )}
              </div>
              <AudioButton text={spoken(item)} locale={locale} tone="white" withSlow />
            </div>

            <div className="mt-7">
              <SpeakCheck
                key={item.target}
                target={spoken(item)}
                locale={locale}
                onScored={(attempt) =>
                  recordAttempt(code, `vocab-${set.id}-${item.target}`, set.id, attempt.score)
                }
                hint={item.article ? "Say the article too — it's part of the word." : undefined}
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
              className="press flex h-14 items-center justify-center gap-2 rounded-full bg-soft text-[16px] font-semibold text-ink transition-colors hover:bg-soft-hover disabled:opacity-40"
            >
              <ArrowLeft className="size-4" /> Back
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => Math.min(set.items.length - 1, i + 1))}
              disabled={index === set.items.length - 1}
              className="press flex h-14 items-center justify-center gap-2 rounded-full bg-ink text-[16px] font-bold text-white transition-colors hover:bg-ink-soft disabled:opacity-40"
            >
              Next <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      )}

      {set.examples && set.examples.length > 0 && (
        <section aria-labelledby="sentences-h" className="mt-12">
          <StudyHeading id="sentences-h">In a sentence</StudyHeading>
          <ul className="space-y-2.5">
            {set.examples.map((example) => (
              <li
                key={example.target}
                className="flex items-center gap-3 rounded-[20px] bg-cream px-5 py-4"
              >
                <span className="min-w-0 flex-1">
                  <span
                    lang={locale}
                    className="block font-display text-[17px] font-bold tracking-[-0.02em]"
                  >
                    {example.target}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-muted">{example.en}</span>
                </span>
                <AudioButton text={example.target} locale={locale} size="sm" tone="white" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
