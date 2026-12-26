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
import { grammarIcon } from "@/content/art";
import { contentForLevel, levelFromSlug, levels, type Level } from "@/content/levels";

export function generateStaticParams() {
  return languageCodes().flatMap((lang) => levels.map((l) => ({ lang, level: l.slug })));
}

export default async function GrammarIndex({
  params,
}: PageProps<"/[lang]/[level]/grammatica">) {
  const { lang, level: slug } = await params;
  const language = getLanguage(lang);
  const level = levelFromSlug(slug);
  if (!language || !level) notFound();

  const { grammar } = contentForLevel(language, level);
  const has = (l: Level) => contentForLevel(language, l).grammar.length > 0;
  const other = fallbackLevel(level, has);

  return (
    <>
      <StudyTitle
        context={`${language.nameEn} · ${level}`}
        title="Grammar"
        blurb="The rules you have to be told — pronouns, verb endings, articles, word order."
      />
      <LevelPills lang={language.code} section="grammatica" current={level} hasContent={has} />

      {grammar.length === 0 ? (
        <StudyEmpty
          title={`${level} grammar is on the way`}
          body={
            other
              ? `We're still writing these guides. ${other.id} is ready in the meantime.`
              : `We're still writing the ${language.nameEn} grammar guides. The lessons and the sound lab are ready in the meantime.`
          }
          href={other ? `/${language.code}/${other.slug}/grammatica` : `/${language.code}`}
          cta={other ? `Browse ${other.id}` : "Back to home"}
        />
      ) : (
        <section aria-labelledby="guides-h" className="mt-12">
          <StudyHeading
            id="guides-h"
            aside={`${grammar.length} ${grammar.length === 1 ? "guide" : "guides"}`}
          >
            Guides
          </StudyHeading>
          <ul className="space-y-2.5">
            {grammar.map((point, i) => (
              <li key={point.id}>
                <TileCard
                  href={`/${language.code}/${slug}/grammatica/${point.id}`}
                  Icon={grammarIcon(language.code, point)}
                  title={point.title}
                  titleLang={language.locale}
                  subtitle={point.titleEn}
                  meta={point.canDo}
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
