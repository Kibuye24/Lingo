"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { ChevronRight, Languages, LogOut, RotateCcw, Settings, UserRound, X } from "lucide-react";
import Flag from "./Flag";
import { useOverlay } from "./useOverlay";
import { languages } from "@/content";
import { signOut, useSession } from "@/lib/auth";
import { cn } from "@/lib/cn";
import { useProgress, useSelectedLanguages } from "@/lib/hooks";
import { duePhraseIds } from "@/lib/progress";
import type { LanguageConfig } from "@/lib/types";

interface Props {
  open: boolean;
  onClose: () => void;
  language: LanguageConfig;
}

/** Display name from the sign-in email: "amina@…" → "Amina". */
export function displayName(email: string | null | undefined): string {
  const local = email?.split("@")[0] ?? "";
  return local ? local.charAt(0).toUpperCase() + local.slice(1) : "";
}

/** Account drawer that slides in from the right: who you are, your languages, settings, and sign out. */
export default function MenuDrawer({ open, onClose, language }: Props) {
  const { mounted, visible } = useOverlay(open, onClose);
  const { user, configured } = useSession();
  const selected = useSelectedLanguages();
  const progress = useProgress();
  const router = useRouter();

  if (!mounted) return null;

  const name = displayName(user?.email);
  const mine = languages.filter((l) => selected.includes(l.code));
  const due = duePhraseIds(progress, language.code).length;

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-ink/25 backdrop-blur-[2px] transition-opacity duration-300",
          visible ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "absolute inset-y-0 right-0 flex w-[min(86vw,360px)] flex-col overflow-y-auto bg-white px-6 pt-[max(env(safe-area-inset-top),20px)] pb-[max(env(safe-area-inset-bottom),24px)] shadow-lift outline-none",
          "transition-transform duration-300 ease-[var(--ease-out-soft)]",
          visible ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="press grid size-11 place-items-center rounded-full bg-soft text-ink hover:bg-soft-hover"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Who you are */}
        <Link
          href={`/${language.code}/profiel`}
          onClick={onClose}
          className="press mt-4 flex items-center gap-4 rounded-[22px] bg-cream p-4"
        >
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-100 font-display text-xl font-bold text-brand-500">
            {(name || "?").slice(0, 1)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[17px] font-bold">{name || "Guest"}</span>
            <span className="block truncate text-[13px] text-muted">Learning {language.nameEn}</span>
          </span>
          <ChevronRight className="size-4 shrink-0 text-muted" />
        </Link>

        {/* Languages being learned */}
        {mine.length > 1 && (
          <div className="mt-6">
            <p className="px-2 text-[12px] font-semibold tracking-wide text-muted uppercase">Your languages</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {mine.map((other) => (
                <li key={other.code}>
                  <Link
                    href={`/${other.code}`}
                    onClick={onClose}
                    aria-current={other.code === language.code ? "true" : undefined}
                    className={cn(
                      "press flex h-10 items-center gap-2 rounded-full pr-4 pl-2 text-[14px] font-semibold transition-colors",
                      other.code === language.code
                        ? "bg-brand-100 text-brand-600"
                        : "bg-soft text-ink hover:bg-soft-hover"
                    )}
                  >
                    <Flag code={other.code} />
                    {other.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <nav aria-label="Account" className="mt-6">
          <ul>
            <li>
              <DrawerLink
                href={`/${language.code}/profiel`}
                onClick={onClose}
                icon={<UserRound className="size-5" strokeWidth={1.8} />}
              >
                Profile &amp; reminders
              </DrawerLink>
            </li>
            <li>
              <DrawerLink
                href={`/${language.code}/review`}
                onClick={onClose}
                icon={<RotateCcw className="size-5" strokeWidth={1.8} />}
                aside={due > 0 ? `${due} due` : undefined}
              >
                Review
              </DrawerLink>
            </li>
            <li>
              <DrawerLink href="/welcome" onClick={onClose} icon={<Languages className="size-5" strokeWidth={1.8} />}>
                Change languages
              </DrawerLink>
            </li>
            <li>
              <DrawerLink
                href={`/${language.code}/settings`}
                onClick={onClose}
                icon={<Settings className="size-5" strokeWidth={1.8} />}
              >
                Settings
              </DrawerLink>
            </li>
          </ul>
        </nav>

        <div className="mt-auto border-t border-line pt-4">
          {configured && user && (
            <button
              type="button"
              onClick={async () => {
                onClose();
                await signOut();
                router.replace("/login");
              }}
              className="press flex w-full items-center gap-4 rounded-2xl px-2 py-3.5 text-left text-[16px] font-semibold text-bad transition-colors hover:bg-bad-soft"
            >
              <LogOut className="size-5" strokeWidth={1.8} />
              Sign out
            </button>
          )}
          <p className="mt-4 truncate px-2 text-[12px] text-muted">{user?.email ?? "Lingo"}</p>
        </div>
      </div>
    </div>,
    document.body
  );
}

function DrawerLink({
  href,
  onClick,
  icon,
  aside,
  children,
}: {
  href: string;
  onClick: () => void;
  icon: ReactNode;
  aside?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="group flex items-center gap-4 rounded-2xl px-2 py-3.5 text-[16px] font-semibold transition-colors hover:bg-soft"
    >
      <span className="text-ink-soft">{icon}</span>
      <span className="flex-1">{children}</span>
      {aside && (
        <span className="rounded-full bg-peach-100 px-2.5 py-0.5 text-[12px] font-bold text-peach-600">{aside}</span>
      )}
      <ChevronRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
