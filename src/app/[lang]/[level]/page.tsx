import { notFound } from "next/navigation";
import { LevelRedirect } from "@/components/LevelSwitcher";
import { getLanguage, languageCodes } from "@/content";
import { contentForLevel, levels } from "@/content/levels";

export function generateStaticParams() {
  return languageCodes().flatMap((lang) => levels.map((l) => ({ lang, level: l.slug })));
}

/**
 * A course address without a section. There is no menu here any more, so it
 * forwards to Learn — at the learner's own level, which only the browser
 * knows (it is stored on the device), hence the client-side redirect.
 */
export default async function LevelIndex({ params }: PageProps<"/[lang]/[level]">) {
  const { lang } = await params;
  const language = getLanguage(lang);
  if (!language) notFound();

  const ready = levels.map((l) => l.id).filter((id) => contentForLevel(language, id).lessons.length > 0);
  return <LevelRedirect lang={language.code} ready={ready} />;
}
