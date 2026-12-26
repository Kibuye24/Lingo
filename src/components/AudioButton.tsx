"use client";

import { useEffect, useState } from "react";
import { Turtle, Volume2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { loadVoices, prefetchSpeech, speak, speechSupported } from "@/lib/speech";

interface Props {
  text: string;
  /** BCP-47 tag of the language being learned. */
  locale: string;
  /** Also render a half-speed button — worth it for whole sentences. */
  withSlow?: boolean;
  size?: "sm" | "md";
  /** Tooltip for the normal-speed button; the control itself is icon-only. */
  label?: string;
  /** Tooltip for the slow button. */
  slowLabel?: string;
  /** "white" lifts the buttons off a tinted card; "soft" sits on the white page. */
  tone?: "soft" | "white";
}

type Mode = "normal" | "slow";

/**
 * Round listen buttons: a speaker for normal speed and, with `withSlow`, a
 * turtle for half speed. The one that is playing turns lilac and shows
 * equaliser bars. Both stay disabled until a voice is known to exist — a neural
 * voice from the server, or one of the device's own.
 */
export default function AudioButton({ text, locale, withSlow, size = "md", label, slowLabel, tone = "soft" }: Props) {
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState<Mode | null>(null);

  useEffect(() => {
    let alive = true;
    loadVoices().then(() => {
      if (!alive) return;
      setReady(speechSupported());
      // Have the neural clip waiting, so the first tap plays it at once.
      prefetchSpeech(text, locale);
    });
    return () => {
      alive = false;
    };
  }, [text, locale]);

  const play = (mode: Mode) => {
    // speak() first: it ends whatever was playing, which clears that button's state.
    let ended = false;
    speak(text, {
      locale,
      // 0.4 is genuinely slow — 0.6 still ran too fast to pick apart the sounds.
      // Normal speed follows Settings → Audio speed.
      rate: mode === "slow" ? 0.4 : undefined,
      onEnd: () => {
        ended = true;
        setPlaying(null);
      },
    });
    if (!ended) setPlaying(mode);
  };

  const button = (mode: Mode) => {
    const active = playing === mode;
    const Icon = mode === "slow" ? Turtle : Volume2;
    const tip = mode === "slow" ? slowLabel || "Slow" : label || "Listen";
    return (
      <button
        type="button"
        onClick={() => play(mode)}
        disabled={!ready}
        aria-label={mode === "slow" ? `Play "${text}" slowly` : `Play "${text}"`}
        title={ready ? tip : "No voice is available on this device yet"}
        className={cn(
          "press relative grid shrink-0 place-items-center rounded-full transition-colors disabled:opacity-45",
          size === "sm" ? "size-9" : "size-12",
          active
            ? "bg-brand-100 text-brand-500"
            : tone === "white"
              ? "bg-white text-ink shadow-soft hover:text-brand-500"
              : "bg-soft text-ink hover:bg-soft-hover"
        )}
      >
        {active && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-brand-300/40" />}
        {active ? (
          <span aria-hidden className="relative flex h-1/3 items-end gap-[3px]">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="h-full w-[3px] origin-bottom animate-[eq_0.9s_ease-in-out_infinite] rounded-full bg-current"
                style={{ animationDelay: `${i * 0.12}s` }}
              />
            ))}
          </span>
        ) : (
          <Icon className={cn("relative", size === "sm" ? "size-4" : "size-5")} strokeWidth={1.9} />
        )}
      </button>
    );
  };

  return (
    <div className={cn("inline-flex items-center", size === "sm" ? "gap-2" : "gap-2.5")}>
      {button("normal")}
      {withSlow && button("slow")}
    </div>
  );
}
