import { notFound } from "next/navigation";
import SoundLab from "@/components/SoundLab";
import { StudyTitle } from "@/components/StudyBlocks";
import { getLanguage, languageCodes } from "@/content";

export function generateStaticParams() {
  return languageCodes().map((lang) => ({ lang }));
}

export default async function SoundsPage({ params }: PageProps<"/[lang]/klanken">) {
  const { lang } = await params;
  const language = getLanguage(lang);
  if (!language) notFound();

  const count = language.soundDrills.length;

  return (
    <>
      <StudyTitle
        context={`${language.nameEn} · ${count} ${count === 1 ? "sound" : "sounds"}`}
        title="Pronunciation"
        blurb={`The handful of sounds that make an English speaker's ${language.nameEn} hard to follow. Read how each is made, listen, then say the words.`}
      />
      <SoundLab language={language} />
    </>
  );
}
