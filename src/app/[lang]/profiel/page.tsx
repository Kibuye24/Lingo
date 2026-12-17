import { notFound } from "next/navigation";
import ProfileView from "@/components/ProfileView";
import { getLanguage, languageCodes } from "@/content";

export const metadata = { title: "Profile — Lingo" };

export function generateStaticParams() {
  return languageCodes().map((lang) => ({ lang }));
}

export default async function ProfilePage({ params }: PageProps<"/[lang]/profiel">) {
  const { lang } = await params;
  const language = getLanguage(lang);
  if (!language) notFound();

  return <ProfileView language={language} />;
}
