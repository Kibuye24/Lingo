import { notFound } from "next/navigation";
import SentenceBuilder from "@/components/SentenceBuilder";
import {
  LevelPills,
  StudyEmpty,
  StudyHeading,
  StudyTitle,
  fallbackLevel,
} from "@/components/StudyBlocks";
import { getLanguage, languageCodes } from "@/content";
import { contentForLevel, levelFromSlug, levels, type Level } from "@/content/levels";

export function generateStaticParams() {
  return languageCodes().flatMap((lang) => levels.map((l) => ({ lang, level: l.slug })));
}

export default async function BuildPage({ params }: PageProps<"/[lang]/[level]/bouwen">) {
  const { lang, level: slug } = await params;
  const language = getLanguage(lang);
  const level = levelFromSlug(slug);
  if (!language || !level) notFound();

  const { sentenceDrills } = contentForLevel(language, level);
  const has = (l: Level) => contentForLevel(language, l).sentenceDrills.length > 0;
  const other = fallbackLevel(level, has);

  return (
    <>
      <StudyTitle
        context={`${language.nameEn} · ${level}`}
        title="Build sentences"
        blurb="Pick a subject, a verb and an object. See exactly which part changes, then say it out loud."
      />
      <LevelPills lang={language.code} section="bouwen" current={level} hasContent={has} />

      {sentenceDrills.length === 0 && (
        <StudyEmpty
          title={`${level} sentence drills are on the way`}
          body={
            other
              ? `We're still writing these drills. ${other.id} is ready in the meantime.`
              : `We're still writing the ${language.nameEn} sentence drills. The lessons and the sound lab are ready in the meantime.`
          }
          href={other ? `/${language.code}/${other.slug}/bouwen` : `/${language.code}`}
          cta={other ? `Browse ${other.id}` : "Back to home"}
        />
      )}

      {sentenceDrills.map((drill) => (
        <section key={drill.id} aria-labelledby={`drill-${drill.id}`} className="mt-12">
          <StudyHeading id={`drill-${drill.id}`} lang={language.locale}>
            {drill.title}
          </StudyHeading>
          <p className="-mt-2 mb-5 text-[15px] leading-relaxed text-muted">{drill.blurb}</p>
          <SentenceBuilder language={language} drill={drill} />
        </section>
      ))}
    </>
  );
}
