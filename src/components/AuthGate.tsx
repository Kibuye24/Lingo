"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { startAuth, useSession } from "@/lib/auth";
import { useHydrated, useSelectedLanguages } from "@/lib/hooks";
import { selectedLanguages, setSelectedLanguages } from "@/lib/languagePrefs";
import { getSupabase } from "@/lib/supabase";

/**
 * The front door.
 *
 * Runs the auth bootstrap once, then routes the visitor to the right place:
 *
 *  - Signed out → the splash (`/start`). From there "Get started" leads to
 *    onboarding (`/welcome`) and then account creation (`/login`), and "I
 *    already have an account" straight to `/login`; all three are open to
 *    someone without a session.
 *  - Signed in but no language chosen → onboarding.
 *  - Otherwise the app; the splash and login are skipped.
 *
 * Protected content is held behind a loading mark until a decision is made,
 * so nothing flashes before a redirect.
 *
 * When auth isn't configured (local dev without keys) there is no login: a
 * first visit gets the splash and onboarding, then the app runs as a guest.
 */
export default function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, ready, configured } = useSession();
  const languages = useSelectedLanguages();
  const hydrated = useHydrated();
  const pathname = usePathname() ?? "/";
  const router = useRouter();

  const onStart = pathname === "/start";
  const onLogin = pathname === "/login";
  const onWelcome = pathname === "/welcome";
  const chosen = languages.length > 0;
  const userId = user?.id;

  useEffect(() => {
    startAuth();
  }, []);

  // Languages picked in onboarding before the account existed are only on
  // this device. Once someone is signed in, hand them to the account — but
  // only if the account has none of its own, which is then what wins.
  const reconciled = useRef<string | null>(null);
  useEffect(() => {
    if (!userId || reconciled.current === userId) return;
    reconciled.current = userId;
    void pushLocalLanguagesIfAccountHasNone(userId);
  }, [userId]);

  useEffect(() => {
    if (!hydrated) return;

    // Where "/" resolves to. Notifications deep-link with ?to=review because
    // the server doesn't know which language the learner has open.
    const home = () => {
      const to = new URLSearchParams(window.location.search).get("to");
      return to === "review" ? `/${languages[0]}/review` : `/${languages[0]}`;
    };

    if (configured) {
      if (!ready) return;
      if (!user) {
        if (!onStart && !onLogin && !onWelcome) router.replace("/start");
        return;
      }
      if (!chosen) {
        if (!onWelcome) router.replace("/welcome");
        return;
      }
      if (onStart || onLogin || pathname === "/") router.replace(home());
      return;
    }

    // Guest build: no login, but still the splash and choosing a language once.
    if (!chosen) {
      if (!onStart && !onWelcome) router.replace("/start");
      return;
    }
    if (onStart || onLogin || pathname === "/") router.replace(home());
  }, [hydrated, ready, user, chosen, languages, pathname, configured, onStart, onLogin, onWelcome, router]);

  // Decide whether the current page is allowed to show yet. Mirrors the
  // routing above: a page is blocked exactly when a redirect away is coming,
  // or when it isn't known yet whether one is.
  const entry = onStart || onLogin || pathname === "/";
  let blocked: boolean;
  if (!hydrated) {
    blocked = pathname === "/" || onStart;
  } else if (configured && !ready) {
    blocked = !onLogin && !onWelcome;
  } else if (configured && !user) {
    blocked = !onStart && !onLogin && !onWelcome;
  } else if (!chosen) {
    blocked = configured ? !onWelcome : !onStart && !onWelcome;
  } else {
    blocked = entry;
  }

  if (blocked) {
    return (
      <div role="status" aria-label="Loading" className="grid min-h-[70dvh] place-items-center">
        <Image src="/icons/lingo-bubble.png" alt="" width={64} height={64} priority className="size-16 animate-pulse" />
      </div>
    );
  }

  return <>{children}</>;
}

/**
 * Pushes this device's language choice to the account when the account has
 * none (a brand-new sign-up). If the account already has languages they are
 * left alone — the auth bootstrap adopts those locally — and if the lookup
 * fails nothing is written, so a network blip can't replace a saved choice.
 */
async function pushLocalLanguagesIfAccountHasNone(userId: string) {
  const supabase = getSupabase();
  if (!supabase) return;
  const { data, error } = await supabase.from("user_languages").select("lang_code").eq("user_id", userId);
  if (error || !data || data.length > 0) return;
  const local = selectedLanguages();
  if (local.length) setSelectedLanguages(local);
}
