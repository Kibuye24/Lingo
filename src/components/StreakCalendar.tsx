"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * A month grid of practice days, expanded from the streak row on the home
 * screen and shown on the profile page. Shows more than the last seven days so a run feels like a run —
 * active days filled, today ringed, with month-to-month paging.
 */
export default function StreakCalendar({ activeDays }: { activeDays: string[] }) {
  const active = new Set(activeDays);
  const [offset, setOffset] = useState(0); // months back from the current one

  const now = new Date();
  const view = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const year = view.getFullYear();
  const month = view.getMonth();

  const monthName = view.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const startWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayIso = now.toISOString().slice(0, 10);

  const cells: (string | null)[] = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(`${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
  }

  const pager =
    "press grid size-9 place-items-center rounded-full bg-soft text-ink transition-colors hover:bg-soft-hover disabled:opacity-30";

  return (
    <div>
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => setOffset((o) => o - 1)} aria-label="Previous month" className={pager}>
          <ChevronLeft className="size-4" />
        </button>
        <span className="text-[15px] font-bold">{monthName}</span>
        <button
          type="button"
          onClick={() => setOffset((o) => Math.min(0, o + 1))}
          aria-label="Next month"
          disabled={offset >= 0}
          className={pager}
        >
          <ChevronRight className="size-4" />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-y-1 text-center">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i} className="pb-1 text-[11px] font-semibold text-muted">
            {d}
          </span>
        ))}
        {cells.map((iso, i) => {
          if (!iso) return <span key={`b${i}`} />;
          const on = active.has(iso);
          const isToday = iso === todayIso;
          return (
            <span
              key={iso}
              aria-current={isToday ? "date" : undefined}
              className={cn(
                "mx-auto grid size-9 place-items-center rounded-full text-[13px] tabular-nums",
                on ? "bg-peach-500 font-bold text-white" : "text-ink-soft",
                isToday && !on && "font-bold text-ink ring-1 ring-ink/40"
              )}
            >
              {Number(iso.slice(-2))}
            </span>
          );
        })}
      </div>
    </div>
  );
}
