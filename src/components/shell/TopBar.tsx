"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Flame, Search, Sparkles } from "lucide-react";
import MenuDrawer from "./MenuDrawer";
import SearchSheet from "./SearchSheet";
import { chromeFor } from "./routes";
import { getLanguage } from "@/content";
import { cn } from "@/lib/cn";
import { useHydrated, useProgress } from "@/lib/hooks";
import { streakDays, type Progress } from "@/lib/progress";
import type { LanguageConfig } from "@/lib/types";

/** The soft round button used across headers. */
export const CIRCLE =
  "press grid size-11 shrink-0 place-items-center rounded-full bg-soft text-ink transition-colors hover:bg-soft-hover";

/**
 * The learner's score: how many phrases of this language they have learned —
 * every phrase in a lesson they finished, plus any other phrase they have said
 * aloud with a passing score (65, the same bar the review schedule uses).
 * Derived from stored progress; nothing extra is kept.
 */
export function learnedPhraseCount(progress: Progress, language: LanguageConfig): number {
  const learned = new Set<string>();
  for (const lesson of language.lessons) {
    if (!progress.lessonsCompleted.includes(`${language.code}:${lesson.id}`)) continue;
    for (const phrase of lesson.phrases) learned.add(phrase.id);
  }
  for (const record of Object.values(progress.phrases)) {
    if (record.lang === language.code && record.bestScore >= 65) learned.add(record.phraseId);
  }
  return learned.size;
}

/**
 * Streak and score beside the logo on Home — two quiet counters that open
 * Profile, where the full stats are. Progress is browser-only, so nothing is
 * drawn until hydration.
 */
function HomeCounters({ language }: { language: LanguageConfig }) {
  const hydrated = useHydrated();
  const progress = useProgress();
  if (!hydrated) return null;

  const streak = streakDays(progress);
  const learned = learnedPhraseCount(progress, language);
  const streakLabel = `${streak}-day streak`;
  const learnedLabel = `${learned} ${language.nameEn} phrase${learned === 1 ? "" : "s"} learned`;

  return (
    <Link
      href={`/${language.code}/profiel`}
      aria-label={`${streakLabel}, ${learnedLabel}. Open your profile`}
      className="press flex h-11 min-w-0 items-center gap-3 rounded-full px-2 text-[13px] font-bold text-ink-soft tabular-nums transition-colors hover:text-ink"
    >
      <span title={streakLabel} className="flex items-center gap-1">
        <Flame
          aria-hidden
          className={cn("size-4", streak > 0 ? "fill-peach-500/20 text-peach-500" : "text-locked")}
          strokeWidth={2.2}
        />
        {streak}
      </span>
      <span title={learnedLabel} className="flex items-center gap-1">
        <Sparkles aria-hidden className="size-4 text-brand-400" strokeWidth={2.2} />
        {learned}
      </span>
    </Link>
  );
}

/** Minimal two-line menu glyph (second line shorter). */
function MenuGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-[22px]"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <path d="M4 9h16" />
      <path d="M4 15h10" />
    </svg>
  );
}

/**
 * The page header, chosen by route: a tab's landing page gets the logo with
 * search and menu (Home also gets the streak and score counters); a page inside a tab gets back, a quiet label and menu;
 * full-screen flows get nothing and draw their own.
 */
export default function TopBar() {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const language = getLanguage(pathname.split("/")[1] ?? "");
  const chrome = chromeFor(pathname);
  if (!language || chrome.kind === "immersive") return null;

  const home = `/${language.code}`;
  const menu = (
    <button
      type="button"
      onClick={() => setMenuOpen(true)}
      aria-label="Open menu"
      aria-haspopup="dialog"
      className={CIRCLE}
    >
      <MenuGlyph />
    </button>
  );

  return (
    <header className="mx-auto flex w-full max-w-[720px] items-center justify-between px-6 pt-[max(env(safe-area-inset-top),20px)] sm:px-8 sm:pt-8">
      {chrome.kind === "top" ? (
        <>
          <div className="flex min-w-0 items-center gap-1.5">
            <Link href={home} aria-label="Lingo home" className="press -ml-1 shrink-0">
              <Image src="/images/lingo-logo.webp" alt="Lingo" width={80} height={35} priority className="h-8 w-auto" />
            </Link>
            {pathname === home && <HomeCounters language={language} />}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search lessons and phrases"
              className={CIRCLE}
            >
              <Search className="size-5" strokeWidth={2} />
            </button>
            {menu}
          </div>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={() => (window.history.length > 1 ? router.back() : router.push(home))}
            aria-label="Back"
            className={CIRCLE}
          >
            <ArrowLeft className="size-5" />
          </button>
          <span className="text-[14px] font-semibold text-muted">{chrome.label}</span>
          {menu}
        </>
      )}

      <SearchSheet open={searchOpen} onClose={() => setSearchOpen(false)} language={language} />
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} language={language} />
    </header>
  );
}
