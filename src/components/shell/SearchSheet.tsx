"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Lock, Search, SearchX, X } from "lucide-react";
import { useOverlay } from "./useOverlay";
import { cn } from "@/lib/cn";
import { contentForLevel, levels } from "@/content/levels";
import { computeUnitStates } from "@/lib/gating";
import { useProgress } from "@/lib/hooks";
import type { LanguageConfig } from "@/lib/types";

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "'")
    .toLowerCase();

interface Props {
  open: boolean;
  onClose: () => void;
  language: LanguageConfig;
}

/**
 * Search, as a panel that drops in from the top of the page. Finds lessons by
 * title, phrase or English meaning (accent-insensitive). Results appear once
 * you type. Lessons in a module that is still locked are shown but not opened.
 */
export default function SearchSheet({ open, onClose, language }: Props) {
  const { mounted, visible } = useOverlay(open, onClose, 250);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const progress = useProgress();

  useEffect(() => {
    if (visible) input.current?.focus();
  }, [visible]);

  const states = useMemo(
    // Gate each level on its own, as Learn does: the first module of a level
    // is open even when the level below is unfinished.
    () =>
      levels.flatMap(({ id }) => {
        const { units, lessons } = contentForLevel(language, id);
        return computeUnitStates(language.code, units, lessons, progress);
      }),
    [language, progress]
  );

  const results = useMemo(() => {
    const needle = fold(q.trim());
    if (!needle) return [];
    return states
      .flatMap(({ unit, lessons, unlocked }) =>
        lessons.map((lesson) => {
          const hit = lesson.phrases.find(
            (p) => fold(p.target).includes(needle) || fold(p.en).includes(needle)
          );
          const match =
            fold(lesson.title).includes(needle) ||
            fold(lesson.titleEn).includes(needle) ||
            fold(unit.titleEn).includes(needle) ||
            Boolean(hit);
          return match ? { lesson, unit, hit, unlocked } : null;
        })
      )
      .filter((row) => row !== null)
      .slice(0, 30);
  }, [q, states]);

  if (!mounted) return null;

  const close = () => {
    setQ("");
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div
        onClick={close}
        className={cn(
          "absolute inset-0 bg-ink/20 backdrop-blur-[3px] transition-opacity duration-250",
          visible ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className={cn(
          "relative mx-auto mt-[max(env(safe-area-inset-top),16px)] w-[calc(100%-24px)] max-w-[560px] overflow-hidden rounded-[24px] bg-white shadow-[0_24px_60px_-20px_rgb(23_25_35/0.35)] ring-1 ring-black/[0.04] sm:mt-20",
          "transition-all duration-250 ease-[var(--ease-out-soft)]",
          visible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
        )}
      >
        <label className="flex items-center gap-3 px-5">
          <Search className="size-5 shrink-0 text-muted" />
          <span className="sr-only">Search lessons and phrases</span>
          <input
            ref={input}
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Search"
            enterKeyHint="search"
            className="h-16 min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-muted/80"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="grid size-9 shrink-0 place-items-center rounded-full bg-soft text-ink transition-colors hover:bg-soft-hover"
          >
            <X className="size-4" />
          </button>
        </label>

        {q.trim() && (
          <div className="no-scrollbar max-h-[60dvh] overflow-y-auto border-t border-line px-2 py-2">
            {results.length === 0 ? (
              <div className="flex flex-col items-center px-4 py-10 text-center">
                <SearchX className="size-7 text-brand-300" />
                <p className="mt-3 font-semibold">Nothing found for “{q}”</p>
                <p className="mt-1 text-[14px] text-muted">Try an English word, or a simpler phrase.</p>
              </div>
            ) : (
              <ul>
                {results.map(({ lesson, unit, hit, unlocked }) => {
                  const done = progress.lessonsCompleted.includes(`${language.code}:${lesson.id}`);
                  return (
                    <li key={lesson.id}>
                      <button
                        type="button"
                        disabled={!unlocked}
                        onClick={() => {
                          close();
                          router.push(`/${language.code}/les/${lesson.id}`);
                        }}
                        className="flex w-full items-center gap-3 rounded-[16px] px-3 py-3 text-left transition-colors hover:bg-soft disabled:opacity-50 disabled:hover:bg-transparent"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15px] font-semibold">{lesson.title}</span>
                          <span className="block truncate text-[13px] text-muted">
                            {hit ? `${hit.target} — ${hit.en}` : `${unit.titleEn} · ${lesson.titleEn}`}
                          </span>
                        </span>
                        {!unlocked ? (
                          <Lock className="size-4 text-muted" aria-label="Locked" />
                        ) : (
                          done && <Check className="size-4 text-brand-500" strokeWidth={3} aria-label="Completed" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
