"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  Flame,
  Languages,
  Medal,
  Sparkles,
  Trophy,
  Settings,
  type LucideIcon,
} from "lucide-react";
import ReminderSettings from "./ReminderSettings";
import StreakCalendar from "./StreakCalendar";
import Flag from "./shell/Flag";
import { displayName } from "./shell/MenuDrawer";
import { learnedPhraseCount } from "./shell/TopBar";
import { languages } from "@/content";
import { signOut, useSession } from "@/lib/auth";
import { cn } from "@/lib/cn";
import { useHydrated, useProgress, useSelectedLanguages } from "@/lib/hooks";
import { duePhraseIds, streakDays, weekActivity } from "@/lib/progress";
import type { LanguageConfig } from "@/lib/types";

/** The longest run of consecutive practice days ever recorded. */
function longestStreak(activeDays: string[]): number {
  const days = [...new Set(activeDays)].sort().map((iso) => Math.round(Date.parse(iso) / 86_400_000));
  let best = 0;
  let run = 0;
  days.forEach((day, i) => {
    run = i > 0 && day - days[i - 1] === 1 ? run + 1 : 1;
    best = Math.max(best, run);
  });
  return best;
}

/** A phrase counts as mastered after three passing reviews in a row. */
const MASTERED_AFTER = 3;

/**
 * Profile — who is learning and how it is going: the streak, the numbers, this
 * week, the practice calendar and each chosen language, then the few account
 * controls there are (settings, daily reminders for this device, signing out).
 * Numbers are for the language in the URL, except the streaks, the week and
 * the calendar, which count any practice.
 */
