import Link from "next/link";
import { notFound } from "next/navigation";
import { StudyEmpty, StudyHeading, StudyTitle } from "@/components/StudyBlocks";
import { getLanguage, languageCodes } from "@/content";
import { levelFromSlug, levels } from "@/content/levels";

export function generateStaticParams() {
  return languageCodes().flatMap((lang) => levels.map((l) => ({ lang, level: l.slug })));
}

export default async function VerbIndex({
  params,
}: PageProps<"/[lang]/[level]/werkwoorden">) {
  const { lang, level: slug } = await params;
  const language = getLanguage(lang);
  const level = levelFromSlug(slug);
  if (!language || !level) notFound();

  const verbs = language.verbs;

  return (
    <>
      <StudyTitle
        context={`${language.nameEn} · Conjugation`}
        title="Verbs"
        blurb="Tap a verb to see it in the present, past, perfect and future."
      />

      {verbs.length === 0 ? (
        <StudyEmpty
          title="Verbs are on the way"
          body={`We're still writing the ${language.nameEn} verb tables. The lessons and the sound lab are ready in the meantime.`}
          href={`/${language.code}`}
          cta="Back to home"
        />
      ) : (
        <section aria-labelledby="verbs-h" className="mt-12">
          <StudyHeading id="verbs-h" aside={`${verbs.length} verbs`}>
            All verbs
          </StudyHeading>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {verbs.map((verb, i) => (
              <li key={verb.id}>
                <Link
                  href={`/${language.code}/${slug}/werkwoorden/${verb.id}`}
                  className={`tile-${(i % 6) + 1} tile-bg press flex min-h-[104px] flex-col rounded-[20px] p-4`}
                >
                  <span
                    lang={language.locale}
                    className="tile-fg truncate font-display text-[22px] leading-tight font-extrabold tracking-[-0.03em]"
                  >
                    {verb.infinitive}
                  </span>
                  <span className="mt-auto truncate pt-3 text-[13px] text-muted">{verb.en}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
