"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LoaderCircle, Mic, MicOff, Square } from "lucide-react";
import { cn } from "@/lib/cn";
import { listen, recognitionSupported, type Listener } from "@/lib/speech";
import { useHydrated } from "@/lib/hooks";
import { scoreAttempt, verdictLabel, type Attempt } from "@/lib/scoring";

const BARS = [30, 55, 80, 45, 95, 60, 35, 70, 50, 85, 40, 65];

interface Props {
  /**
   * The phrase the learner is trying to say. Callers pass `key={target}` so a
   * new target remounts the component and clears the previous verdict.
   */
  target: string;
  /** BCP-47 tag of the language being learned. */
  locale: string;
  onScored?: (attempt: Attempt) => void;
  /** Shown under the button before the first attempt. */
  hint?: string;
  /** Label beside (or under) the mic, e.g. "Say it". */
  sayLabel?: string;
  /** Read to screen readers while the equaliser shows. */
  listeningLabel?: string;
  /**
   * "md" is a compact row — mic, label, score — for cards and lists.
   * "lg" is the centred, full-size mic of the lesson player.
   */
  size?: "md" | "lg";
}

/**
 * The speak control: a round mic that listens, scores the attempt against
 * `target` and shows which words landed. Ink when idle; lilac with ping rings
 * and an equaliser while listening; a spinner while a recording is being
 * transcribed (browsers without a recogniser of their own).
 */
