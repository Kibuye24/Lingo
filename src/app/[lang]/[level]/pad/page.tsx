import Link from "next/link";
import { notFound } from "next/navigation";
import LessonTrail from "@/components/LessonTrail";
import LevelSwitcher from "@/components/LevelSwitcher";
import Flag from "@/components/shell/Flag";
import { getLanguage, languageCodes } from "@/content";
import { contentForLevel, levelFromSlug, levels } from "@/content/levels";

export function generateStaticParams() {
  return languageCodes().flatMap((lang) => levels.map((l) => ({ lang, level: l.slug })));
}

/**
 * Learn — the whole course at a glance: which language and level (with the
 * A1–C2 switcher), where you are in it, and every module with its lessons and
 * test. Any level can be browsed; the page never redirects on its own.
 */
export default async function TrailPage({ params }: PageProps<"/[lang]/[level]/pad">) {
  const { lang, level: slug } = await params;
  const language = getLanguage(lang);
  const level = levelFromSlug(slug);
  if (!language || !level) notFound();

  const { units, lessons } = contentForLevel(language, level);
  const ready = levels.map((l) => l.id).filter((id) => contentForLevel(language, id).lessons.length > 0);
  const fallback = levels.find((l) => ready.includes(l.id));

  return (
    <div>
      {/* Language + level */}
      <div className="mt-10 flex">
        <span className="inline-flex h-11 items-center gap-2.5 rounded-full bg-soft pr-4 pl-1.5 text-[15px] font-semibold">
          <Flag code={language.code} className="size-8" />
          {language.nameEn} <span className="font-normal text-muted">· {level}</span>
        </span>
      </div>
      <LevelSwitcher lang={language.code} section="pad" current={level} ready={ready} className="mt-4" />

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
