"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, Mic } from "lucide-react";
import { getLanguage } from "@/content";
import { contentForLevel, levels, studyLevelFor } from "@/content/levels";
import { usePlacement } from "@/lib/placement";
import { cn } from "@/lib/cn";
import { isImmersive } from "./routes";

/**
 * A slim, fully rounded floating pill: icon + label for each tab. The current
 * tab is drawn in lilac; the others stay grey. Speak sits in the middle —
 * it is the app's core action. Mobile: centred above the safe area. Desktop
 * (lg+): the same pill, vertical, on the left edge.
 */
export default function FloatingNav() {
  const pathname = usePathname() ?? "/";
  const [, code = ""] = pathname.split("/");
  const language = getLanguage(code);
  const placed = usePlacement(code);
  if (!language || isImmersive(pathname)) return null;

  // Learn opens at the learner's own level when that level has lessons.
  const ready = levels.map((l) => l.id).filter((id) => contentForLevel(language, id).lessons.length > 0);
  const learnLevel = studyLevelFor(placed ?? "A1", ready) ?? levels[0].id;

  const speak = `/${code}/gesprek`;
  const home = `/${code}`;
  const items = [
    { href: home, label: "Home", Icon: Home, active: pathname === home },
    { href: speak, label: "Speak", Icon: Mic, active: pathname.startsWith(speak) },
    {
      href: `/${code}/${learnLevel.toLowerCase()}/pad`,
      label: "Learn",
      Icon: BookOpen,
      active: pathname !== home && !pathname.startsWith(speak),
    },
  ];

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "fixed z-40 rounded-full bg-white/80 px-2 py-1.5 shadow-[0_10px_40px_-12px_rgb(23_25_35/0.25)] ring-1 ring-black/[0.05] backdrop-blur-2xl backdrop-saturate-150",
        "bottom-[calc(env(safe-area-inset-bottom)+16px)] left-1/2 -translate-x-1/2",
        "lg:top-1/2 lg:bottom-auto lg:left-6 lg:-translate-x-0 lg:-translate-y-1/2 lg:px-1.5 lg:py-3"
      )}
    >
      <ul className="flex items-center gap-1 lg:flex-col">
        {items.map(({ href, label, Icon, active }) => (
          <li key={label}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "press group flex w-[68px] flex-col items-center gap-0.5 rounded-full py-1.5 text-[11px] font-semibold transition-colors",
                active ? "text-brand-500" : "text-ink/40 hover:text-ink"
              )}
            >
              <Icon
                aria-hidden
                strokeWidth={active ? 2 : 1.75}
                className={cn(
                  "size-[21px] transition-transform duration-300",
                  active ? "fill-brand-100" : "group-hover:-translate-y-0.5"
                )}
              />
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
