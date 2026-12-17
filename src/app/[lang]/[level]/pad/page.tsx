import Link from "next/link";
import { notFound } from "next/navigation";
import LessonTrail from "@/components/LessonTrail";
import Flag from "@/components/shell/Flag";
import { cn } from "@/lib/cn";
import { getLanguage, languageCodes } from "@/content";
import { contentForLevel, levelFromSlug, levels } from "@/content/levels";

export function generateStaticParams() {
  return languageCodes().flatMap((lang) => levels.map((l) => ({ lang, level: l.slug })));
}

/**
 * Learn — the whole course at a glance: which language and level, where you
 * are in it, and every module with its lessons and test.
 */
export default async function TrailPage({ params }: PageProps<"/[lang]/[level]/pad">) {
  const { lang, level: slug } = await params;
  const language = getLanguage(lang);
  const level = levelFromSlug(slug);
  if (!language || !level) notFound();

  const { units, lessons } = contentForLevel(language, level);
  const fallback = levels.find((l) => contentForLevel(language, l.id).lessons.length > 0);

  return (
    <div>
      {/* Language + level */}
      <div className="mt-10 flex flex-wrap items-center gap-2">
        <span className="inline-flex h-11 items-center gap-2.5 rounded-full bg-soft pr-4 pl-1.5 text-[15px] font-semibold">
          <Flag code={language.code} className="size-8" />
          {language.nameEn} <span className="font-normal text-muted">· {level}</span>
        </span>
        <nav aria-label="Level" className="ml-auto flex gap-2">
          {levels.map((l) => {
            const on = l.id === level;
            const ready = contentForLevel(language, l.id).lessons.length > 0;
            return (
              <Link
                key={l.id}
                href={`/${language.code}/${l.slug}/pad`}
                aria-current={on ? "page" : undefined}
                aria-label={`${l.title}${ready ? "" : ", coming soon"}`}
                className={cn(
                  "press grid h-11 min-w-11 place-items-center rounded-full px-4 text-[14px] font-semibold transition-colors",
                  on
                    ? "bg-ink text-white"
                    : ready
                      ? "bg-soft text-ink hover:bg-soft-hover"
                      : "bg-soft/60 text-muted hover:text-ink"
                )}
              >
                {l.id}
              </Link>
            );
          })}
        </nav>
      </div>

      {lessons.length ? (
        <LessonTrail language={language} level={slug} units={units} lessons={lessons} />
      ) : (
        <section className="mt-6 rounded-[28px] bg-cream p-6 sm:p-7">
          <h1 className="text-[26px] leading-tight font-extrabold tracking-[-0.03em]">
            {language.nameEn} {level} is on the way
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
            We’re writing these lessons now.
            {fallback ? ` ${fallback.id} is ready in the meantime.` : ""}
          </p>
          {fallback && (
            <Link
              href={`/${language.code}/${fallback.slug}/pad`}
              className="press mt-6 flex h-14 items-center justify-center rounded-full bg-ink text-[16px] font-bold text-white hover:bg-ink-soft"
            >
              Browse {fallback.id}
            </Link>
          )}
        </section>
      )}
    </div>
  );
}
