import { createClient } from "@supabase/supabase-js";
import { pushConfigured, sendPush, type PushPayload } from "@/lib/pushServer";

/**
 * The daily reminder run — call it from a scheduler (see vercel.json).
 *
 * For every subscribed device it decides, from the same tables the app syncs
 * to, whether a nudge is useful right now:
 *
 *   - it is at or past the learner's chosen hour in their own timezone,
 *   - they haven't already been reminded today, and
 *   - they haven't practised today (an `active_days` row would exist).
 *
 * The message is built from their real state: a streak about to break beats a
 * count of due phrases, which beats a generic prompt. Safe to run hourly or
 * once a day; `last_sent_on` makes repeat runs no-ops.
 *
 * Reads across all users, so it needs the service-role key and is locked
 * behind CRON_SECRET.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

interface SubscriptionRow {
  endpoint: string;
  user_id: string;
  p256dh: string;
  auth: string;
  timezone: string;
  reminder_hour: number;
  last_sent_on: string | null;
}

function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Hour of day (0-23) in the given IANA zone; falls back to UTC on a bad zone. */
function localHour(now: Date, timeZone: string): number {
  try {
    const hour = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone }).format(now);
    return Number(hour);
  } catch {
    return now.getUTCHours();
  }
}

/** Consecutive active days ending yesterday — the streak that today would extend. */
function streakAtRisk(days: Set<string>, now: Date): number {
  const cursor = new Date(now);
  let count = 0;
  for (;;) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
    if (!days.has(isoDay(cursor))) return count;
    count++;
  }
}

function buildMessage(streak: number, due: number): PushPayload {
  if (streak > 0) {
    return {
      title: `Keep your ${streak}-day streak`,
      body:
        due > 0
          ? `${due} phrase${due === 1 ? " is" : "s are"} ready for review. Two minutes out loud keeps it going.`
          : "You haven't practised yet today. One short lesson keeps it going.",
      url: due > 0 ? "/?to=review" : "/",
    };
  }
  if (due > 0) {
    return {
      title: `${due} phrase${due === 1 ? "" : "s"} to review`,
      body: "They're due today — say them once more before they fade.",
      url: "/?to=review",
    };
  }
  return { title: "Time for Lingo", body: "A few phrases, out loud. Pick up where you left off.", url: "/" };
}

async function run(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return Response.json({ error: "CRON_SECRET is not set." }, { status: 501 });
  if (req.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey || !pushConfigured()) {
    return Response.json({ error: "Push notifications aren't configured on this server." }, { status: 501 });
  }

  const supabase = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const now = new Date();
  // The app records practice days and due dates as UTC ISO dates
  // (src/lib/progress.ts), so "today" here must be the same UTC date.
  const today = isoDay(now);

  const { data: rows, error } = await supabase
    .from("push_subscriptions")
    .select("endpoint, user_id, p256dh, auth, timezone, reminder_hour, last_sent_on");
  if (error) return Response.json({ error: error.message }, { status: 500 });

  const candidates = ((rows ?? []) as SubscriptionRow[]).filter(
    (row) => row.last_sent_on !== today && localHour(now, row.timezone) >= row.reminder_hour
  );
  const userIds = [...new Set(candidates.map((row) => row.user_id))];
  if (!userIds.length) return Response.json({ sent: 0, skipped: 0, removed: 0 });

  // Sixty days of history is plenty to describe a streak in a notification.
  const since = new Date(now);
  since.setUTCDate(since.getUTCDate() - 60);

  const [dayRes, dueRes] = await Promise.all([
    supabase.from("active_days").select("user_id, day").in("user_id", userIds).gte("day", isoDay(since)),
    supabase.from("phrase_progress").select("user_id").in("user_id", userIds).lte("due_at", today),
  ]);

  const daysByUser = new Map<string, Set<string>>();
  for (const row of (dayRes.data ?? []) as { user_id: string; day: string }[]) {
    if (!daysByUser.has(row.user_id)) daysByUser.set(row.user_id, new Set());
    daysByUser.get(row.user_id)!.add(String(row.day).slice(0, 10));
  }
  const dueByUser = new Map<string, number>();
  for (const row of (dueRes.data ?? []) as { user_id: string }[]) {
    dueByUser.set(row.user_id, (dueByUser.get(row.user_id) ?? 0) + 1);
  }

  let sent = 0;
  let skipped = 0;
  let removed = 0;

  await Promise.all(
    candidates.map(async (row) => {
      const days = daysByUser.get(row.user_id) ?? new Set<string>();
      if (days.has(today)) {
        skipped++;
        return;
      }

      const message = buildMessage(streakAtRisk(days, now), dueByUser.get(row.user_id) ?? 0);
      const result = await sendPush(row, message);

      if (result === "sent") {
        sent++;
        await supabase.from("push_subscriptions").update({ last_sent_on: today }).eq("endpoint", row.endpoint);
      } else if (result === "gone") {
        removed++;
        await supabase.from("push_subscriptions").delete().eq("endpoint", row.endpoint);
      }
    })
  );

  return Response.json({ sent, skipped, removed });
}

// Vercel Cron issues GET; other schedulers can POST.
export const GET = run;
export const POST = run;
