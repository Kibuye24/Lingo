import { createClient } from "@supabase/supabase-js";
import { pushConfigured, sendPush, type StoredSubscription } from "@/lib/pushServer";

/**
 * Send a sample notification to the caller's own devices.
 *
 * Authenticated with the caller's Supabase access token, and the lookup runs
 * *as that user* — Row Level Security does the scoping, so this route needs no
 * service-role key and cannot reach anyone else's subscriptions.
 */
export async function POST(req: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey || !pushConfigured()) {
    return Response.json({ error: "Push notifications aren't configured on this server." }, { status: 501 });
  }

  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return Response.json({ error: "Not signed in." }, { status: 401 });

  const supabase = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });

  const { data: auth, error: authError } = await supabase.auth.getUser(token);
  if (authError || !auth.user) return Response.json({ error: "Not signed in." }, { status: 401 });

  const { data, error } = await supabase
    .from("push_subscriptions")
    .select("endpoint, p256dh, auth")
    .eq("user_id", auth.user.id);
  if (error) return Response.json({ error: error.message }, { status: 500 });

  const subscriptions = (data ?? []) as StoredSubscription[];
  if (!subscriptions.length) {
    return Response.json({ error: "No device is subscribed for this account yet." }, { status: 404 });
  }

  const results = await Promise.all(
    subscriptions.map(async (subscription) => {
      const result = await sendPush(subscription, {
        title: "Lingo",
        body: "Reminders are on. This is what your daily nudge will look like.",
        url: "/",
        tag: "lingo-test",
        renotify: true,
      });
      if (result === "gone") {
        await supabase.from("push_subscriptions").delete().eq("endpoint", subscription.endpoint);
      }
      return result;
    })
  );

  const sent = results.filter((result) => result === "sent").length;
  if (!sent) return Response.json({ error: "The push service rejected the notification." }, { status: 502 });
  return Response.json({ sent });
}
