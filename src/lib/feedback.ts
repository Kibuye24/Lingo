"use client";

import { getSettings } from "./settings";

/**
 * Answer feedback you can hear and feel: a rising chime for right, a low buzz
 * for wrong, a short fanfare for finishing.
 *
 * The sounds are synthesised with Web Audio rather than shipped as files —
 * nothing to download or cache, and they work offline. Vibration uses the
 * Vibration API, which Android browsers support and iOS Safari does not; on
 * iPhone the sound carries the feedback alone. Both respect Settings.
 */

let context: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!context) context = new Ctor();
  // Browsers start the context suspended until a user gesture; every caller
  // here runs from a tap, so resuming is allowed.
  if (context.state === "suspended") void context.resume();
  return context;
}

interface Note {
  /** Hz */
  freq: number;
  /** Seconds after the sound starts. */
  at: number;
  /** Seconds. */
  length: number;
  type?: OscillatorType;
  gain?: number;
  /** Glide to this frequency over the note. */
  slideTo?: number;
}

function play(notes: Note[]) {
  if (!getSettings().soundEffects) return;
  const ctx = audio();
  if (!ctx) return;
  const start = ctx.currentTime + 0.01;
  for (const note of notes) {
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    const t0 = start + note.at;
    const t1 = t0 + note.length;
    osc.type = note.type ?? "sine";
    osc.frequency.setValueAtTime(note.freq, t0);
    if (note.slideTo) osc.frequency.exponentialRampToValueAtTime(note.slideTo, t1);
    // Fast attack, smooth release — no clicks.
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.exponentialRampToValueAtTime(note.gain ?? 0.18, t0 + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, t1);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t1 + 0.02);
  }
}

function vibrate(pattern: number | number[]) {
  if (!getSettings().haptics) return;
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Some browsers throw when the page hasn't been interacted with.
    }
  }
}

/** A correct answer: two quick rising notes and a light tap. */
export function feedbackCorrect() {
  play([
    { freq: 660, at: 0, length: 0.12, type: "triangle" },
    { freq: 990, at: 0.09, length: 0.22, type: "triangle" },
  ]);
  vibrate(12);
}

/** A wrong answer: a short low buzz and a double pulse. */
export function feedbackWrong() {
  play([
    { freq: 150, at: 0, length: 0.16, type: "sawtooth", gain: 0.12, slideTo: 110 },
    { freq: 120, at: 0.17, length: 0.2, type: "sawtooth", gain: 0.12, slideTo: 85 },
  ]);
  vibrate([60, 50, 90]);
}

/** A lesson or test passed: a small rising arpeggio. */
export function feedbackComplete() {
  play([
    { freq: 523, at: 0, length: 0.14, type: "triangle" },
    { freq: 659, at: 0.11, length: 0.14, type: "triangle" },
    { freq: 784, at: 0.22, length: 0.14, type: "triangle" },
    { freq: 1047, at: 0.33, length: 0.4, type: "triangle" },
  ]);
  vibrate([15, 40, 15, 40, 30]);
}

/** A light tap for selecting an option — haptic only. */
export function feedbackTap() {
  vibrate(8);
}
