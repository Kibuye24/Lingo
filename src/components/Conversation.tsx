"use client";

import { useChat } from "@ai-sdk/react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  ChevronRight,
  Keyboard,
  LoaderCircle,
  Mic,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import AudioButton from "./AudioButton";
import { CIRCLE } from "./shell/TopBar";
import { allPhrases } from "@/content";
import { cn } from "@/lib/cn";
import { useHydrated, useProgress } from "@/lib/hooks";
import { listen, recognitionSupported, speak, stopSpeaking, type Listener } from "@/lib/speech";
import { targetIsComplete, parseTutorReply } from "@/lib/tutorReply";
import type { LanguageConfig } from "@/lib/types";

/** The hero's big word: "let's talk" in the language being learnt. */
const LETS_TALK: Record<string, string> = { nl: "Praten.", fr: "Parlons.", es: "Hablemos." };

/** How many topics show before "Show all". */
const TOPICS_SHOWN = 6;

const TILES = ["tile-1", "tile-2", "tile-3", "tile-4"];
const EQ_BARS = [30, 55, 80, 45, 95, 60, 35, 70, 50, 85, 40, 65, 30];

/**
 * Voice-first tutor screen.
 *
 * Two views. First the picker: talk about anything (the hero), or choose a
 * topic — each topic is a lesson's roleplay scenario. Then the conversation
 * itself, built around the mic rather than the keyboard: speaking is the
 * point, so the mic leads the composer and typing is the fallback.
 *
 * Arriving with `?lesson=<id>` (from the end of a lesson) skips the picker and
 * opens that lesson's scenario directly.
 *
 * The microphone is a small state machine — idle → listening → (transcribing)
 * → idle — with one rule: every way out of "listening" is handled here, and
 * the mic and the tutor's voice never run at the same time. Starting the mic
 * silences the tutor; a reply that lands while the mic is open is not spoken.
 */
