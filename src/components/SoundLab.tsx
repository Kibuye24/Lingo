"use client";

import { useState } from "react";
import { Lightbulb, TriangleAlert } from "lucide-react";
import AudioButton from "./AudioButton";
import SpeakCheck from "./SpeakCheck";
import { StudyEmpty, StudyHeading } from "./StudyBlocks";
import { cn } from "@/lib/cn";
import type { LanguageConfig } from "@/lib/types";

/**
 * The pronunciation lab: pick one hard sound, read how it is made and what
 * usually goes wrong, then work through its words one at a time — listen,
 * say it, see which parts landed.
 */
export default function SoundLab({ language }: { language: LanguageConfig }) {
  const { soundDrills, locale } = language;
  const [active, setActive] = useState(soundDrills[0]?.id ?? "");
  const [wordIndex, setWordIndex] = useState(0);

  const drillIndex = Math.max(0, soundDrills.findIndex((d) => d.id === active));
  const drill = soundDrills[drillIndex];
  if (!drill) {
    return (
      <StudyEmpty
        title="Sounds are on the way"
        body={`We're still writing the ${language.nameEn} sound drills. The lessons are ready in the meantime.`}
        href={`/${language.code}`}
        cta="Back to home"
      />
    );
  }
  const word = drill.words[wordIndex] ?? drill.words[0];

  const pick = (id: string) => {
    setActive(id);
    setWordIndex(0);
  };

  return (
    <>
      {/* Sound picker — one pill per sound, scrolling sideways on small screens */}
      <div
        role="tablist"
        aria-label="Sound"
        className="no-scrollbar -mx-6 mt-8 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {soundDrills.map((sound) => {
          const on = sound.id === drill.id;
          return (
            <button
              key={sound.id}
              type="button"
              role="tab"
              aria-selected={on}
              aria-label={sound.name}
              onClick={() => pick(sound.id)}
              lang={locale}
              className={cn(
                "press h-11 shrink-0 rounded-full px-5 font-display text-[16px] font-extrabold tracking-[-0.02em] transition-colors",
                on ? "bg-ink text-white" : "bg-soft text-ink hover:bg-soft-hover"
              )}
            >
              {sound.symbol}
            </button>
          );
        })}
      </div>

      <div key={drill.id} className="animate-rise">
        {/* The sound itself — the symbol is the hook */}
        <div
          className={cn(
            "tile-bg mt-6 flex min-h-[148px] flex-col rounded-[24px] p-5",
            `tile-${(drillIndex % 6) + 1}`
          )}
        >
          <span
            lang={locale}
            aria-hidden
            className="tile-fg font-display text-[64px] leading-none font-extrabold tracking-[-0.045em] break-words"
          >
            {drill.symbol}
          </span>
          <h2 className="mt-auto pt-5 text-[20px] font-bold tracking-[-0.02em]">{drill.name}</h2>
        </div>

        <div className="mt-3 flex gap-3.5 rounded-[24px] bg-soft p-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-brand-500">
            <Lightbulb className="size-[18px]" strokeWidth={2} />
          </span>
          <div className="min-w-0">
            <p className="text-[15px] font-bold">How to make it</p>
            <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{drill.how}</p>
          </div>
        </div>

        <div className="mt-3 flex gap-3.5 rounded-[24px] bg-peach-100 p-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-peach-600">
            <TriangleAlert className="size-[18px]" strokeWidth={2} />
          </span>
          <div className="min-w-0">
            <p className="text-[15px] font-bold text-peach-600">Common trap</p>
            <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{drill.trap}</p>
          </div>
        </div>

        {word && (
          <section aria-labelledby="sound-words-h" className="mt-12">
            <StudyHeading id="sound-words-h" aside={`${drill.words.length} words`}>
              Words
            </StudyHeading>
            <div className="flex flex-wrap gap-2">
              {drill.words.map((option, index) => {
                const on = option === word;
                return (
                  <button
                    key={option.target}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setWordIndex(index)}
                    className={cn(
                      "press rounded-[16px] px-3.5 py-2 text-left transition-colors",
                      on ? "bg-ink text-white" : "bg-soft text-ink hover:bg-soft-hover"
                    )}
                  >
                    <span
                      lang={locale}
                      className="block font-display text-[15px] font-bold tracking-[-0.02em]"
                    >
                      {option.target}
                    </span>
                    <span className={cn("block text-[12px]", on ? "text-white/65" : "text-muted")}>
                      {option.en}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-[28px] bg-cream p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p
                    lang={locale}
                    className="font-display text-[40px] leading-[1.05] font-extrabold tracking-[-0.04em] break-words"
                  >
                    {word.target}
                  </p>
                  <p className="mt-2 text-[16px] text-muted">{word.en}</p>
                </div>
                <AudioButton text={word.target} locale={locale} tone="white" withSlow />
              </div>
              <div className="mt-7">
                <SpeakCheck
                  key={`${drill.id}-${word.target}`}
                  target={word.target}
                  locale={locale}
                  hint="Listen twice before you speak. Copy the shape of the sound, not the spelling."
                />
              </div>
            </div>
          </section>
        )}

        {drill.tongueTwister && (
          <section aria-labelledby="sound-twister-h" className="mt-12">
            <StudyHeading id="sound-twister-h">When it starts feeling easy</StudyHeading>
            <div className="rounded-[24px] bg-cream p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <p
                  lang={locale}
                  className="min-w-0 font-display text-[22px] leading-[1.2] font-extrabold tracking-[-0.03em]"
                >
                  {drill.tongueTwister}
                </p>
                <AudioButton
                  text={drill.tongueTwister}
                  locale={locale}
                  size="sm"
                  tone="white"
                  withSlow
                />
              </div>
              <div className="mt-6">
                <SpeakCheck
                  key={`${drill.id}-twister`}
                  target={drill.tongueTwister}
                  locale={locale}
                />
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
