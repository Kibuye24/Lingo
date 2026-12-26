"use client";

import { useSyncExternalStore } from "react";
import { isCefrLevel, type CefrLevel } from "@/content/levels";

/**
 * Where the learner said they are starting, per language.
 *
 * Asked during onboarding ("How much Dutch do you know?") and used to mark
 * "your level" on the level pickers and to decide which level Learn opens at.
 * Kept on the device in localStorage — like the app settings, it is not tied
 * to an identity, so a choice made before signing up is still there after.
 * It is not synced to the account yet.
 */

const KEY = "lingo.placement.v1";
const ANSWERS_KEY = "lingo.onboarding.v1";

type Placements = Record<string, CefrLevel>;

const EMPTY: Placements = {};

let cache: Placements | null = null;
const listeners = new Set<() => void>();

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function read(): Placements {
  if (!isBrowser()) return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    if (!parsed || typeof parsed !== "object") return EMPTY;
    const clean: Placements = {};
    for (const [lang, level] of Object.entries(parsed)) {
      if (isCefrLevel(level)) clean[lang] = level;
    }
    return clean;
  } catch {
    return EMPTY;
  }
}

function snapshot(): Placements {
  if (!isBrowser()) return EMPTY;
  if (!cache) cache = read();
  return cache;
}

function serverSnapshot(): Placements {
  return EMPTY;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The level chosen for a language, or undefined when they never said. */
export function getPlacement(lang: string): CefrLevel | undefined {
  return snapshot()[lang];
}

export function setPlacement(lang: string, level: CefrLevel) {
  if (!isBrowser()) return;
  const next = { ...snapshot(), [lang]: level };
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable: the choice still holds for this visit.
  }
  for (const listener of listeners) listener();
}

/**
 * Live view of the chosen level for one language. Undefined on the server and
 * during hydration, and when nothing was chosen — callers treat that as A1.
 */
export function usePlacement(lang: string): CefrLevel | undefined {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot)[lang];
}

/**
 * The other onboarding answers: why they are learning, and the wording they
 * picked for how much they already know (per language). Saved so a later
 * visit to the screen shows the same choices. Nothing else reads the reasons
 * yet — they are kept for personalising phrases later.
 */
export interface OnboardingAnswers {
  reasons?: string[];
  starts?: Record<string, string>;
}

export function loadOnboardingAnswers(): OnboardingAnswers {
  if (!isBrowser()) return {};
  try {
    const raw = window.localStorage.getItem(ANSWERS_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? (parsed as OnboardingAnswers) : {};
  } catch {
    return {};
  }
}

export function saveOnboardingAnswers(answers: OnboardingAnswers) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
  } catch {
    // Not essential; ignore.
  }
}
