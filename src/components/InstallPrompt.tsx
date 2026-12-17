"use client";

import { useEffect, useState } from "react";
import { CloseIcon } from "./Icons";
import { useHydrated } from "@/lib/hooks";
import { isIOS, isStandalone } from "@/lib/push";

/**
 * A one-line invitation to install, shown above the tab bar.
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
  if (!hydrated || closed || isStandalone() || storedDismissal()) return null;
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
      className="fade-in fixed inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-30 mx-auto w-[calc(100%-2rem)] max-w-md"
    >
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 shadow-lg">
        <span
          aria-hidden
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent font-semibold text-white"
        >
          L
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Install Lingo</p>
          <p className="text-xs text-muted">
            {deferred
              ? "Opens full screen, works offline, and can remind you to practise."
              : "Tap Share, then “Add to Home Screen” — reminders work from there."}
          </p>
        </div>
        {deferred && (
          <button
            onClick={install}
            className="shrink-0 rounded-full bg-accent px-3.5 py-2 text-sm font-semibold text-white"
          >
            Install
          </button>
        )}
        <button
          onClick={dismiss}
          aria-label="Dismiss"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted hover:bg-sunk"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
