"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { isImmersive } from "./routes";

/**
 * The single centred column every page sits in. Re-keyed by path so each
 * navigation gets the soft rise-in; tab pages leave room for the floating nav.
 */
export default function PageMain({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const immersive = isImmersive(pathname);
  return (
    <main
      key={pathname}
      className={cn(
        "mx-auto w-full max-w-[720px] flex-1 animate-rise px-6 sm:px-8",
        immersive ? "pb-[max(env(safe-area-inset-bottom),24px)]" : "pb-safe-nav lg:pb-16"
      )}
    >
      {children}
    </main>
  );
}
