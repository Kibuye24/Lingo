import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { levels, type Level } from "@/content/levels";

/**
 * The pieces every study page is assembled from, so vocabulary, grammar,
 * verbs, sentence building and the sound lab read as one family. The header
 * (back, label, menu) belongs to the app shell; pages start at the title.
 */

/** Title block: quiet context line, big title, one-line description. */
export function StudyTitle({
  context,
  title,
  blurb,
  titleLang,
}: {
  context: string;
  title: string;
  blurb?: string;
  /** Set when the title itself is in the language being learned. */
  titleLang?: string;
}) {
  return (
    <div className="mt-10">
      <p className="text-[14px] text-muted">{context}</p>
      <h1
        lang={titleLang}
        className="mt-1.5 text-[38px] leading-[1.05] font-extrabold tracking-[-0.04em] break-words sm:text-[46px]"
      >
        {title}
      </h1>
      {blurb && <p className="mt-3 text-[16px] leading-relaxed text-muted">{blurb}</p>}
    </div>
  );
}

/** Calm section heading with an optional quiet note on the right. */
export function StudyHeading({
  id,
  children,
  aside,
  lang,
}: {
  id?: string;
  children: ReactNode;
  aside?: ReactNode;
  lang?: string;
}) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-3">
      <h2 id={id} lang={lang} className="text-[20px] font-bold tracking-[-0.02em]">
        {children}
      </h2>
      {aside && <span className="shrink-0 text-[13px] text-muted">{aside}</span>}
    </div>
  );
}

/** Small muted label above a group of controls or a card's content. */
export function StudyLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-[13px] font-semibold text-muted", className)}>{children}</p>;
}

/** What a section shows when there is nothing to list yet. */
export function StudyEmpty({
  title,
  body,
  href,
  cta,
}: {
  title: string;
  body: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="mt-10 rounded-[24px] bg-cream p-6">
      <p className="font-display text-[20px] font-bold tracking-[-0.02em]">{title}</p>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
      {href && cta && (
        <Link
          href={href}
          className="press mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-white transition-colors hover:bg-ink-soft"
        >
          {cta} <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  );
}

/**
 * A1 / A2 switcher for the sections that are split by level. It only appears
 * once more than one level has material — a lone pill is not a choice.
 */
export function LevelPills({
  lang,
  section,
  current,
  hasContent,
}: {
  lang: string;
  /** Route segment after the level, e.g. "woorden". */
  section: string;
  current: Level;
  hasContent: (level: Level) => boolean;
}) {
  const ready = levels.filter((level) => hasContent(level.id));
  if (ready.length < 2) return null;

  return (
    <nav aria-label="Level" className="mt-8 flex gap-2">
      {levels.map((level) => {
        const on = level.id === current;
        return (
          <Link
            key={level.id}
            href={`/${lang}/${level.slug}/${section}`}
            aria-current={on ? "page" : undefined}
            className={cn(
              "press grid h-10 place-items-center rounded-full px-4 text-[14px] font-semibold transition-colors",
              on
                ? "bg-ink text-white"
                : hasContent(level.id)
                  ? "bg-soft text-ink hover:bg-soft-hover"
                  : "bg-soft/60 text-muted hover:text-ink"
            )}
          >
            {level.id}
          </Link>
        );
      })}
    </nav>
  );
}

/** The other level's slug, when it has material and this one does not. */
export function fallbackLevel(current: Level, hasContent: (level: Level) => boolean) {
  return levels.find((level) => level.id !== current && hasContent(level.id));
}
