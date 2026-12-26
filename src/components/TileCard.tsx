import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { iconTint } from "@/content/art";

/**
 * A list row for the study indexes: a tinted disc carrying a line icon, a
 * title in the display face, a muted sub-line, and a small arrow.
 *
 * The disc is the point — it turns a list of near-identical rows into
 * something scannable. Callers pass the row index and the disc alternates the
 * three quiet tints; without an icon it shows the row's number instead.
 */
export default function TileCard({
  href,
  Icon,
  title,
  subtitle,
  meta,
  tint,
  titleLang,
}: {
  href: string;
  Icon?: LucideIcon;
  title: string;
  subtitle?: string;
  meta?: string;
  /** 0-based row index; wraps around the tints. */
  tint: number;
  /** BCP-47 tag when the title is in the language being learned. */
  titleLang?: string;
}) {
  return (
    <Link
      href={href}
      className="press group flex items-center gap-4 rounded-[20px] bg-cream px-4 py-3.5 transition-colors hover:bg-soft"
    >
      <span
        aria-hidden
        className={`${iconTint(tint)} grid size-11 shrink-0 place-items-center rounded-full font-display text-[15px] leading-none font-bold tabular-nums`}
      >
        {Icon ? <Icon className="size-5" strokeWidth={1.8} /> : tint + 1}
      </span>
      <span className="min-w-0 flex-1">
        <span
          lang={titleLang}
          className="block truncate font-display text-[17px] font-bold tracking-[-0.02em]"
        >
          {title}
        </span>
        {subtitle && <span className="block truncate text-[13px] text-muted">{subtitle}</span>}
        {meta && (
          <span className="mt-1 line-clamp-2 block text-[13px] leading-snug text-ink-soft">
            {meta}
          </span>
        )}
      </span>
      <ArrowRight
        aria-hidden
        className="size-4 shrink-0 text-muted/70 transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}
