"use client";

import { useEffect } from "react";
import { useSession } from "@/lib/auth";
import { refreshSubscription, registerServiceWorker } from "@/lib/push";

/**
 * Mounted once at the root. Registers the service worker (installability,
 * offline) and, for a signed-in user who already opted in on this device,
 * re-saves the push subscription so the stored endpoint and timezone stay
 * current. Renders nothing.
 */
export default function PwaManager() {
  const { user } = useSession();
  const userId = user?.id;

  useEffect(() => {
    // The dev server rebuilds assets under stable URLs; a caching worker there
    // only serves stale code.
    if (process.env.NODE_ENV !== "production") return;
    void registerServiceWorker();
  }, []);

  useEffect(() => {
    if (!userId) return;
    void refreshSubscription(userId);

    // The worker re-subscribed after the push service rotated the endpoint.
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === "lingo:push-resubscribed") void refreshSubscription(userId);
    };
    navigator.serviceWorker?.addEventListener("message", onMessage);
    return () => navigator.serviceWorker?.removeEventListener("message", onMessage);
  }, [userId]);

  return null;
}
