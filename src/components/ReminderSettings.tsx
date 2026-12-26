"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  DEFAULT_REMINDER_HOUR,
  disableReminders,
  enableReminders,
  loadReminderState,
  pushSupport,
  sendTestNotification,
  setReminderHour,
  type PushSupport,
} from "@/lib/push";
import { cn } from "@/lib/cn";

/**
 * Daily reminder controls for this device: on/off, what time, and a test.
 *
 * Per device rather than per account on purpose — notification permission is
 * granted to a browser, and someone may want the nudge on their phone but not
 * their work laptop.
 *
 * Draws its own settings card (rows split by hairlines). Pass `title` to get a
 * section heading above it; nothing at all renders when push isn't configured
 * for this build, heading included. With `rows`, only the rows are returned,
 * for a card the caller draws (Settings) — there every state gets a row, so
 * the card is never empty.
 */
export default function ReminderSettings({
  userId,
  title,
  rows: rowsOnly,
}: {
  userId: string;
  title?: string;
  rows?: boolean;
}) {
  const [support, setSupport] = useState<PushSupport | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [hour, setHour] = useState(DEFAULT_REMINDER_HOUR);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ text: string; bad: boolean } | null>(null);

  useEffect(() => {
    let live = true;
    const current = pushSupport();
    (async () => {
      const state =
        current === "supported"
          ? await loadReminderState(userId).catch(() => null)
          : null;
      if (!live) return;
      setSupport(current);
      if (state) {
        setEnabled(state.enabled);
        setHour(state.reminderHour);
      }
    })();
    return () => {
      live = false;
    };
  }, [userId]);

  if (support === null) return rowsOnly ? <ReminderNote>Checking this device…</ReminderNote> : null;
  if (support === "unconfigured") {
    return rowsOnly ? <ReminderNote>Reminders aren’t switched on for this version of Lingo.</ReminderNote> : null;
  }

  const frame = (rows: ReactNode) => rowsOnly ? rows : (
    <section aria-labelledby={title ? "reminders-heading" : undefined} className={title ? "mt-12" : undefined}>
      {title && (
        <h2 id="reminders-heading" className="mb-5 text-[20px] font-bold tracking-[-0.02em]">
          {title}
        </h2>
      )}
      <div className="divide-y divide-line overflow-hidden rounded-[22px] bg-cream">{rows}</div>
    </section>
  );

  if (support !== "supported") {
    return frame(
      <ReminderNote>
        {support === "needs-install"
          ? "On iPhone and iPad, add Lingo to your Home Screen (Share → Add to Home Screen), then open it from there to turn reminders on."
          : "This browser doesn’t support notifications."}
      </ReminderNote>
    );
  }

  const act = async (work: () => Promise<string | null>, done?: string) => {
    setBusy(true);
    setNote(null);
    const error = await work();
    setBusy(false);
    if (error) setNote({ text: error, bad: true });
    else if (done) setNote({ text: done, bad: false });
    return !error;
  };

  const toggle = async () => {
    if (enabled) {
      await act(async () => {
        await disableReminders();
        return null;
      });
      setEnabled(false);
    } else if (await act(() => enableReminders(userId, hour))) {
      setEnabled(true);
    }
  };

  const changeHour = async (next: number) => {
    const previous = hour;
    setHour(next);
    if (enabled && !(await act(() => setReminderHour(userId, next)))) setHour(previous);
  };

  return frame(
    <>
      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <div className="min-w-0">
          <p id="reminder-label" className="text-[16px] font-semibold">
            Daily reminder
          </p>
          <p className="mt-0.5 text-[13px] leading-snug text-muted">
            A gentle nudge to practise out loud — only on days you haven’t yet.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-labelledby="reminder-label"
          disabled={busy}
          onClick={toggle}
          className={cn(
            "relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 disabled:opacity-60",
            enabled ? "bg-brand-500" : "bg-locked"
          )}
        >
          <span
            aria-hidden
            className={cn(
              "absolute top-0.5 left-0.5 size-6 rounded-full bg-white shadow-soft transition-transform duration-300 ease-[var(--ease-out-soft)]",
              enabled && "translate-x-5"
            )}
          />
        </button>
      </div>

      {enabled && (
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <label htmlFor="reminder-hour" className="text-[16px] font-semibold">
            Remind me at
          </label>
          <select
            id="reminder-hour"
            value={hour}
            disabled={busy}
            onChange={(event) => changeHour(Number(event.target.value))}
            className="h-10 rounded-full bg-white px-4 text-[15px] font-semibold outline-none focus:ring-2 focus:ring-brand-200 disabled:opacity-60"
          >
            {Array.from({ length: 24 }, (_, h) => (
              <option key={h} value={h}>
                {String(h).padStart(2, "0")}:00
              </option>
            ))}
          </select>
        </div>
      )}

      {enabled && (
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="min-w-0">
            <p className="text-[16px] font-semibold">Test notification</p>
            <p className="mt-0.5 text-[13px] leading-snug text-muted">Check that reminders reach this device.</p>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => act(sendTestNotification, "Test sent — check your notifications.")}
            className="press h-10 shrink-0 rounded-full bg-white px-4 text-[14px] font-semibold transition-colors hover:bg-soft disabled:opacity-60"
          >
            Send test
          </button>
        </div>
      )}

      {note && (
        <p role="status" className={cn("px-5 py-3.5 text-[13px] leading-snug", note.bad ? "text-bad" : "text-good")}>
          {note.text}
        </p>
      )}
    </>
  );
}

/** The reminder row when it can't be switched on here, with the reason in place of a switch. */
export function ReminderNote({ children }: { children: ReactNode }) {
  return (
    <div className="px-5 py-4">
      <p className="text-[16px] font-semibold">Daily reminder</p>
      <p className="mt-0.5 text-[13px] leading-snug text-muted">{children}</p>
    </div>
  );
}
