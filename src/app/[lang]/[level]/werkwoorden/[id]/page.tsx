import { notFound } from "next/navigation";
import VerbConjugationView from "@/components/VerbConjugationView";
import { StudyTitle } from "@/components/StudyBlocks";
import { getLanguage, languages } from "@/content";
import { levelFromSlug, levels } from "@/content/levels";

export function generateStaticParams() {
  return languages.flatMap((language) =>
    levels.flatMap((level) =>
      language.verbs.map((verb) => ({ lang: language.code, level: level.slug, id: verb.id }))
    )
  );
}

export default async function VerbPage({
  params,
}: PageProps<"/[lang]/[level]/werkwoorden/[id]">) {
  const { lang, level: slug, id } = await params;
  const language = getLanguage(lang);
  const level = levelFromSlug(slug);
  const verb = language?.verbs.find((v) => v.id === id);
  if (!language || !level || !verb) notFound();

  return (
    <>
      <StudyTitle
        context={`${language.nameEn} · Verb`}
        title={verb.infinitive}
        titleLang={language.locale}
        blurb={verb.en}
      />
      <VerbConjugationView language={language} verb={verb} />
    </>
  );
}
