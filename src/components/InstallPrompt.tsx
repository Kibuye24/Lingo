"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useHydrated } from "@/lib/hooks";
import { isIOS, isStandalone } from "@/lib/push";

/**
 * A one-line invitation to install, shown above the floating nav (bottom of
 * the column on desktop, where the nav sits at the left edge).
 *
 * Chromium fires `beforeinstallprompt` when the app qualifies; we hold the
 * event and trigger the real system dialog from the button. iOS has no such
 * event and no programmatic install, so there we show the two taps it takes
 * instead. Hidden once installed, and stays dismissed once closed.
 */

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISSED_KEY = "lingo.install.dismissed.v1";

function storedDismissal(): boolean {
  try {
    return window.localStorage.getItem(DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

export default function InstallPrompt() {
  const hydrated = useHydrated();
  const pathname = usePathname() ?? "/";
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setClosed(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  // Platform and storage can only be read in the browser.
  // Home only: elsewhere the banner would sit on top of a lesson's Continue
  // button or the conversation composer.
  const onHome = pathname.split("/").filter(Boolean).length === 1 && pathname !== "/login" && pathname !== "/welcome";
  if (!hydrated || !onHome || closed || isStandalone() || storedDismissal()) return null;
  const showIOS = !deferred && isIOS();
  if (!deferred && !showIOS) return null;

  const dismiss = () => {
    setClosed(true);
    try {
      window.localStorage.setItem(DISMISSED_KEY, "1");
    } catch {}
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
    setClosed(true);
  };

  return (
    <div
      role="region"
      aria-label="Install Lingo"
      className="fade-in fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+92px)] z-30 mx-auto w-[calc(100%-2rem)] max-w-md lg:bottom-6 lg:left-[120px]"
    >
      <div className="flex items-center gap-3 rounded-[24px] bg-white p-3 shadow-lift ring-1 ring-black/[0.05]">
        <Image src="/icons/lingo-bubble.png" alt="" width={40} height={40} className="ml-1 size-10 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-bold">Install Lingo</p>
          <p className="text-[13px] leading-snug text-muted">
            {deferred
              ? "Opens full screen, works offline, and can remind you to practise."
              : "Tap Share, then “Add to Home Screen” — reminders work from there."}
          </p>
        </div>
        {deferred && (
          <button
            type="button"
            onClick={install}
            className="press h-10 shrink-0 rounded-full bg-ink px-4 text-[14px] font-bold text-white transition-colors hover:bg-ink-soft"
          >
            Install
          </button>
        )}
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="press grid size-9 shrink-0 place-items-center rounded-full bg-soft text-ink transition-colors hover:bg-soft-hover"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
