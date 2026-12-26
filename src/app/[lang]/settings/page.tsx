import { notFound } from "next/navigation";
import SettingsView from "@/components/SettingsView";
import { getLanguage, languageCodes } from "@/content";

export const metadata = { title: "Settings — Lingo" };

export function generateStaticParams() {
  return languageCodes().map((lang) => ({ lang }));
}

export default async function SettingsPage({ params }: PageProps<"/[lang]/settings">) {
  const { lang } = await params;
  const language = getLanguage(lang);
  if (!language) notFound();

  return <SettingsView language={language} />;
}