export default function Conversation({
  language,
  initialScenarioId,
}: {
  language: LanguageConfig;
  initialScenarioId?: string;
}) {
  const params = useSearchParams();
  const initialLesson = initialScenarioId ?? params.get("lesson") ?? "";
  const { locale, code, lessons, nameEn } = language;

  const [scenarioId, setScenarioId] = useState(initialLesson);
  /** Picker or conversation. Presentation only — the chat itself lives in useChat. */
  const [open, setOpen] = useState(initialLesson !== "");
  const [allTopics, setAllTopics] = useState(false);
  const [input, setInput] = useState("");
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [listening, setListening] = useState(false);
  /** A recording is being transcribed (browsers without their own recogniser). */
  const [transcribing, setTranscribing] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const listenerRef = useRef<Listener | null>(null);
  /** Mirrors "the mic is live" for code that must not wait for a render. */
  const micLiveRef = useRef(false);
  /** The learner pressed stop: an empty result is then their choice, not a failure. */
  const stoppedRef = useRef(false);
  /** Bumped on leaving a conversation, so a late mic result can't land in the next one. */
  const sessionRef = useRef(0);
  const spokenRef = useRef<Set<string>>(new Set());
  const endRef = useRef<HTMLDivElement>(null);

  const hydrated = useHydrated();
  const progress = useProgress();
  const micSupported = hydrated && recognitionSupported();

  const scenarioLesson = scenarioId ? lessons.find((lesson) => lesson.id === scenarioId) : undefined;
  const scenario = scenarioLesson?.roleplay;

  /** Phrases the learner has actually practised, so the tutor stays in range. */
  const known = useMemo(
    () =>
      allPhrases(language)
        .filter(({ phrase }) => progress.phrases[`${code}:${phrase.id}`])
        .map(({ phrase }) => phrase.target),
    [language, progress, code]
  );

  const { messages, sendMessage, status, error, setMessages, clearError } = useChat();

  const send = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      sendMessage({ text: trimmed }, { body: { scenario, known, language: nameEn } });
      setInput("");
    },
    [sendMessage, scenario, known, nameEn]
  );

  // Speak each reply once, as soon as the target-language line closes.
  useEffect(() => {
    if (!autoSpeak) return;
    const last = messages[messages.length - 1];
    if (!last || last.role !== "assistant") return;

    const raw = last.parts.map((part) => (part.type === "text" ? part.text : "")).join("");
    if (!targetIsComplete(raw) || spokenRef.current.has(last.id)) return;

    spokenRef.current.add(last.id);
    // Speaking into an open mic makes it transcribe the tutor (and on iPhone
    // kills the mic outright), so a reply that lands mid-listen stays silent —
    // its Listen button is right there.
    if (micLiveRef.current) return;
    speak(parseTutorReply(raw).target, { locale, wait: true });
  }, [messages, autoSpeak, locale]);

  // Leaving the screen releases the microphone and stops the tutor mid-sentence.
  useEffect(
    () => () => {
      listenerRef.current?.cancel();
      stopSpeaking();
    },
    []
  );

  useEffect(() => {
    if (messages.length === 0) return;
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  /** Every exit from listening goes through here. */
  const micIdle = () => {
    micLiveRef.current = false;
    listenerRef.current = null;
    setListening(false);
    setTranscribing(false);
  };

  /** Must run inside the tap itself — browsers refuse a microphone opened later. */
  const startMic = () => {
    // One listener at a time; listen() also silences the tutor before the mic opens.
    listenerRef.current?.cancel();
    setMicError(null);
    setTranscribing(false);
    setListening(true);
    micLiveRef.current = true;
    stoppedRef.current = false;

    const session = sessionRef.current;
    const current = () => sessionRef.current === session;
    const listener = listen({
      locale,
      onPartial: (text) => current() && setInput(text),
      onProcessing: () => {
        if (!current()) return;
        setListening(false);
        setTranscribing(true);
      },
      onFinal: (text) => {
        if (!current()) return;
        micIdle();
        if (text) send(text);
        else if (!stoppedRef.current) setMicError("Didn’t catch that — tap the mic and try again.");
      },
      onError: (message) => {
        if (!current()) return;
        micIdle();
        setMicError(message);
      },
    });
    // listen() may already have failed (and reset the state) before returning.
    if (micLiveRef.current) listenerRef.current = listener;
  };

  /** Stop always works: the button resets now, and whatever was heard follows. */
  const stopMic = () => {
    stoppedRef.current = true;
    listenerRef.current?.stop();
    setListening(false);
  };

  const toggleMic = () => (listening ? stopMic() : startMic());

  /** Open the conversation on a topic ("" = talk about anything). */
  const begin = (lessonId: string, withMic: boolean) => {
    setScenarioId(lessonId);
    setOpen(true);
    if (withMic && micSupported) startMic();
  };

  /** Back to the picker: a fresh conversation next time. */
  const leave = () => {
    sessionRef.current += 1;
    listenerRef.current?.cancel();
    micIdle();
    stopSpeaking();
    setMicError(null);
    setInput("");
    setMessages([]);
    clearError();
    spokenRef.current.clear();
    setOpen(false);
  };

  const busy = status === "submitted" || status === "streaming";
  const empty = messages.length === 0;
  const noKey =
    !!error && (error.message.includes("501") || error.message.toLowerCase().includes("ai key"));

  if (!open) {
    const word = LETS_TALK[code] ?? `${language.name}.`;
    const topics = allTopics ? lessons : lessons.slice(0, TOPICS_SHOWN);
    return (
      <div>
        <h1 className="mt-10 mb-6 text-[20px] font-bold tracking-[-0.02em]">What do you want to talk about?</h1>

        {/* Free talk — the hero */}
        <section
          aria-label="Free conversation"
          className="relative overflow-hidden rounded-[32px] bg-brand-100 px-7 pt-10 pb-11"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -right-6 -bottom-10 font-display text-[150px] leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap text-brand-500/[0.08] select-none"
          >
            {word.replace(".", "")}
          </span>
          <p lang={locale} className="font-display text-[44px] leading-none font-extrabold tracking-[-0.045em]">
            {word}
          </p>
          <p className="mt-2 text-[16px] text-ink/70">Talk about anything.</p>
          <div className="relative mt-10 flex flex-col items-center">
            <button
              type="button"
              onClick={() => begin("", true)}
              aria-label={micSupported || !hydrated ? `Start talking in ${nameEn}` : `Start a conversation in ${nameEn}`}
              className="press grid size-[104px] place-items-center rounded-full bg-ink text-white shadow-[0_18px_40px_-16px_rgb(23_25_35/0.7)] transition-colors hover:bg-ink-soft"
            >
              {micSupported || !hydrated ? (
                <Mic className="size-9" strokeWidth={1.8} />
              ) : (
                <Keyboard className="size-9" strokeWidth={1.8} />
              )}
            </button>
            <span className="mt-4 flex h-6 items-center text-[14px] font-semibold">
              {micSupported || !hydrated ? "Just start talking" : "Start typing"}
            </span>
          </div>
        </section>

        {/* Topics — each one is a lesson's roleplay scene */}
        <section aria-labelledby="speak-topics" className="mt-14">
          <h2 id="speak-topics" className="mb-5 text-[20px] font-bold tracking-[-0.02em]">
            Or pick a topic
          </h2>
          <ul className="space-y-2.5">
            {topics.map((lesson, i) => (
              <li key={lesson.id}>
                <button
                  type="button"
                  onClick={() => begin(lesson.id, false)}
                  className={cn(
                    "press tile-bg flex w-full items-center gap-4 rounded-[22px] px-5 py-5 text-left",
                    TILES[i % TILES.length]
                  )}
                >
                  <span className="min-w-0 flex-1">
                    <span
                      lang={locale}
                      className="tile-fg block truncate font-display text-[22px] leading-tight font-extrabold tracking-[-0.03em]"
                    >
                      {lesson.title}
                    </span>
                    <span className="mt-1 block truncate text-[14px] text-muted">
                      <span className="font-semibold text-ink">{lesson.titleEn}</span> · {lesson.level}
                    </span>
                  </span>
                  <ChevronRight className="size-5 shrink-0 text-muted" />
                </button>
              </li>
            ))}
          </ul>
          {lessons.length > TOPICS_SHOWN && !allTopics && (
            <button
              type="button"
              onClick={() => setAllTopics(true)}
              className="press mt-4 h-12 w-full rounded-full bg-soft text-[15px] font-semibold transition-colors hover:bg-soft-hover"
            >
              Show all {lessons.length} topics
            </button>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-13rem)] flex-col lg:min-h-[calc(100dvh-9rem)]">
      {/* What this conversation is about */}
      <div className="mt-6 flex items-center gap-3">
        <button type="button" onClick={leave} aria-label="Back to topics" className={CIRCLE}>
          <ArrowLeft className="size-5" />
        </button>
        <div className="min-w-0 flex-1">
          <p lang={scenarioLesson ? locale : undefined} className="truncate font-display text-[17px] leading-tight font-bold">
            {scenarioLesson ? scenarioLesson.title : "Talk about anything"}
          </p>
          <p className="truncate text-[13px] text-muted">
            {scenarioLesson ? scenarioLesson.titleEn : `Free conversation in ${nameEn}`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (autoSpeak) stopSpeaking();
            setAutoSpeak(!autoSpeak);
          }}
          aria-pressed={autoSpeak}
          aria-label="Speak replies out loud"
          title={autoSpeak ? "Replies are spoken out loud" : "Replies are silent"}
          className={cn(
            "press grid size-11 shrink-0 place-items-center rounded-full transition-colors",
            autoSpeak ? "bg-brand-100 text-brand-600" : "bg-soft text-muted hover:bg-soft-hover"
          )}
        >
          {autoSpeak ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
        </button>
      </div>

      {/* Conversation */}
      <div className="flex-1 space-y-4 py-6">
        {empty && !error && (
          <div className="flex flex-col items-center px-4 pt-[8vh] text-center">
            <Image src="/icons/lingo-bubble.png" alt="" width={56} height={56} className="size-14" />
            <p className="mt-5 font-display text-[22px] leading-tight font-extrabold tracking-[-0.03em]">
              {scenario ? "Say hello to open the scene." : "Start with a greeting."}
            </p>
            <p className="mt-2 max-w-[19rem] text-[15px] text-muted">
              {micSupported
                ? `Tap the mic and speak — anything in ${nameEn} will do.`
                : `Type to begin — anything in ${nameEn} will do.`}
            </p>
          </div>
        )}

        {messages.map((message) => {
          const raw = message.parts
            .map((part) => (part.type === "text" ? part.text : ""))
            .join("");

          if (message.role === "user") {
            return (
              <div key={message.id} className="flex justify-end">
                <p
                  lang={locale}
                  className="max-w-[80%] rounded-[20px] rounded-br-md bg-ink px-4 py-3 text-[16px] leading-snug font-medium text-white"
                >
                  {raw}
                </p>
              </div>
            );
          }
          return <TutorMessage key={message.id} raw={raw} language={language} />;
        })}

        {busy && (
          <div className="flex items-start gap-3">
            <TutorMark />
            <div className="flex gap-1.5 rounded-[20px] rounded-tl-md bg-cream px-4 py-4">
              <Dot delay="0ms" />
              <Dot delay="150ms" />
              <Dot delay="300ms" />
            </div>
          </div>
        )}

        {error &&
          (noKey ? (
            <div role="status" className="rounded-[24px] bg-cream p-6">
              <span className="grid size-11 place-items-center rounded-full bg-brand-100 text-brand-500">
                <Sparkles className="size-5" strokeWidth={1.8} />
              </span>
              <p className="mt-4 font-display text-[18px] leading-snug font-bold">
                Conversation isn’t switched on yet
              </p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                The tutor needs an AI key that this app doesn’t have yet, so it can’t reply. Lessons,
                vocabulary and review all work without it.
              </p>
            </div>
          ) : (
            <div role="alert" className="rounded-[20px] bg-peach-100 px-5 py-4">
              <p className="text-[15px] font-bold">The tutor couldn’t reply</p>
              <p className="mt-1 text-[14px] leading-relaxed break-words text-ink-soft">{error.message}</p>
            </div>
          ))}

        <div ref={endRef} />
      </div>

      {/* Composer — mic first, typing as the fallback. Sits above the floating nav. */}
      <div className="sticky bottom-[calc(env(safe-area-inset-bottom)+92px)] z-10 lg:bottom-6">
        {micError && (
          <p role="alert" className="mb-2 rounded-[16px] bg-peach-100 px-4 py-2.5 text-[14px] text-ink-soft">
            {micError}
          </p>
        )}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 rounded-full bg-white p-1.5 shadow-lift ring-1 ring-black/[0.05]"
        >
          {micSupported && (
            <button
              type="button"
              onClick={toggleMic}
              disabled={transcribing}
              aria-pressed={listening}
              aria-label={listening ? "Stop listening" : transcribing ? "Working out what you said" : `Speak in ${nameEn}`}
              className={cn(
                "press grid size-12 shrink-0 place-items-center rounded-full transition-colors",
                listening ? "listening bg-brand-500 text-white" : "bg-ink text-white hover:bg-ink-soft"
              )}
            >
              {listening ? (
                <Square className="size-4 fill-current" />
              ) : transcribing ? (
                <LoaderCircle className="size-5 animate-spin" strokeWidth={1.8} />
              ) : (
                <Mic className="size-5" strokeWidth={1.8} />
              )}
            </button>
          )}
          <div className="relative min-w-0 flex-1">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              lang={locale}
              aria-label={`Your message in ${nameEn}`}
              placeholder={listening ? "" : transcribing ? "Working out what you said…" : `Type or speak in ${nameEn}…`}
              autoFocus={hydrated && !micSupported}
              className="h-12 w-full rounded-full bg-soft px-4 text-[16px] outline-none placeholder:text-muted focus:bg-soft-hover"
            />
            {listening && !input && (
              <span aria-hidden className="pointer-events-none absolute inset-y-0 left-4 flex items-center gap-[3px]">
                {EQ_BARS.map((height, i) => (
                  <span
                    key={i}
                    className="w-[3px] animate-[eq_0.8s_ease-in-out_infinite] rounded-full bg-brand-500"
                    style={{ height: `${height * 0.22}px`, animationDelay: `${i * 0.07}s` }}
                  />
                ))}
                <span className="ml-2 text-[14px] text-muted">Listening…</span>
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="press grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-opacity hover:bg-ink-soft disabled:opacity-25"
          >
            <ArrowUp className="size-5" strokeWidth={2.2} />
          </button>
        </form>
      </div>
    </div>
  );
}

function TutorMark() {
  return <Image src="/icons/lingo-bubble.png" alt="Lingo" width={32} height={32} className="mt-1 size-8 shrink-0" />;
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="size-2 animate-bounce rounded-full bg-ghost"
      style={{ animationDelay: delay }}
    />
  );
}

function TutorMessage({ raw, language }: { raw: string; language: LanguageConfig }) {
  const [showEn, setShowEn] = useState(false);
  const reply = parseTutorReply(raw);
  const { locale } = language;

  return (
    <div className="flex items-start gap-3">
      <TutorMark />
      <div className="max-w-[85%] min-w-0 rounded-[20px] rounded-tl-md bg-cream p-4">
        <p lang={locale} className="font-display text-[18px] leading-snug font-bold">
          {reply.target}
        </p>

        {showEn && reply.en && <p className="mt-1 text-[14px] text-muted">{reply.en}</p>}

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          {reply.target && (
            <AudioButton text={reply.target} locale={locale} label="Listen" slowLabel="Slow" size="sm" withSlow />
          )}
          {reply.en && (
            <button
              type="button"
              onClick={() => setShowEn((shown) => !shown)}
              aria-expanded={showEn}
              className="text-[13px] font-semibold text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {showEn ? "Hide translation" : "Translate"}
            </button>
          )}
        </div>

        {reply.fix && (
          <p className="mt-3 rounded-[14px] bg-peach-100 px-3.5 py-2.5 text-[14px] leading-snug text-ink-soft">
            <span className="font-bold text-peach-600">Fix · </span>
            {reply.fix}
          </p>
        )}
      </div>
    </div>
  );
}
