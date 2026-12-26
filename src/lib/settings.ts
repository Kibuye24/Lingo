"use client";

import { useSyncExternalStore } from "react";

/**
 * App preferences, persisted per device.
 *
 * Kept separate from learning progress so resetting or syncing progress never
 * touches how someone likes the app set up. Plain module store (like
 * languagePrefs.ts) so non-React code — speech, sound effects — can read it.
 */
export type VoiceId = "amara" | "leo" | "zuri" | "theo";

export interface Settings {
  /** Voice character that reads phrases and tutor replies aloud. */
  voice: VoiceId;
  /** Default pronunciation speed. */
  audioSpeed: "slower" | "normal" | "faster";
  /** Speak each new phrase as soon as it appears in a lesson. */
  autoplay: boolean;
  /** Right/wrong/finished sounds in lessons and tests. */
  soundEffects: boolean;
  /** Vibrate on right/wrong answers, where the device supports it. */
  haptics: boolean;
  /** Minutes of practice the learner is aiming for each day. */
  dailyGoal: 5 | 10 | 15 | 20;
  /** What the learner likes to be called; falls back to the sign-in email's name when unset. */
  name?: string;
}

export const DEFAULT_SETTINGS: Settings = {
  voice: "amara",
  audioSpeed: "normal",
  autoplay: true,
  soundEffects: true,
  haptics: true,
  dailyGoal: 10,
};

const KEY = "lingo.settings.v1";
const listeners = new Set<() => void>();
let cache: Settings | null = null;

function read(): Settings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<Settings>) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/** Current settings. Safe to call from anywhere in the browser. */
export function getSettings(): Settings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  if (!cache) cache = read();
  return cache;
}

export function updateSettings(patch: Partial<Settings>) {
  const next = { ...getSettings(), ...patch };
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable — the choice still holds for this visit.
  }
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSettings(): Settings {
  return useSyncExternalStore(subscribe, getSettings, () => DEFAULT_SETTINGS);
}
