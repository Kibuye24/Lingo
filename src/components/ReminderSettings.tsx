"use client";

import { useEffect, useState } from "react";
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

/**
 * Daily reminder controls for this device: on/off, what time, and a test.
 *
 * Per device rather than per account on purpose — notification permission is
 * granted to a browser, and someone may want the nudge on their phone but not
 * their work laptop.
 */
export default function ReminderSettings({ userId }: { userId: string }) {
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

  if (support === null || support === "unconfigured") return null;

  if (support !== "supported") {
    return (
      <div className="px-2.5 py-2">
        <p className="text-sm font-medium">Daily reminder</p>
        <p className="mt-0.5 text-xs text-muted">
          {support === "needs-install"
            ? "On iPhone and iPad, add Lingo to your Home Screen (Share → Add to Home Screen), then open it from there to turn reminders on."
            : "This browser doesn't support notifications."}
        </p>
      </div>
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

  return (
    <div className="px-2.5 py-2">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p id="reminder-label" className="text-sm font-medium">
            Daily reminder
          </p>
          <p className="text-xs text-muted">Only on days you haven&apos;t practised.</p>
        </div>
        <button
          role="switch"
          aria-checked={enabled}
          aria-labelledby="reminder-label"
          disabled={busy}
          onClick={toggle}
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors disabled:opacity-60 ${
            enabled ? "bg-accent" : "bg-line"
          }`}
        >
          <span
            aria-hidden
            className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
              enabled ? "translate-x-5" : ""
            }`}
          />
        </button>
      </div>

      {enabled && (
        <div className="mt-2 flex items-center gap-2">
          <label htmlFor="reminder-hour" className="text-xs text-muted">
            Remind me at
          </label>
          <select
            id="reminder-hour"
            value={hour}
            disabled={busy}
            onChange={(event) => changeHour(Number(event.target.value))}
            className="rounded-lg border border-line bg-surface px-2 py-1 text-sm"
          >
            {Array.from({ length: 24 }, (_, h) => (
              <option key={h} value={h}>
                {String(h).padStart(2, "0")}:00
              </option>
            ))}
          </select>
          <button
            disabled={busy}
            onClick={() => act(sendTestNotification, "Test sent — check your notifications.")}
            className="ml-auto rounded-lg px-2 py-1 text-xs font-medium text-accent hover:bg-sunk disabled:opacity-60"
          >
            Send test
          </button>
        </div>
      )}

      {note && (
        <p role="status" className={`mt-2 text-xs ${note.bad ? "text-bad" : "text-good"}`}>
          {note.text}
        </p>
      )}
    </div>
  );
}
