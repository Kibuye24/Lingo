import { notFound } from "next/navigation";
import UnitTest from "@/components/UnitTest";
import { getLanguage, languages } from "@/content";
import { contentForLevel, levelFromSlug, levels } from "@/content/levels";

export function generateStaticParams() {
  return languages.flatMap((language) =>
    levels.flatMap((level) => {
      const { units } = contentForLevel(language, level.id);
      return units.map((unit) => ({ lang: language.code, level: level.slug, unitId: unit.id }));
    })
  );
}

/** A module's test. Full-screen: the test draws its own close button and progress. */
export default async function TestPage({ params }: PageProps<"/[lang]/[level]/toets/[unitId]">) {
  const { lang, level: slug, unitId } = await params;
  const language = getLanguage(lang);
  const level = levelFromSlug(slug);
  if (!language || !level) notFound();

  const { units, lessons } = contentForLevel(language, level);
  const unit = units.find((u) => u.id === unitId);
  if (!unit) notFound();

  return <UnitTest language={language} level={slug} unitId={unitId} units={units} lessons={lessons} />;
}