export default function SpeakCheck({
  target,
  locale,
  onScored,
  hint,
  sayLabel,
  listeningLabel,
  size = "md",
}: Props) {
  const hydrated = useHydrated();
  const [state, setState] = useState<"idle" | "listening" | "processing">("idle");
  const [partial, setPartial] = useState("");
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [error, setError] = useState<string | null>(null);
  const listenerRef = useRef<Listener | null>(null);
  /** The learner pressed stop: an empty result is then their choice, not a failure. */
  const stoppedRef = useRef(false);

  const supported = hydrated ? recognitionSupported() : null;

  useEffect(() => () => listenerRef.current?.cancel(), []);

  const start = useCallback(() => {
    setError(null);
    setAttempt(null);
    setPartial("");
    setState("listening");
    stoppedRef.current = false;

    listenerRef.current = listen({
      locale,
      onPartial: setPartial,
      onProcessing: () => setState("processing"),
      onFinal: (text) => {
        setState("idle");
        setPartial("");
        if (!text) {
          if (!stoppedRef.current) setError("Didn’t catch anything — try again a little louder.");
          return;
        }
        const scored = scoreAttempt(target, text);
        setAttempt(scored);
        onScored?.(scored);
      },
      onError: (message) => {
        setState("idle");
        setPartial("");
        setError(message);
      },
    });
  }, [target, locale, onScored]);

  // The button leaves "listening" at once; the result (if any) follows.
  const stop = () => {
    stoppedRef.current = true;
    listenerRef.current?.stop();
    setState("idle");
  };

  const lg = size === "lg";

  if (supported === null) {
    return <div className={lg ? "h-[120px]" : "h-12"} />;
  }

  if (!supported) {
    return (
      <div className="flex items-start gap-3 rounded-[20px] bg-soft px-4 py-3.5 text-left">
        <MicOff className="mt-0.5 size-[18px] shrink-0 text-muted" strokeWidth={1.9} />
        <p className="text-[13px] leading-relaxed text-ink-soft">
          This browser can’t use the microphone. Chrome, Edge or Safari will let you practise speaking —
          everything else here still works.
        </p>
      </div>
    );
  }

  const listening = state === "listening";
  const processing = state === "processing";
  const label = sayLabel ?? (lg ? "Say it out loud" : "Say it");

  const mic = (
    <button
      type="button"
      onClick={listening ? stop : start}
      disabled={processing}
      aria-pressed={listening}
      aria-label={listening ? "Stop listening" : processing ? "Working out what you said" : label}
      className={cn(
        "press relative grid shrink-0 place-items-center rounded-full text-white transition-colors duration-300",
        lg ? "size-20" : "size-12",
        listening
          ? "bg-brand-500"
          : cn("bg-ink hover:bg-ink-soft", lg && "shadow-[0_18px_40px_-16px_rgb(23_25_35/0.7)]")
      )}
    >
      {listening && (
        <>
          <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-brand-400/35" />
          {lg && (
            <span aria-hidden className="absolute -inset-3 animate-ping rounded-full bg-brand-300/20 [animation-delay:0.4s]" />
          )}
        </>
      )}
      {listening ? (
        <Square className={cn("relative fill-current", lg ? "size-6" : "size-4")} />
      ) : processing ? (
        <LoaderCircle className={cn("relative animate-spin", lg ? "size-8" : "size-5")} strokeWidth={1.8} />
      ) : (
        <Mic className={cn("relative", lg ? "size-8" : "size-5")} strokeWidth={1.8} />
      )}
    </button>
  );

  const status = (
    <span className={cn("flex h-6 items-center gap-[3px]", lg && "mt-4")} aria-live="polite">
      {listening ? (
        <>
          <span className="sr-only">{listeningLabel ?? "Listening…"}</span>
          {BARS.map((h, i) => (
            <span
              key={i}
              aria-hidden
              className="w-[3px] animate-[eq_0.8s_ease-in-out_infinite] rounded-full bg-brand-500"
              style={{ height: `${h}%`, animationDelay: `${i * 0.07}s` }}
            />
          ))}
        </>
      ) : processing ? (
        <span className="text-[14px] font-semibold text-muted">Working out what you said…</span>
      ) : (
        <span className="text-[14px] font-semibold text-ink">{label}</span>
      )}
    </span>
  );

  return (
    <div className={lg ? "space-y-4" : "space-y-3"}>
      {lg ? (
        <div className="flex flex-col items-center">
          {mic}
          {status}
          {attempt && (
            <div className="mt-3">
              <ScorePill attempt={attempt} />
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          {mic}
          {status}
          {attempt && <ScorePill attempt={attempt} />}
        </div>
      )}

      {partial && (
        <p className={cn("target text-[15px] text-muted italic", lg && "text-center")}>&ldquo;{partial}&rdquo;</p>
      )}

      {!attempt && !partial && hint && !listening && !processing && (
        <p className={cn("text-[13px] leading-relaxed text-muted", lg && "mx-auto max-w-[36ch] text-center")}>{hint}</p>
      )}

      {error && (
        <p role="alert" className="rounded-[16px] bg-bad-soft px-4 py-3 text-[14px] leading-snug text-bad">
          {error}
        </p>
      )}

      {attempt && <AttemptDetail attempt={attempt} locale={locale} />}
    </div>
  );
}

function ScorePill({ attempt }: { attempt: Attempt }) {
  const tone =
    attempt.verdict === "excellent"
      ? "bg-good-soft text-good"
      : attempt.verdict === "good"
        ? "bg-warn-soft text-warn"
        : "bg-bad-soft text-bad";
  return (
    <span className={cn("inline-flex h-8 animate-[pop_0.35s] items-center rounded-full px-3.5 text-[13px] font-bold", tone)}>
      {attempt.score}% · {verdictLabel(attempt)}
    </span>
  );
}

/** The target phrase word by word, tinted by how each word was heard. */
function AttemptDetail({ attempt, locale }: { attempt: Attempt; locale: string }) {
  return (
    <div className="space-y-2.5 rounded-[20px] bg-soft px-5 py-4 text-left">
      <p lang={locale} className="flex flex-wrap gap-1.5 font-display text-[17px] font-bold tracking-[-0.02em]">
        {attempt.words.map((word, index) => (
          <span
            key={`${word.expected}-${index}`}
            className={cn(
              "rounded-lg px-2 py-0.5",
              word.status === "hit"
                ? "bg-good-soft text-good"
                : word.status === "close"
                  ? "bg-warn-soft text-warn"
                  : "bg-bad-soft text-bad line-through decoration-2"
            )}
            title={word.heard ? `heard: ${word.heard}` : undefined}
          >
            {word.expected}
          </span>
        ))}
      </p>
      <p className="text-[13px] text-muted">
        Heard: <span lang={locale} className="text-ink-soft">{attempt.transcript || "—"}</span>
      </p>
      {attempt.focus.length > 0 && (
        <p className="text-[14px] text-ink-soft">
          Focus on{" "}
          <span lang={locale} className="font-semibold text-brand-500">
            {attempt.focus.slice(0, 3).join(", ")}
          </span>
          .
        </p>
      )}
    </div>
  );
}
