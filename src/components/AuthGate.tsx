"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { startAuth, useSession } from "@/lib/auth";
import { useHydrated, useSelectedLanguages } from "@/lib/hooks";

/**
 * The front door.
 *
 * Runs the auth bootstrap once, then routes the user to the right place:
 * signed out → the login page, signed in but no language chosen → onboarding,
 * otherwise the app. Protected content is held behind a splash until a
 * decision is made, so nothing flashes before a redirect.
 *
 * When auth isn't configured (local dev without keys) it steps out of the way
 * entirely and the app runs as a single guest.
 */
export default function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, ready, configured } = useSession();
  const languages = useSelectedLanguages();
  const hydrated = useHydrated();
  const pathname = usePathname() ?? "/";
  const router = useRouter();

  const onLogin = pathname === "/login";
  const onWelcome = pathname === "/welcome";
  const chosen = languages.length > 0;

  useEffect(() => {
    startAuth();
  }, []);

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
        if (!onLogin) router.replace("/login");
        return;
      }
      if (!chosen) {
        if (!onWelcome) router.replace("/welcome");
        return;
      }
      if (onLogin || pathname === "/") router.replace(home());
      return;
    }

    // Guest build: no login, but still choose a language once.
    if (!chosen) {
      if (!onWelcome) router.replace("/welcome");
      return;
    }
    if (onLogin || pathname === "/") router.replace(home());
  }, [hydrated, ready, user, chosen, languages, pathname, configured, onLogin, onWelcome, router]);

  // Decide whether the current page is allowed to show yet.
  let blocked = false;
  if (hydrated) {
    if (configured && ready) {
      if (!user) blocked = !onLogin;
      else if (!chosen) blocked = !onWelcome;
      else if (pathname === "/") blocked = true;
    } else if (configured && !ready) {
      blocked = !onLogin && !onWelcome;
    } else if (!chosen) {
      blocked = !onWelcome;
    } else if (pathname === "/") {
      blocked = true;
    }
  } else {
    blocked = pathname === "/";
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
