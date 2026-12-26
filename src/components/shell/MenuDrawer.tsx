"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ChevronRight, CircleHelp, LogIn, LogOut, Settings, UserRound, X } from "lucide-react";
import { useOverlay } from "./useOverlay";
import { contentForLevel, levels, studyLevelFor, type Level } from "@/content/levels";
import { signOut, useSession } from "@/lib/auth";
import { cn } from "@/lib/cn";
import { usePlacement } from "@/lib/placement";
import { useSettings } from "@/lib/settings";
import type { LanguageConfig } from "@/lib/types";
import pkg from "../../../package.json";

/** "0.1.0" → "0.1": the version as the app shows it. */
export const APP_VERSION = pkg.version.split(".").slice(0, 2).join(".");

interface Props {
  open: boolean;
  onClose: () => void;
  language: LanguageConfig;
}

/**
 * What to call the learner: the name they set in Settings, otherwise one made
 * from the sign-in email ("amina@…" → "Amina"), otherwise nothing.
 */
export function displayName(email: string | null | undefined, chosen?: string): string {
  if (chosen?.trim()) return chosen.trim();
  const local = email?.split("@")[0] ?? "";
  return local ? local.charAt(0).toUpperCase() + local.slice(1) : "";
}

/** The learner's display name, following Settings and the session. */
export function useDisplayName(): string {
  const { user } = useSession();
  const { name } = useSettings();
  return displayName(user?.email, name);
}

/** The level a language is being studied at: the one picked in onboarding, when it has lessons. */
export function useStudyLevel(language: LanguageConfig): Level {
  const placed = usePlacement(language.code);
  return useMemo(() => {
    const ready = levels.map((l) => l.id).filter((id) => contentForLevel(language, id).lessons.length > 0);
    return studyLevelFor(placed ?? "A1", ready) ?? "A1";
  }, [language, placed]);
}

/**
 * Account drawer that slides in from the right: who you are (leading to
 * Profile), the account links, and sign out pinned to the bottom. Switching
 * language lives on Profile and in Settings.
 */
export default function MenuDrawer({ open, onClose, language }: Props) {
  const { mounted, visible } = useOverlay(open, onClose);
  const { user, configured } = useSession();
  const name = useDisplayName();
  const level = useStudyLevel(language);
  const router = useRouter();

  if (!mounted) return null;

  const items = [
    { href: `/${language.code}/profiel`, label: "Profile", Icon: UserRound },
    { href: `/${language.code}/settings`, label: "Settings", Icon: Settings },
    { href: `/${language.code}/help`, label: "Help & support", Icon: CircleHelp },
  ];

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
            {(name || "G").slice(0, 1).toUpperCase()}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[17px] font-bold">{name || "Guest"}</span>
            <span className="block truncate text-[13px] text-muted">
              Learning {language.nameEn} · {level}
            </span>
          </span>
          <ChevronRight className="size-4 shrink-0 text-muted" />
        </Link>

        {/* Account links */}
        <nav aria-label="Account" className="mt-6">
          <ul>
            {items.map(({ href, label, Icon }) => (
              <li key={href}>
                <DrawerLink href={href} onClick={onClose} icon={<Icon className="size-5" strokeWidth={1.8} />}>
                  {label}
                </DrawerLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sign out — pinned to the bottom; guest builds have no account to leave */}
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
          {configured && !user && (
            <Link
              href="/login"
              onClick={onClose}
              className="press flex w-full items-center gap-4 rounded-2xl px-2 py-3.5 text-[16px] font-semibold transition-colors hover:bg-soft"
            >
              <LogIn className="size-5 text-ink-soft" strokeWidth={1.8} />
              Sign in
            </Link>
          )}
          <p className="mt-4 px-2 text-[12px] text-muted">Lingo · v{APP_VERSION}</p>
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
  children,
}: {
  href: string;
  onClick: () => void;
  icon: ReactNode;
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
      <ChevronRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
