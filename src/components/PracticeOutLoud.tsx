"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, LoaderCircle, Mic, RefreshCw, Square, Volume2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { useHydrated } from "@/lib/hooks";
import { recordAttempt } from "@/lib/progress";
import { scoreAttempt, type Attempt } from "@/lib/scoring";
import { listen, loadVoices, recognitionSupported, speak, speechSupported, type Listener } from "@/lib/speech";
import type { LanguageConfig, Lesson, Phrase } from "@/lib/types";

const GOAL = 3;
const PASS = 65;
const BARS = [30, 55, 80, 45, 95, 60, 35, 70, 50, 85, 40, 65];

/** Per-day, per-phrase counter so the "3 times today" goal survives a reload. */
function useDailyCount(key: string) {
  const storageKey = `lingo.said.${new Date().toISOString().slice(0, 10)}.${key}`;
  const [count, setCount] = useState(() => {
    try {
      return Number(window.localStorage.getItem(storageKey)) || 0;
    } catch {
      return 0;
    }
  });
  const bump = () =>
    setCount((current) => {
      const next = current + 1;
      try {
        window.localStorage.setItem(storageKey, String(next));
      } catch {
        // Storage unavailable — the count still works for this visit.
      }
      return next;
    });
  return [count, bump] as const;
}

interface Props {
  language: LanguageConfig;
  phrase: Phrase;
  lesson: Lesson;
  label: string;
  /** Show a different phrase. */
  onAnother?: () => void;
}

/**
 * One phrase with Listen and Speak. Speaking runs real recognition and scores
 * the attempt; an understandable attempt counts toward today's three, and
 * every attempt feeds the same spaced-repetition record a lesson would.
 *
 * Callers pass `key={phrase.id}` so a new phrase starts clean.
 */
