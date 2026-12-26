"use client";

import { useCallback, useState, type ReactNode } from "react";
import { ImageOff } from "lucide-react";
import { unsplash } from "@/lib/photos";

interface Props {
  /** Unsplash photo id (see `photos` in `@/lib/photos`). */
  id: string;
  alt: string;
  width?: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /**
   * Background classes for the placeholder and the fallback (e.g. a gradient),
   * so a photo that never arrives still reads as a deliberate tinted surface.
   */
  tint?: string;
  /**
   * Drawn underneath the photograph: visible while it loads and if it fails,
   * covered once it arrives. For a texture that makes the fallback feel designed.
   */
  children?: ReactNode;
}

const cx = (...parts: (string | false | null | undefined)[]) =>
  parts.filter(Boolean).join(" ");

/** Photograph with a soft loading placeholder and a graceful offline fallback. */
export default function Photo({
  id,
  alt,
  width = 800,
  className,
  imgClassName,
  priority,
  tint,
  children,
}: Props) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  // A server-rendered <img> can finish (or fail) before React attaches its
  // handlers, so read where it already stands when the element mounts.
  const settle = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete) setState(img.naturalWidth > 0 ? "ready" : "error");
  }, []);
  return (
    <div
      className={cx(
        !className?.includes("absolute") && "relative",
        "overflow-hidden",
        tint ?? "bg-[#efebe6]",
        className,
      )}
    >
      {state === "loading" && !tint && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#f1ede8] to-[#e9e4f3]" />
      )}
      {children}
      {state === "error" ? (
        <div className="absolute inset-0 grid place-items-center text-muted">
          {!tint && !children && <ImageOff className="size-5" aria-hidden />}
          <span className="sr-only">{alt}</span>
        </div>
      ) : (
        // Plain <img>: Unsplash sizes via URL params, so no Next image optimisation config is needed.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={settle}
          src={unsplash(id, width)}
          srcSet={`${unsplash(id, width)} 1x, ${unsplash(id, width * 2)} 2x`}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setState("ready")}
          onError={() => setState("error")}
          className={cx(
            "relative size-full object-cover transition-opacity duration-500",
            state === "ready" ? "opacity-100" : "opacity-0",
            imgClassName,
          )}
        />
      )}
    </div>
  );
}

export { Photo };
