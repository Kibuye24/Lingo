import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * A list row for the study indexes: a tinted square carrying a glyph, a title
 * in the display face, a muted sub-line, and a small arrow.
 *
 * The tinted square is the point — it turns a list of near-identical rows into
 * something scannable. Callers pass a tile index; the tile classes
 * (globals.css) supply six quiet background/foreground pairs it cycles through.
 */
export default function TileCard({
  href,
  emoji,
  Icon,
  title,
  subtitle,
  meta,
  tint,
  titleLang,
}: {
  href: string;
  emoji?: string;
  Icon?: (props: { className?: string }) => React.ReactElement;
  title: string;
  subtitle?: string;
  meta?: string;
  /** 0-based; wraps around the six tints. */
  tint: number;
  /** BCP-47 tag when the title is in the language being learned. */
  titleLang?: string;
}) {
  const tile = `tile-${(tint % 6) + 1}`;

  return (
    <Link
      href={href}
      className="press group flex items-center gap-4 rounded-[20px] bg-cream px-4 py-3.5 transition-colors hover:bg-soft"
    >
      <span
        aria-hidden
        className={`${tile} tile-bg tile-fg grid size-12 shrink-0 place-items-center rounded-[14px] font-display text-[20px] leading-none font-extrabold`}
      >
        {Icon ? <Icon className="size-[22px]" /> : emoji}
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
