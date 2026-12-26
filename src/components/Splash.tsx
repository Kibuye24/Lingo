"use client";

import Link from "next/link";
import Photo from "./Photo";
import { cn } from "@/lib/cn";
import { photos } from "@/lib/photos";
import { syncConfigured } from "@/lib/supabase";

/**
 * The first thing a new visitor sees, before signing in or choosing anything:
 * two columns of places and food from around the world drifting past as if
 * someone were scrolling them with a finger, the tagline, and two ways in —
 * "Get started" (onboarding) or "I already have an account" (sign in).
 * AuthGate sends anyone already set up straight past it.
 */

interface Card {
  id: string;
  /** A word you'd say out loud there. */
  word: string;
  place: string;
  /** Mixed heights give the columns rhythm. */
  h: string;
  /** Shown while the photo loads, and instead of it when it can't. */
  tint: string;
}

const LEFT: Card[] = [
  { id: "photo-1493976040374-85c8e12f0c0e", word: "Konnichiwa", place: "Kyoto", h: "h-[236px]", tint: "from-[#f3b8a0] to-[#946984]" },
  { id: "photo-1621996346565-e3dbc646d9a9", word: "Buon appetito", place: "Rome", h: "h-[188px]", tint: "from-[#f8c9b1] to-[#d9764a]" },
  { id: "photo-1516426122078-c23e76319801", word: "Jambo", place: "Maasai Mara", h: "h-[220px]", tint: "from-[#f2d39b] to-[#b5643f]" },
  { id: photos.eiffel, word: "Bonjour", place: "Paris", h: "h-[252px]", tint: "from-[#c9b6ea] to-[#706683]" },
];

const RIGHT: Card[] = [
  { id: photos.amsterdam, word: "Hallo", place: "Amsterdam", h: "h-[212px]", tint: "from-[#b9c6e8] to-[#6d5a9a]" },
  { id: "photo-1565299585323-38d6b0865b47", word: "¡Provecho!", place: "Mexico City", h: "h-[180px]", tint: "from-[#f6c58f] to-[#c8553d]" },
  { id: "photo-1570077188670-e3a8d69ac5ff", word: "Yassou", place: "Santorini", h: "h-[244px]", tint: "from-[#bcd7ee] to-[#5d7fb5]" },
  { id: "photo-1534080564583-6be75777b70a", word: "¡Hola!", place: "Valencia", h: "h-[196px]", tint: "from-[#f8c9b1] to-[#a4578a]" },
  { id: photos.zanzibar, word: "Karibu", place: "Zanzibar", h: "h-[228px]", tint: "from-[#a9d6cf] to-[#4f7f8f]" },
];

function PhotoCard({ card }: { card: Card }) {
  return (
    // Spacing is padding (not flex gap) so the doubled list is exactly twice one set and loops without a jump.
    <div className="pb-3">
      <div className={cn("relative overflow-hidden rounded-[22px]", card.h)}>
        <Photo
          id={card.id}
          alt=""
          width={480}
          priority
          className="absolute inset-0"
          tint={cn("bg-gradient-to-br", card.tint)}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
        <div className="absolute bottom-3 left-3 rounded-full bg-black/30 px-3 py-1.5 backdrop-blur-md">
          <p className="text-[13px] leading-none font-semibold text-white">{card.word}</p>
        </div>
        <span className="sr-only">{card.place}</span>
      </div>
    </div>
  );
}

function Column({
  cards,
  motion,
  delay,
}: {
  cards: Card[];
  motion: "splash-up" | "splash-down";
  delay?: string;
}) {
  return (
    <div className="splash-enter min-w-0 flex-1" style={{ animationDelay: delay }}>
      <div className={motion}>
        {[...cards, ...cards].map((card, i) => (
          <PhotoCard key={i} card={card} />
        ))}
      </div>
    </div>
  );
}

/** Text that fades in letter by letter. Words stay unbroken so lines wrap naturally. */
function LetterFade({ lines, start = 0, step = 0.045 }: { lines: string[]; start?: number; step?: number }) {
  // Each letter's place in the whole text sets its delay.
  const offsets = lines.map((_, li) => lines.slice(0, li).join("").replaceAll(" ", "").length);
  return (
    <>
      {lines.map((line, li) => {
        const words = line.split(" ");
        return (
          <span key={li} className="block">
            {words.map((word, wi) => {
              const before = offsets[li] + words.slice(0, wi).join("").length;
              return (
                <span key={wi} className="inline-block whitespace-nowrap">
                  {[...word].map((ch, ci) => (
                    <span
                      key={ci}
                      aria-hidden
                      className="letter-in"
                      style={{ animationDelay: `${(start + (before + ci) * step).toFixed(3)}s` }}
                    >
                      {ch}
                    </span>
                  ))}
                  {wi < words.length - 1 && <span aria-hidden>&nbsp;</span>}
                </span>
              );
            })}
          </span>
        );
      })}
    </>
  );
}

export default function Splash() {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-white text-ink">
      <div className="mx-auto flex h-full max-w-[520px] flex-col">
        {/* Photo columns */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto flex h-[80%] max-w-[520px] gap-3 overflow-hidden px-4"
        >
          <Column cards={LEFT} motion="splash-up" />
          <div className="-mt-28 flex min-w-0 flex-1">
            <Column cards={RIGHT} motion="splash-down" delay="0.18s" />
          </div>
        </div>
        {/* A soft edge under the status bar */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white to-white/0" />
        {/* Bottom fade, measured from the bottom so it turns solid just above the
            headline on every phone height and always hides the photo box's edge. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px]"
          style={{ background: "linear-gradient(rgb(255 255 255 / 0) 0px, rgb(255 255 255 / 0.85) 70px, rgb(255 255 255) 105px)" }}
        />

        {/* Copy + actions */}
        <div className="relative mt-auto px-6 pb-[max(env(safe-area-inset-bottom),32px)] text-center">
          <h1
            aria-label="Learn languages out loud"
            className="text-[34px] leading-[1.1] font-semibold tracking-[-0.03em]"
          >
            <LetterFade lines={["Learn languages", "out loud"]} start={0.75} />
          </h1>
          <div className="mt-8 flex animate-rise flex-col items-center gap-4" style={{ animationDelay: "2.1s" }}>
            <Link
              href="/welcome"
              className="press inline-flex h-11 items-center rounded-full bg-ink px-7 text-[15px] font-semibold text-white transition-colors hover:bg-ink-soft"
            >
              Get started
            </Link>
            <SignInLink />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * "I already have an account" only means something when there are accounts:
 * a build without sign-in configured runs as a single guest and leaves it out.
 */
function SignInLink() {
  if (!syncConfigured()) return null;
  return (
    <Link href="/login" className="text-[13px] font-medium text-muted hover:text-ink">
      I already have an account
    </Link>
  );
}
