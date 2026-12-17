import { notFound } from "next/navigation";
import ReviewSession from "@/components/ReviewSession";
import { getLanguage, languageCodes } from "@/content";

export function generateStaticParams() {
  return languageCodes().map((lang) => ({ lang }));
}

export default async function ReviewPage({ params }: PageProps<"/[lang]/review">) {
  const { lang } = await params;
  const language = getLanguage(lang);
  if (!language) notFound();

  return <ReviewSession language={language} />;
}
