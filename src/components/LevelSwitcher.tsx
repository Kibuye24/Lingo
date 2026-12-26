"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { cn } from "@/lib/cn";
import { ladder, levelName, levels, studyLevelFor, type Level } from "@/content/levels";
import { useHydrated } from "@/lib/hooks";
import { getPlacement, usePlacement } from "@/lib/placement";

/**
 * A1 → C2 switcher. Every rung of the ladder is shown so the learner sees
 * where they are: the level they chose in onboarding carries a small lilac
 * dot and the caption says "your level". Levels that have a page are links
 * (quieter when their material is still being written); the rest are
 * disabled until they exist.
 */
export default function LevelSwitcher({
  lang,
  section,
  current,
  ready,
  className,
}: {
  lang: string;
  /** Route segment after the level, e.g. "pad" or "woorden". */
  section: string;
  current: Level;
  /** Levels that have material for this section. */
  ready: Level[];
  className?: string;
}) {
  const hydrated = useHydrated();
  const placed = usePlacement(lang);
  // Unknown until the stored choice can be read; never having chosen means A1.
  const mine = hydrated ? (placed ?? "A1") : undefined;
  const mineIsReady = !mine || ready.some((level) => level === mine);

  return (
    <div className={cn("mt-8", className)}>
      <nav
        aria-label="Level"
        className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 py-0.5 sm:mx-0 sm:px-0"
      >
        {ladder.map((rung) => {
          const route = levels.find((level) => level.id === rung.id);
          const on = rung.id === current;
          const hasContent = ready.some((level) => level === rung.id);
          const isMine = rung.id === mine;
          const label = `${rung.id} ${rung.name}${isMine ? " (your level)" : ""}${hasContent ? "" : ", coming soon"}`;
          const dot = isMine && (
            <span
              aria-hidden
              className={cn("absolute top-1.5 right-1.5 size-1.5 rounded-full", on ? "bg-brand-300" : "bg-brand-400")}
            />
          );
          const pill = "relative grid h-10 shrink-0 place-items-center rounded-full px-4 text-[14px] font-semibold";

          if (!route) {
            return (
              <span
                key={rung.id}
                role="link"
                aria-disabled
                aria-label={label}
                title={`${rung.name} · coming soon`}
                className={cn(pill, "cursor-not-allowed bg-soft/50 text-ghost")}
              >
                {rung.id}
                {dot}
              </span>
            );
          }
          return (
            <Link
              key={rung.id}
              href={`/${lang}/${route.slug}/${section}`}
              aria-current={on ? "page" : undefined}
              aria-label={label}
              className={cn(
                pill,
                "press transition-colors",
                on
                  ? "bg-ink text-white"
                  : hasContent
                    ? "bg-soft text-ink hover:bg-soft-hover"
                    : "bg-soft/60 text-muted hover:text-ink"
              )}
            >
              {rung.id}
              {dot}
            </Link>
          );
        })}
      </nav>
      <p className="mt-2.5 text-[13px] text-muted">
        {levelName(current)}
        {current === mine ? " · your level" : ""}
        {mine && !mineIsReady && current !== mine ? ` · ${mine}, your level, is coming soon` : ""}
      </p>
    </div>
  );
}

/**
 * Sends a learner who opened a language's course without naming a level to
 * the right one: the level they chose in onboarding when it has lessons,
 * otherwise the highest level below it that does.
 */
export function LevelRedirect({ lang, ready }: { lang: string; ready: Level[] }) {
  const router = useRouter();

  useEffect(() => {
    const target = studyLevelFor(getPlacement(lang) ?? "A1", ready) ?? levels[0].id;
    const slug = levels.find((level) => level.id === target)!.slug;
    router.replace(`/${lang}/${slug}/pad`);
  }, [lang, ready, router]);

  return (
    <div role="status" aria-label="Loading" className="grid min-h-[70dvh] place-items-center">
      <Image src="/icons/lingo-bubble.png" alt="" width={64} height={64} priority className="size-16 animate-pulse" />
    </div>
  );
}
