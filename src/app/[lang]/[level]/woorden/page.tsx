import { notFound } from "next/navigation";
import TileCard from "@/components/TileCard";
import {
  LevelPills,
  StudyEmpty,
  StudyHeading,
  StudyTitle,
  fallbackLevel,
} from "@/components/StudyBlocks";
import { getLanguage, languageCodes } from "@/content";
import { vocabIcon } from "@/content/art";
import { contentForLevel, levelFromSlug, levels, type Level } from "@/content/levels";

export function generateStaticParams() {
  return languageCodes().flatMap((lang) => levels.map((l) => ({ lang, level: l.slug })));
}

export default async function VocabIndex({ params }: PageProps<"/[lang]/[level]/woorden">) {
  const { lang, level: slug } = await params;
  const language = getLanguage(lang);
  const level = levelFromSlug(slug);
  if (!language || !level) notFound();

  const { vocabSets } = contentForLevel(language, level);
  const has = (l: Level) => contentForLevel(language, l).vocabSets.length > 0;
  const other = fallbackLevel(level, has);
  const words = vocabSets.reduce((n, set) => n + set.items.length, 0);

  return (
    <>
      <StudyTitle
        context={`${language.nameEn} · ${level}`}
        title="Vocabulary"
        blurb="Essential words, organised by theme. Every noun carries its article."
      />
      <LevelPills lang={language.code} section="woorden" current={level} hasContent={has} />

      {vocabSets.length === 0 ? (
        <StudyEmpty
          title={`${level} vocabulary is on the way`}
          body={
            other
              ? `We're still writing these word sets. ${other.id} is ready in the meantime.`
              : `We're still writing the ${language.nameEn} word sets. The lessons and the sound lab are ready in the meantime.`
          }
          href={other ? `/${language.code}/${other.slug}/woorden` : `/${language.code}`}
          cta={other ? `Browse ${other.id}` : "Back to home"}
        />
      ) : (
        <section aria-labelledby="themes-h" className="mt-12">
          <StudyHeading
            id="themes-h"
            aside={`${vocabSets.length} ${vocabSets.length === 1 ? "theme" : "themes"} · ${words} words`}
          >
            Themes
          </StudyHeading>
          <ul className="space-y-2.5">
            {vocabSets.map((set, i) => (
              <li key={set.id}>
                <TileCard
                  href={`/${language.code}/${slug}/woorden/${set.id}`}
                  Icon={vocabIcon(language.code, set)}
                  title={set.title}
                  titleLang={language.locale}
                  subtitle={`${set.titleEn} · ${set.items.length} words`}
                  tint={i}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
