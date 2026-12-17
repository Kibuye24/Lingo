"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import MenuDrawer from "./MenuDrawer";
import SearchSheet from "./SearchSheet";
import { chromeFor } from "./routes";
import { getLanguage } from "@/content";

/** The soft round button used across headers. */
export const CIRCLE =
  "press grid size-11 shrink-0 place-items-center rounded-full bg-soft text-ink transition-colors hover:bg-soft-hover";

/** Minimal two-line menu glyph (second line shorter). */
function MenuGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-[22px]"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <path d="M4 9h16" />
      <path d="M4 15h10" />
    </svg>
  );
}

/**
 * The page header, chosen by route: a tab's landing page gets the logo with
 * search and menu; a page inside a tab gets back, a quiet label and menu;
 * full-screen flows get nothing and draw their own.
 */
export default function TopBar() {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const language = getLanguage(pathname.split("/")[1] ?? "");
  const chrome = chromeFor(pathname);
  if (!language || chrome.kind === "immersive") return null;

  const home = `/${language.code}`;
  const menu = (
    <button
      type="button"
      onClick={() => setMenuOpen(true)}
      aria-label="Open menu"
      aria-haspopup="dialog"
      className={CIRCLE}
    >
      <MenuGlyph />
    </button>
  );

  return (
    <header className="mx-auto flex w-full max-w-[720px] items-center justify-between px-6 pt-[max(env(safe-area-inset-top),20px)] sm:px-8 sm:pt-8">
      {chrome.kind === "top" ? (
        <>
          <Link href={home} aria-label="Lingo home" className="press -ml-1">
            <Image src="/images/lingo-logo.webp" alt="Lingo" width={80} height={35} priority className="h-8 w-auto" />
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search lessons and phrases"
              className={CIRCLE}
            >
              <Search className="size-5" strokeWidth={2} />
            </button>
            {menu}
          </div>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={() => (window.history.length > 1 ? router.back() : router.push(home))}
            aria-label="Back"
            className={CIRCLE}
          >
            <ArrowLeft className="size-5" />
          </button>
          <span className="text-[14px] font-semibold text-muted">{chrome.label}</span>
          {menu}
        </>
      )}

      <SearchSheet open={searchOpen} onClose={() => setSearchOpen(false)} language={language} />
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} language={language} />
    </header>
  );
}
