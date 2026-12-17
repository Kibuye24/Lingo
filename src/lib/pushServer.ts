import { sendNotification, setVapidDetails, type PushSubscription as WebPushSubscription } from "web-push";

/**
 * Server side of push: VAPID setup and one send helper shared by the routes.
 *
 * Server-only — it reads the VAPID private key. Never import from a client
 * component.
 */

export interface StoredSubscription {
  endpoint: string;
  p256dh: string;
  auth: string;
}

export interface PushPayload {
  title: string;
  body: string;
  /** Where a tap on the notification lands. */
  url?: string;
  tag?: string;
  renotify?: boolean;
}

let configured: boolean | null = null;

/** False when the keys are missing; callers answer 501 rather than throw. */
export function pushConfigured(): boolean {
  if (configured !== null) return configured;
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  if (!publicKey || !privateKey) return (configured = false);
  setVapidDetails(process.env.VAPID_SUBJECT || "mailto:admin@example.com", publicKey, privateKey);
  return (configured = true);
}

export type SendResult = "sent" | "gone" | "failed";

/**
 * Send one notification. "gone" means the push service says this subscription
 * no longer exists (app uninstalled, permission revoked) and the row should be
 * deleted; "failed" is anything transient.
 */
export async function sendPush(subscription: StoredSubscription, payload: PushPayload): Promise<SendResult> {
  const target: WebPushSubscription = {
    endpoint: subscription.endpoint,
    keys: { p256dh: subscription.p256dh, auth: subscription.auth },
  };
  try {
    // TTL: a reminder that couldn't be delivered within a few hours is stale.
    await sendNotification(target, JSON.stringify(payload), { TTL: 60 * 60 * 4, urgency: "normal" });
    return "sent";
  } catch (error) {
    const status = (error as { statusCode?: number }).statusCode;
    return status === 404 || status === 410 ? "gone" : "failed";
  }
}
