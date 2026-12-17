"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, X } from "lucide-react";
import Flag from "./shell/Flag";
import { CIRCLE } from "./shell/TopBar";
import { languages } from "@/content";
import { cn } from "@/lib/cn";
import { useHydrated, useSelectedLanguages } from "@/lib/hooks";
import { setSelectedLanguages } from "@/lib/languagePrefs";

/**
 * Post-signup onboarding: choose the languages to learn.
 *
 * This is what the app opens on once someone has an account but hasn't picked
 * anything yet, and it doubles as the "Change languages" screen reached from
 * the menu — in that case there is a close button back to where they were.
 * The chosen set is what the menu's language switcher offers, so picking is
 * the whole job, and there's nothing about accounts or syncing here.
 */
export default function Onboarding() {
  const router = useRouter();
  const hydrated = useHydrated();
  const chosen = useSelectedLanguages();
  const [picked, setPicked] = useState<string[]>([]);

  // Reflect existing choices once hydrated (also covers the "change" case),
  // without an effect: derive the shown state from the store until first tap.
  const [touched, setTouched] = useState(false);
  const selection = touched ? picked : hydrated ? chosen : [];

  const toggle = (code: string) => {
    const base = touched ? picked : chosen;
    setPicked(base.includes(code) ? base.filter((c) => c !== code) : [...base, code]);
    setTouched(true);
  };

  const start = () => {
    const codes = selection.length ? selection : [languages[0].code];
    setSelectedLanguages(codes);
    router.replace(`/${codes[0]}`);
  };

  // Already set up: this is a visit from the menu, so offer a way out.
  const changing = hydrated && chosen.length > 0;
  const close = () => (window.history.length > 1 ? router.back() : router.replace(`/${chosen[0]}`));

  return (
    <div className="mx-auto flex min-h-dvh max-w-[480px] flex-col">
      <header className="flex min-h-11 items-center justify-between pt-[max(env(safe-area-inset-top),20px)]">
        <Image src="/images/lingo-logo.webp" alt="Lingo" width={80} height={35} priority className="h-8 w-auto" />
        {changing && (
          <button type="button" onClick={close} aria-label="Close" className={CIRCLE}>
            <X className="size-5" />
          </button>
        )}
      </header>

      <div className="flex-1 pt-10 pb-6">
        <h1 className="text-[38px] leading-[1.05] font-extrabold tracking-[-0.04em]">
          Which languages
          <br />
          <span className="text-ghost">do you want to speak?</span>
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          Pick one or more. You can change this anytime.
        </p>

        <div role="group" aria-label="Languages" className="mt-8 space-y-2.5">
          {languages.map((language) => {
            const on = selection.includes(language.code);
            return (
              <button
                key={language.code}
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => toggle(language.code)}
                className={cn(
                  "press flex w-full items-center gap-4 rounded-[20px] px-4 py-4 text-left transition-all",
                  on ? "bg-brand-50 ring-2 ring-brand-400" : "bg-soft hover:bg-soft-hover"
                )}
              >
                <Flag code={language.code} className="size-10" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span lang={language.locale} className="font-display text-[18px] leading-tight font-bold">
                      {language.name}
                    </span>
                    <span className="text-[13px] text-muted">{language.nameEn}</span>
                  </span>
                  <span className="mt-1 block text-[13px] leading-snug text-muted">{language.blurb}</span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-full transition-colors",
                    on ? "bg-brand-500 text-white" : "bg-white ring-1 ring-locked"
                  )}
                >
                  {on && <Check className="size-3.5" strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-bleed so the pinned layer has no edges beside the button */}
      <div className="sticky bottom-0 -mx-6 bg-gradient-to-t from-white from-75% to-white/0 px-6 pt-5 pb-[max(env(safe-area-inset-bottom),8px)] sm:-mx-8 sm:px-8">
        <button
          type="button"
          onClick={start}
          disabled={selection.length === 0}
          className="press h-14 w-full rounded-full bg-ink text-[16px] font-bold text-white transition-[opacity,background-color] hover:bg-ink-soft disabled:opacity-25"
        >
          {selection.length > 1 ? `Continue with ${selection.length} languages` : "Continue"}
        </button>
      </div>
    </div>
  );
}
