/*
 * Lingo service worker.
 *
 * Two jobs:
 *
 *  1. Offline. Lessons, review and the sound lab run entirely from the bundle
 *     and localStorage, so once a page and its assets have been fetched they
 *     can be served again with no network. Pages are network-first (a deploy
 *     shows up immediately when online) and fall back to the last copy seen,
 *     then to /offline.html. Build assets are content-hashed, so they are
 *     cache-first and never go stale. Photographs (Unsplash) are cache-first
 *     too, in their own small capped cache, so the ones already seen are
 *     still there offline.
 *
 *  2. Push. Shows the reminder the server sent and, on tap, focuses the app
 *     (or opens it) at the URL the notification carries.
 *
 * Plain JS in public/ on purpose: it must be served from the origin root to
 * control every route, and it must not be content-hashed or the browser could
 * never find the update. Bump VERSION to drop old caches.
 */
const VERSION = "v2";
const PAGES = `lingo-pages-${VERSION}`;
const ASSETS = `lingo-assets-${VERSION}`;
// Photos are immutable per URL, so their cache outlives VERSION bumps.
const PHOTOS = "lingo-photos-v1";
const PHOTO_HOST = "images.unsplash.com";
const PHOTO_LIMIT = 60;
const OFFLINE_URL = "/offline.html";
const PRECACHE = [OFFLINE_URL, "/icons/icon-192.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("lingo-") && key !== PAGES && key !== ASSETS && key !== PHOTOS)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isStaticAsset(url) {
  return (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/icons/") ||
    /\.(?:js|css|woff2?|png|svg|ico|webp)$/.test(url.pathname)
  );
}

async function cacheFirst(request) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

/** Drop the oldest entries (insertion order) once the photo cache is over its cap. */
async function trimPhotos(cache) {
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - PHOTO_LIMIT)).map((key) => cache.delete(key)));
}

/**
 * Cache-first for photographs. An <img> request is no-cors, which yields an
 * opaque response — cacheable, but browsers charge each one megabytes of
 * padding against the storage quota. So ask with CORS first (the image CDN
 * allows it) and keep a real response; only if that is refused fall back to
 * the opaque one, which still works for display.
 */
async function photoFirst(request) {
  const cache = await caches.open(PHOTOS);
  const hit = await cache.match(request.url);
  if (hit) return hit;

  let response;
  try {
    response = await fetch(request.url, { mode: "cors", credentials: "omit" });
  } catch {
    response = await fetch(request);
  }
  if (response.ok || response.type === "opaque") {
    await cache.put(request.url, response.clone());
    trimPhotos(cache);
  }
  return response;
}

async function networkFirstPage(request) {
  const cache = await caches.open(PAGES);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    return (
      (await cache.match(request)) ||
      (await cache.match(OFFLINE_URL)) ||
      new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain" } })
    );
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.hostname === PHOTO_HOST) {
    event.respondWith(photoFirst(request));
    return;
  }
  // Otherwise same-origin only: Supabase and the AI stream must always hit the network.
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirstPage(request));
    return;
  }

  // Client-side navigation payloads vary by header, not URL, so caching them
  // by URL would serve the wrong one. Let them fail offline: the router then
  // falls back to a full navigation, which the branch above can answer.
  if (request.headers.get("RSC") || url.searchParams.has("_rsc")) return;

  if (isStaticAsset(url)) event.respondWith(cacheFirst(request));
});

// ── Push ────────────────────────────────────────────────────────────────────

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { body: event.data ? event.data.text() : "" };
  }

  const title = data.title || "Lingo";
  event.waitUntil(
    self.registration.showNotification(title, {
      body: data.body || "Time for a few phrases, out loud.",
      icon: "/icons/icon-192.png",
      badge: "/icons/badge-96.png",
      // One reminder at a time: a newer one replaces the older in the tray.
      tag: data.tag || "lingo-reminder",
      renotify: Boolean(data.renotify),
      data: { url: data.url || "/" },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "/", self.location.origin).href;

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async (clients) => {
      for (const client of clients) {
        if (new URL(client.url).origin !== self.location.origin) continue;
        await client.focus();
        if ("navigate" in client && client.url !== target) await client.navigate(target).catch(() => {});
        return;
      }
      await self.clients.openWindow(target);
    })
  );
});

// The browser rotated the subscription (rare). Re-subscribe with the same key
// and tell any open page so it can store the new endpoint against the account.
self.addEventListener("pushsubscriptionchange", (event) => {
  const key = event.oldSubscription?.options?.applicationServerKey;
  if (!key) return;
  event.waitUntil(
    self.registration.pushManager
      .subscribe({ userVisibleOnly: true, applicationServerKey: key })
      .then(async () => {
        const clients = await self.clients.matchAll({ type: "window" });
        for (const client of clients) client.postMessage({ type: "lingo:push-resubscribed" });
      })
      .catch(() => {})
  );
});