export default function ProfileView({ language }: { language: LanguageConfig }) {
  const hydrated = useHydrated();
  const progress = useProgress();
  const selected = useSelectedLanguages();
  const { user } = useSession();
  const router = useRouter();

  const code = language.code;
  const name = displayName(user?.email);
  const lessonsDone = (lang: string) =>
    hydrated ? progress.lessonsCompleted.filter((key) => key.startsWith(`${lang}:`)).length : 0;

  const streak = hydrated ? streakDays(progress) : 0;
  const longest = hydrated ? Math.max(longestStreak(progress.activeDays), streak) : 0;
  const learned = hydrated ? learnedPhraseCount(progress, language) : 0;
  const mastered = hydrated
    ? Object.values(progress.phrases).filter((r) => r.lang === code && r.streak >= MASTERED_AFTER).length
    : 0;
  const tests = hydrated ? progress.testsPassed.filter((key) => key.startsWith(`${code}:`)).length : 0;
  const week = hydrated ? weekActivity(progress) : [];
  const weekDone = week.filter((day) => day.done).length;
  const due = hydrated ? duePhraseIds(progress, code).length : 0;
  const mine = hydrated ? languages.filter((l) => selected.includes(l.code)) : [];

  const stats: { label: string; value: number; unit?: string; Icon: LucideIcon; tint: string }[] = [
    { label: "Day streak", value: streak, unit: streak === 1 ? "day" : "days", Icon: Flame, tint: "text-peach-600" },
    { label: "Lessons done", value: lessonsDone(code), Icon: BookOpen, tint: "text-brand-500" },
    { label: "Phrases learned", value: learned, Icon: Sparkles, tint: "text-brand-400" },
    { label: "Longest streak", value: longest, unit: longest === 1 ? "day" : "days", Icon: Trophy, tint: "tile-3 tile-fg" },
    { label: "Module tests passed", value: tests, Icon: Medal, tint: "tile-1 tile-fg" },
    { label: "Phrases mastered", value: mastered, Icon: Award, tint: "tile-3 tile-fg" },
  ];

  return (
    <div>
      {/* Who you are */}
      <section className="mt-10 flex flex-col items-center text-center">
        <span className="grid size-24 place-items-center rounded-full bg-brand-100 font-display text-[34px] font-bold text-brand-500">
          {(name || "G").slice(0, 1)}
        </span>
        <h1 className="mt-4 max-w-full truncate text-[30px] leading-tight font-extrabold tracking-[-0.035em]">
          {name || "Guest"}
        </h1>
        <p className="mt-1 max-w-full truncate text-[14px] text-muted">
          {user?.email ?? `Learning ${language.nameEn}`}
        </p>
      </section>

      {/* Stats — big numbers, no boxes */}
      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
        {stats.map(({ label, value, unit, Icon, tint }) => (
          <div key={label} className="flex flex-col">
            <Icon aria-hidden className={cn("size-5", tint)} strokeWidth={2} />
            <dt className="order-last mt-1 text-[13px] text-muted">{label}</dt>
            <dd className="mt-2 font-display text-[34px] leading-none font-extrabold tracking-[-0.04em] tabular-nums">
              {value}
              {unit && <span className="ml-1 text-[15px] font-semibold tracking-normal text-muted">{unit}</span>}
            </dd>
          </div>
        ))}
      </dl>

      {due > 0 && (
        <Link
          href={`/${code}/review`}
          className="press mt-8 flex items-center gap-3 rounded-[22px] bg-peach-100 px-5 py-4"
        >
          <span className="min-w-0 flex-1 text-[15px] font-bold">
            Review {due} phrase{due === 1 ? "" : "s"} now
          </span>
          <ArrowRight className="size-4 text-peach-600" />
        </Link>
      )}

      {/* The last seven days */}
      <section aria-labelledby="profile-week" className="mt-12">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 id="profile-week" className="text-[20px] font-bold tracking-[-0.02em]">
            This week
          </h2>
          {hydrated && (
            <span className="text-[14px] font-medium text-muted">
              {weekDone} of 7 days
            </span>
          )}
        </div>
        <ol className="flex min-h-[92px] justify-between rounded-[22px] bg-cream px-4 py-5 sm:px-6">
          {week.map((day, i) => {
            const today = i === week.length - 1;
            const weekday = new Date(`${day.day}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short" });
            return (
              <li key={day.day} className="flex flex-col items-center gap-2">
                <span
                  className={cn(
                    "grid size-9 place-items-center rounded-full",
                    day.done ? "bg-peach-500 text-white" : "bg-white text-locked",
                    today && !day.done && "ring-1 ring-ink/40"
                  )}
                >
                  <Flame aria-hidden className="size-4" strokeWidth={2.2} />
                </span>
                <span className={cn("text-[12px]", today ? "font-bold text-ink" : "text-muted")}>
                  {weekday}
                  <span className="sr-only">{day.done ? ": practised" : ": no practice"}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      {/* The month, one dot per practice day */}
      <section aria-labelledby="profile-days" className="mt-12">
        <Heading id="profile-days">Practice days</Heading>
        <div className="rounded-[22px] bg-cream p-5">
          <StreakCalendar activeDays={progress.activeDays} />
        </div>
      </section>

      {/* Languages */}
      <section aria-labelledby="profile-languages" className="mt-12">
        <Heading id="profile-languages">Your languages</Heading>
        <ul className="space-y-2.5">
          {mine.map((other) => {
            const total = other.lessons.length;
            const done = lessonsDone(other.code);
            const ratio = total ? done / total : 0;
            const active = other.code === code;
            return (
              <li key={other.code}>
                <Link
                  href={`/${other.code}`}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "press group flex items-center gap-4 rounded-[20px] px-4 py-4 transition-colors",
                    active ? "bg-brand-50 ring-1 ring-brand-100" : "bg-cream hover:bg-soft"
                  )}
                >
                  <Flag code={other.code} className="size-10" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span lang={other.locale} className="text-[16px] font-bold">
                        {other.name}
                      </span>
                      <span className="text-[12px] text-muted">{other.nameEn}</span>
                    </span>
                    <span className="mt-2 block h-[5px] overflow-hidden rounded-full bg-track">
                      <span
                        className="block h-full rounded-full bg-brand-400"
                        style={{ width: `${Math.max(ratio * 100, done ? 4 : 0)}%` }}
                      />
                    </span>
                    <span className="mt-1.5 block text-[12px] text-muted">
                      {done} of {total} lessons · {learnedPhraseCount(progress, other)} phrases
                      {active ? " · learning now" : ""}
                    </span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/welcome"
              className="press flex items-center gap-4 rounded-[20px] border border-dashed border-locked px-4 py-4 transition-colors hover:bg-cream"
            >
              <span className="grid size-10 place-items-center rounded-full bg-brand-100 text-brand-600">
                <Languages className="size-5" strokeWidth={1.8} />
              </span>
              <span className="text-[16px] font-semibold">Change languages</span>
            </Link>
          </li>
        </ul>
      </section>

      {/* Voice, speed, sounds and haptics live on their own page */}
      <Link
        href={`/${code}/settings`}
        className="press group mt-12 flex items-center gap-4 rounded-[20px] bg-cream px-4 py-4 transition-colors hover:bg-soft"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-600">
          <Settings className="size-5" strokeWidth={1.8} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[16px] font-semibold">Settings</span>
          <span className="block text-[13px] text-muted">Voice, audio speed, sounds and haptics</span>
        </span>
        <ArrowRight className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
      </Link>

      {/* Reminders belong to a signed-in learner on this device */}
      {user && <ReminderSettings userId={user.id} title="Reminders" />}

      {user && (
        <section aria-labelledby="profile-account" className="mt-12">
          <Heading id="profile-account">Account</Heading>
          <div className="overflow-hidden rounded-[22px] bg-cream px-5 py-4">
            <button
              type="button"
              onClick={async () => {
                await signOut();
                router.replace("/login");
              }}
              className="text-[16px] font-semibold text-bad underline-offset-4 hover:underline"
            >
              Sign out
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-5 text-[20px] font-bold tracking-[-0.02em]">
      {children}
    </h2>
  );
}