export default function PracticeOutLoud({ language, phrase, lesson, label, onAnother }: Props) {
  const hydrated = useHydrated();
  const [count, bump] = useDailyCount(`${language.code}.${phrase.id}`);
  const [listening, setListening] = useState(false);
  /** A recording is being transcribed (browsers without their own recogniser). */
  const [processing, setProcessing] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [canListen, setCanListen] = useState(false);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [error, setError] = useState<string | null>(null);
  const listener = useRef<Listener | null>(null);
  /** The learner pressed stop: an empty result is then their choice, not a failure. */
  const stopped = useRef(false);

  const canSpeak = hydrated && recognitionSupported();
  const done = count >= GOAL;

  useEffect(() => {
    let alive = true;
    loadVoices().then(() => alive && setCanListen(speechSupported()));
    return () => {
      alive = false;
      listener.current?.cancel();
    };
  }, []);

  const start = useCallback(() => {
    setError(null);
    setAttempt(null);
    setListening(true);
    stopped.current = false;
    listener.current = listen({
      locale: language.locale,
      onProcessing: () => {
        setListening(false);
        setProcessing(true);
      },
      onFinal: (text) => {
        setListening(false);
        setProcessing(false);
        if (!text) {
          if (!stopped.current) setError("Didn’t catch anything — try again a little louder.");
          return;
        }
        const scored = scoreAttempt(phrase.target, text);
        setAttempt(scored);
        recordAttempt(language.code, phrase.id, lesson.id, scored.score);
        if (scored.score >= PASS) bump();
      },
      onError: (message) => {
        setListening(false);
        setProcessing(false);
        setError(message);
      },
    });
    // `bump` is stable in behaviour; listing it would restart nothing useful.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, phrase, lesson]);

  // The button leaves "listening" at once; the result (if any) follows.
  const stop = () => {
    stopped.current = true;
    listener.current?.stop();
    setListening(false);
  };

  const message = listening
    ? "Listening… say it clearly."
    : processing
      ? "Working out what you said…"
      : error
        ? error
        : attempt && attempt.score < PASS
          ? `Heard “${attempt.transcript}”. Listen once more, then try again.`
          : count === 0
            ? `Say it out loud ${GOAL} times today.`
            : done
              ? "Three times — it’s sticking. Come back tomorrow for a new one."
              : `Nice! ${GOAL - count} more ${GOAL - count === 1 ? "time" : "times"} to go.`;

  return (
    <div className="relative rounded-[28px] bg-cream p-6 ring-1 ring-black/[0.04]">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] font-bold text-peach-600">{label}</p>
        {onAnother && (
          <button
            type="button"
            onClick={onAnother}
            className="press group inline-flex h-8 items-center gap-1.5 rounded-full bg-white/80 px-3 text-[12px] font-semibold text-ink ring-1 ring-peach-200 hover:bg-white"
          >
            <RefreshCw className="size-3.5 transition-transform duration-500 group-hover:rotate-180" /> Another
          </button>
        )}
      </div>
      <p lang={language.locale} className="mt-1 font-display text-[28px] leading-[1.05] font-extrabold tracking-[-0.035em]">
        {phrase.target}
      </p>
      <p className="mt-1.5 text-[15px] text-ink-soft">{phrase.en}</p>

      {/* Daily goal */}
      <div className="mt-5 flex items-center gap-2.5" aria-label={`Said ${Math.min(count, GOAL)} of ${GOAL} times today`}>
        <span className="flex gap-1.5">
          {Array.from({ length: GOAL }, (_, i) => (
            <span
              key={i}
              className={cn(
                "grid size-6 place-items-center rounded-full transition-all duration-300",
                i < count ? "bg-peach-500 text-white" : "bg-white/70 ring-1 ring-peach-200"
              )}
            >
              {i < count && <Check className="size-3.5 animate-[pop_0.35s]" strokeWidth={3} />}
            </span>
          ))}
        </span>
        <span aria-live="polite" className={cn("text-[13px] leading-snug", error ? "text-bad" : "text-ink-soft")}>
          {message}
        </span>
      </div>

      {/* Controls */}
      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            let ended = false;
            speak(phrase.target, {
              locale: language.locale,
              onEnd: () => {
                ended = true;
                setPlaying(false);
              },
            });
            if (!ended) setPlaying(true);
          }}
          disabled={!canListen}
          aria-label="Listen"
          title={canListen ? "Listen" : `No ${language.nameEn} voice is available on this device`}
          className={cn(
            "press relative grid size-14 shrink-0 place-items-center rounded-full bg-white text-ink shadow-soft transition-colors hover:text-brand-500 disabled:opacity-50",
            playing && "text-brand-500"
          )}
        >
          {playing && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-brand-300/40" />}
          <Volume2 className="relative size-6" />
        </button>

        <button
          type="button"
          onClick={listening ? stop : start}
          disabled={!canSpeak || processing}
          aria-pressed={listening}
          aria-label={listening ? "Stop speaking" : "Speak"}
          className={cn(
            "press relative flex h-14 flex-1 items-center justify-center gap-3 rounded-full px-5 text-[16px] font-bold text-white transition-colors duration-300 disabled:opacity-50",
            listening ? "bg-brand-500" : "bg-ink hover:bg-ink-soft"
          )}
        >
          {listening && <span aria-hidden className="absolute -inset-1 animate-ping rounded-full bg-brand-400/30" />}
          {listening ? (
            <>
              <span aria-hidden className="relative flex h-6 items-center gap-[3px]">
                {BARS.map((h, i) => (
                  <span
                    key={i}
                    className="w-[3px] animate-[eq_0.8s_ease-in-out_infinite] rounded-full bg-white"
                    style={{ height: `${h}%`, animationDelay: `${i * 0.07}s` }}
                  />
                ))}
              </span>
              <span className="relative flex items-center gap-2">
                <Square className="size-3.5 fill-current" /> Stop
              </span>
            </>
          ) : (
            <>
              <span className="grid size-9 place-items-center rounded-full bg-white/12 ring-1 ring-white/20">
                {processing ? (
                  <LoaderCircle className="size-[18px] animate-spin text-white" strokeWidth={2} />
                ) : (
                  <Mic className="size-[18px] text-white" strokeWidth={2} />
                )}
              </span>
              {processing ? "One moment…" : "Tap to speak"}
            </>
          )}
        </button>
      </div>
      {hydrated && !canSpeak && (
        <p className="mt-3 text-center text-[12px] text-ink-soft/70">
          This browser can’t use the microphone. Listening still works here.
        </p>
      )}
    </div>
  );
}
