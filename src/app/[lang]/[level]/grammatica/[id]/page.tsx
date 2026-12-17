import { notFound } from "next/navigation";
import GrammarView from "@/components/GrammarView";
import { StudyTitle } from "@/components/StudyBlocks";
import { getLanguage, languages } from "@/content";
import { levelFromSlug, levels } from "@/content/levels";

export function generateStaticParams() {
  return languages.flatMap((language) =>
    levels.flatMap((level) =>
      language.grammar
        .filter((point) => point.level === level.id)
        .map((point) => ({ lang: language.code, level: level.slug, id: point.id }))
    )
  );
}

export default async function GrammarPage({
  params,
}: PageProps<"/[lang]/[level]/grammatica/[id]">) {
  const { lang, level: slug, id } = await params;
  const language = getLanguage(lang);
  const level = levelFromSlug(slug);
  const point = language?.grammar.find((g) => g.id === id);
  if (!language || !level || !point) notFound();

  return (
    <>
      <StudyTitle
        context={`${point.titleEn} · ${point.level}`}
        title={point.title}
        titleLang={language.locale}
        blurb={point.canDo}
      />
      <GrammarView language={language} point={point} />
    </>
  );
}
