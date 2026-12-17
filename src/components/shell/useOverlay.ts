"use client";

import { useEffect, useState } from "react";

/**
 * Shared behaviour for drawers, sheets and panels: stay mounted through the
 * exit transition, close on Escape, and lock page scroll while open.
 *
 * `mounted` says whether to render at all; `visible` flips a frame later so
 * the enter transition has a "from" state to animate out of.
 */
export function useOverlay(open: boolean, onClose: () => void, exitMs = 320) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Timeouts (not rAF) so the transition also runs in throttled tabs, and so
    // no state is set synchronously inside the effect.
    const timers = open
      ? [setTimeout(() => setMounted(true), 0), setTimeout(() => setVisible(true), 20)]
      : [setTimeout(() => setVisible(false), 0), setTimeout(() => setMounted(false), exitMs)];
    return () => timers.forEach(clearTimeout);
  }, [open, exitMs]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return { mounted, visible };
}
