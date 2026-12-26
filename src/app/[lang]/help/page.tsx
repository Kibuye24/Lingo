import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { StudyHeading, StudyTitle } from "@/components/StudyBlocks";
import { getLanguage, languageCodes } from "@/content";

export const metadata = { title: "Help & support — Lingo" };

export function generateStaticParams() {
  return languageCodes().map((lang) => ({ lang }));
}

/** Answers to the questions that come up most, grouped the way Settings is. */
const TOPICS: { title: string; faqs: { q: string; a: string[] }[] }[] = [
  {
    title: "Speaking and listening",
    faqs: [
      {
        q: "The microphone isn’t working",
        a: [
          "Lingo needs your permission to listen. When your browser asks, choose Allow. If you said no earlier, open the site settings from the address bar (the lock or “aA” icon), set Microphone to Allow, then reload.",
          "Speech recognition comes from your browser. It works in Chrome, Edge and Safari; Firefox doesn’t offer it, so speaking exercises can’t score you there.",
          "If the microphone stays on without picking you up, tap it again to stop, check that no other app or tab is using it, and try once more somewhere quieter.",
        ],
      },
      {
        q: "A voice doesn’t play, or sounds robotic",
        a: [
          "Check that your device isn’t on silent and the volume is up — on iPhone the side switch also mutes the browser.",
          "Depending on how Lingo is set up, phrases are read either by natural voices from the internet or by the voices built into your device. Device voices vary: under Settings → Audio → Voice you can hear each one, and Lingo shows how to download a better one for the language you’re learning.",
          "Too fast? Change Audio speed in Settings to Slower.",
        ],
      },
    ],
  },
  {
    title: "The app",
    faqs: [
      {
        q: "How do I install Lingo on my phone?",
        a: [
          "iPhone and iPad: open Lingo in Safari, tap Share, then Add to Home Screen.",
          "Android: open Lingo in Chrome, open the ⋮ menu, then Install app (or Add to Home screen).",
          "Lingo then opens full screen from its own icon, like any other app.",
        ],
      },
      {
        q: "How do daily reminders work?",
        a: [
          "Turn on Daily reminder under Settings → Reminders and pick a time. You need to be signed in and to allow notifications. Reminders are set per device, and are only sent on days you haven’t practised yet.",
          "On iPhone and iPad, notifications only work once Lingo has been added to your Home Screen and opened from there.",
        ],
      },
      {
        q: "Where did my phrases to review go?",
        a: [
          "Phrases you’ve practised come back for review after a while. When some are due, a Review button appears on your Profile; a reminder notification takes you straight there too.",
        ],
      },
    ],
  },
  {
    title: "Your progress",
    faqs: [
      {
        q: "Is my progress saved?",
        a: [
          "Yes. Progress is saved on this device as you go. When you’re signed in it is also saved to your account, so it follows you to any device you sign in on.",
        ],
      },
      {
        q: "How do I start over?",
        a: [
          "When you use Lingo without an account, Settings → Account → Reset progress clears your lessons, streak and practised phrases on this device.",
          "Progress saved to an account can’t be reset from inside the app yet.",
        ],
      },
      {
        q: "How do I change language or level?",
        a: [
          "Open Settings → Learning language. You can add or remove languages there and say how much you already know of each.",
        ],
      },
    ],
  },
];

export default async function HelpPage({ params }: PageProps<"/[lang]/help">) {
  const { lang } = await params;
  const language = getLanguage(lang);
  if (!language) notFound();

  return (
    <div className="pb-6">
      <StudyTitle context="Lingo" title="Help & support" blurb="Answers to the questions that come up most." />

      {TOPICS.map((topic, i) => (
        <section key={topic.title} aria-labelledby={`help-${i}`} className="mt-12">
          <StudyHeading id={`help-${i}`}>{topic.title}</StudyHeading>
          <div className="divide-y divide-line overflow-hidden rounded-[22px] bg-cream">
            {topic.faqs.map((faq) => (
              <details key={faq.q} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 text-[16px] font-semibold transition-colors hover:bg-soft [&::-webkit-details-marker]:hidden">
                  <span className="flex-1">{faq.q}</span>
                  <ChevronDown className="size-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <div className="space-y-2.5 px-5 pb-5 text-[14px] leading-relaxed text-ink-soft">
                  {faq.a.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>
      ))}

      <Link
        href={`/${language.code}/settings`}
        className="press mt-12 flex items-center justify-between rounded-[20px] bg-soft px-5 py-4 text-[16px] font-semibold transition-colors hover:bg-soft-hover"
      >
        Open settings
      </Link>
    </div>
  );
}
