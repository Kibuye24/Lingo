"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useOverlay } from "./shell/useOverlay";
import { cn } from "@/lib/cn";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
}

/**
 * Bottom sheet on a phone, centred dialog on larger screens. Escape or a tap
 * on the backdrop closes it; focus moves inside while it is open and returns
 * to where it was afterwards.
 */
export default function BottomSheet({ open, onClose, title, description, children }: Props) {
  const { mounted, visible } = useOverlay(open, onClose);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) return;
    const previous = document.activeElement as HTMLElement | null;
    if (!panel.current?.contains(previous)) panel.current?.focus();
    return () => previous?.focus();
  }, [visible]);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <div
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-ink/30 backdrop-blur-[2px] transition-opacity duration-300",
          visible ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        tabIndex={-1}
        className={cn(
          "relative w-full max-w-lg rounded-t-[28px] bg-white px-6 pt-3 pb-[calc(env(safe-area-inset-bottom)+24px)] shadow-lift outline-none sm:rounded-[28px] sm:pt-6",
          "transition-all duration-300 ease-[var(--ease-out-soft)]",
          visible
            ? "translate-y-0 opacity-100 sm:scale-100"
            : "translate-y-full opacity-60 sm:translate-y-4 sm:scale-[0.98] sm:opacity-0"
        )}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line sm:hidden" />
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="sheet-title" className="text-xl font-bold">
              {title}
            </h2>
            {description && <p className="mt-1 text-sm text-muted">{description}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="press grid size-9 shrink-0 place-items-center rounded-full bg-soft text-ink hover:bg-soft-hover"
          >
            <X className="size-4" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
}
