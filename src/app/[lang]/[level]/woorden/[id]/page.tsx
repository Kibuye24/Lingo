import { notFound } from "next/navigation";
import VocabSetView from "@/components/VocabSetView";
import { StudyTitle } from "@/components/StudyBlocks";
import { getLanguage, languages } from "@/content";
import { levelFromSlug, levels } from "@/content/levels";

export function generateStaticParams() {
  return languages.flatMap((language) =>
    levels.flatMap((level) =>
      language.vocabSets
        .filter((set) => set.level === level.id)
        .map((set) => ({ lang: language.code, level: level.slug, id: set.id }))
    )
  );
}

export default async function VocabSetPage({
  params,
}: PageProps<"/[lang]/[level]/woorden/[id]">) {
  const { lang, level: slug, id } = await params;
  const language = getLanguage(lang);
  const level = levelFromSlug(slug);
  const set = language?.vocabSets.find((s) => s.id === id);
  if (!language || !level || !set) notFound();

  return (
    <>
      <StudyTitle
        context={`${set.titleEn} · ${set.items.length} words`}
        title={set.title}
        titleLang={language.locale}
        blurb={set.blurb}
      />
      <VocabSetView language={language} set={set} />
    </>
  );
}
