"use client";

import { getSupabase } from "./supabase";

/**
 * Browser side of push reminders.
 *
 * The service worker (public/sw.js) is registered for everyone — it is what
 * makes the app installable and usable offline. A push subscription on top of
 * it is opt-in, per device, and only exists for signed-in users: the reminder
 * is about *their* streak and *their* due phrases, which the server can only
 * know from the account.
 *
 * Storage follows the rest of the app: the row is written straight to Supabase
 * from the browser and Row Level Security scopes it to `auth.uid()`. No custom
 * API sits in between.
 */

const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
export const DEFAULT_REMINDER_HOUR = 19;

export type PushSupport =
  /** Works here; ask away. */
  | "supported"
  /** iPhone/iPad in a browser tab — push only exists once added to the Home Screen. */
  | "needs-install"
  /** No VAPID key in this build. */
  | "unconfigured"
  | "unsupported";

export function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export function isIOS(): boolean {
  if (typeof navigator === "undefined") return false;
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    // iPadOS reports itself as a Mac; the touch points give it away.
    (navigator.userAgent.includes("Mac") && navigator.maxTouchPoints > 1)
  );
}

export function pushSupport(): PushSupport {
  if (typeof window === "undefined") return "unsupported";
  if (!VAPID_PUBLIC_KEY) return "unconfigured";
  const capable =
    "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  if (!capable) return isIOS() && !isStandalone() ? "needs-install" : "unsupported";
  return "supported";
}

/** Idempotent. Safe to call on every page load. */
export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return null;
  try {
    // updateViaCache "none": always revalidate sw.js itself, so a deploy that
    // changes it is picked up on the next visit rather than a day later.
    return await navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" });
  } catch {
    return null;
  }
}

function urlBase64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const raw = window.atob((base64 + padding).replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

function timezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

async function currentSubscription(): Promise<PushSubscription | null> {
  if (pushSupport() !== "supported") return null;
  const registration = await navigator.serviceWorker.getRegistration("/");
  return (await registration?.pushManager.getSubscription()) ?? null;
}

async function saveSubscription(
  userId: string,
  subscription: PushSubscription,
  reminderHour?: number
): Promise<string | null> {
  const supabase = getSupabase();
  if (!supabase) return "Sign in to turn on reminders.";

  const json = subscription.toJSON();
  if (!json.endpoint || !json.keys?.p256dh || !json.keys?.auth) {
    return "This browser returned an incomplete subscription.";
  }

  const row: Record<string, unknown> = {
    endpoint: json.endpoint,
    user_id: userId,
    p256dh: json.keys.p256dh,
    auth: json.keys.auth,
    timezone: timezone(),
    updated_at: new Date().toISOString(),
  };
  if (reminderHour !== undefined) row.reminder_hour = reminderHour;

  const { error } = await supabase.from("push_subscriptions").upsert(row, { onConflict: "endpoint" });
  return error ? error.message : null;
}

export interface ReminderState {
  enabled: boolean;
  reminderHour: number;
}

/** What this device currently has: a live subscription stored for this user. */
export async function loadReminderState(userId: string): Promise<ReminderState> {
  const off = { enabled: false, reminderHour: DEFAULT_REMINDER_HOUR };
  const supabase = getSupabase();
  const subscription = await currentSubscription();
  if (!supabase || !subscription || Notification.permission !== "granted") return off;

  const { data } = await supabase
    .from("push_subscriptions")
    .select("reminder_hour")
    .eq("endpoint", subscription.endpoint)
    .eq("user_id", userId)
    .maybeSingle();

  if (!data) return off;
  return { enabled: true, reminderHour: (data as { reminder_hour: number }).reminder_hour };
}

/** Ask permission, subscribe this device, store it. Returns an error message or null. */
export async function enableReminders(userId: string, reminderHour: number): Promise<string | null> {
  const support = pushSupport();
  if (support === "needs-install") return "Add Lingo to your Home Screen first, then turn reminders on from there.";
  if (support !== "supported" || !VAPID_PUBLIC_KEY) return "Notifications aren't available in this browser.";

  // Must be called from the tap itself — browsers ignore permission requests
  // that don't come from a user gesture.
  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    return permission === "denied"
      ? "Notifications are blocked for this site. Allow them in your browser settings to get reminders."
      : "Notifications weren't allowed.";
  }

  const registration = (await registerServiceWorker()) && (await navigator.serviceWorker.ready);
  if (!registration) return "Couldn't start the background worker.";

  try {
    const subscription =
      (await registration.pushManager.getSubscription()) ??
      (await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
      }));
    return await saveSubscription(userId, subscription, reminderHour);
  } catch (error) {
    return error instanceof Error ? error.message : "Couldn't subscribe to notifications.";
  }
}

export async function setReminderHour(userId: string, reminderHour: number): Promise<string | null> {
  const subscription = await currentSubscription();
  if (!subscription) return "Reminders aren't on for this device.";
  return saveSubscription(userId, subscription, reminderHour);
}

/**
 * Turn reminders off for this device: forget it server-side, then drop the
 * browser subscription. Also called on sign-out, so the next person to sign in
 * on this browser doesn't inherit someone else's nudges.
 */
export async function disableReminders(): Promise<void> {
  const subscription = await currentSubscription().catch(() => null);
  if (!subscription) return;
  const supabase = getSupabase();
  // Delete first, while the session can still pass Row Level Security.
  await supabase?.from("push_subscriptions").delete().eq("endpoint", subscription.endpoint);
  await subscription.unsubscribe().catch(() => {});
}

/**
 * Keep the stored row in step with the browser. Subscriptions can be rotated
 * by the push service, and the learner may have changed timezone; on app start
 * we simply write the current one again. No-op unless already opted in.
 */
export async function refreshSubscription(userId: string): Promise<void> {
  if (pushSupport() !== "supported" || Notification.permission !== "granted") return;
  const subscription = await currentSubscription();
  if (subscription) await saveSubscription(userId, subscription);
}

/** Ask the server to push a sample to this account's devices. */
export async function sendTestNotification(): Promise<string | null> {
  const supabase = getSupabase();
  const { data } = (await supabase?.auth.getSession()) ?? { data: { session: null } };
  const token = data.session?.access_token;
  if (!token) return "Sign in to send a test.";

  const response = await fetch("/api/push/test", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (response.ok) return null;
  const body = (await response.json().catch(() => null)) as { error?: string } | null;
  return body?.error ?? "Couldn't send the test notification.";
}
