"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  Briefcase,
  Check,
  HeartHandshake,
  Plane,
  Sparkles,
  UtensilsCrossed,
  X,
  type LucideIcon,
} from "lucide-react";
import Flag from "./shell/Flag";
import { CIRCLE } from "./shell/TopBar";
import { languages } from "@/content";
import type { CefrLevel } from "@/content/levels";
import { useSession } from "@/lib/auth";
import { cn } from "@/lib/cn";
import { useHydrated, useSelectedLanguages } from "@/lib/hooks";
import { setSelectedLanguages } from "@/lib/languagePrefs";
import {
  getPlacement,
  loadOnboardingAnswers,
  saveOnboardingAnswers,
  setPlacement,
} from "@/lib/placement";

/**
 * Onboarding: a few quick questions, one per screen.
 *
 *  1. Which languages to speak (one or more).
 *  2. Why — first run only. Saved on the device; nothing reads it yet.
 *  3. How much of each chosen language they already know, which sets the
 *     level marked "your level" in the app (see `lib/placement`).
 *
 * A new visitor reaches it from the splash, before any account exists: the
 * answers are stored on the device and, when sign-in is configured, the flow
 * ends on account creation (AuthGate hands the languages to the new account).
 * A guest build goes straight into the app instead.
 *
 * It doubles as the "Change languages" screen reached from the menu — then
 * there is a close button back to where they were, the "why" step is left
 * out, and the level screens show the current choice ready to confirm.
 */

const REASONS: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "travel", label: "Travel", icon: Plane },
  { id: "people", label: "Family & friends", icon: HeartHandshake },
  { id: "culture", label: "Food & culture", icon: UtensilsCrossed },
  { id: "work", label: "Work or study", icon: Briefcase },
  { id: "fun", label: "Just for fun", icon: Sparkles },
];

/** "How much … do you know?" — each answer maps to a starting level. */
const STARTS: { id: string; label: string; hint: string; level: CefrLevel }[] = [
  { id: "new", label: "I’m brand new", hint: "Start from the very first words", level: "A1" },
  { id: "some", label: "I know a few words", hint: "Greetings, numbers, the odd phrase", level: "A1" },
  { id: "basic", label: "I can get by", hint: "Simple conversations, with some help", level: "A2" },
  { id: "intermediate", label: "I’m conversational", hint: "Everyday topics, a few gaps here and there", level: "B1" },
  { id: "advanced", label: "I’m advanced", hint: "Comfortable on most topics, polishing the details", level: "B2" },
  { id: "proficient", label: "I’m fluent or near-fluent", hint: "Keeping it sharp and sounding natural", level: "C1" },
];

type Step = { kind: "languages" } | { kind: "reasons" } | { kind: "level"; code: string };

export default function Onboarding() {
  const router = useRouter();
  const hydrated = useHydrated();
  const chosen = useSelectedLanguages();
  const { user, ready, configured } = useSession();

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [saved] = useState(loadOnboardingAnswers);
  const [reasons, setReasons] = useState<string[]>(saved.reasons ?? []);
  const [starts, setStarts] = useState<Record<string, string>>({});

  // Reflect existing choices once hydrated (also covers the "change" case),
  // without an effect: derive the shown state from the store until first tap.
  const [touched, setTouched] = useState(false);
  const selection = touched ? picked : hydrated ? chosen : [];

  const toggle = (code: string) => {
    const base = touched ? picked : chosen;
    setPicked(base.includes(code) ? base.filter((c) => c !== code) : [...base, code]);
    setTouched(true);
  };

  // Already set up (and, where there are accounts, signed in): this is a
  // visit from the menu, so offer a way out instead of the first-run framing.
  const changing = hydrated && chosen.length > 0 && (!configured || !ready || !!user);
  const close = () => (window.history.length > 1 ? router.back() : router.replace(`/${chosen[0]}`));

  const steps: Step[] = [
    { kind: "languages" },
    ...(changing ? [] : [{ kind: "reasons" } as const]),
    ...selection.map((code) => ({ kind: "level", code }) as const),
  ];
  const step = steps[Math.min(index, steps.length - 1)];
  const last = index >= steps.length - 1;

  /** The answer shown for a language: this visit's, else what was said before. */
  const startFor = (code: string): string | undefined => {
    if (starts[code]) return starts[code];
    const placed = getPlacement(code);
    if (!placed) return undefined;
    const before = STARTS.find((s) => s.id === saved.starts?.[code]);
    return before?.level === placed ? before.id : STARTS.find((s) => s.level === placed)?.id;
  };

  /** Saves what has been chosen so far and moves on — also used by Skip. */
  const finish = () => {
    const codes = selection.length ? selection : [languages[0].code];
    setSelectedLanguages(codes);
    for (const code of codes) {
      const answer = STARTS.find((s) => s.id === starts[code]);
      if (answer) setPlacement(code, answer.level);
    }
    saveOnboardingAnswers({ reasons, starts: { ...saved.starts, ...starts } });

    // No account yet: create one next. The choices above stay on the device
    // and follow the learner into the account once it exists.
    if (configured && !user) router.push("/login?mode=sign-up");
    else router.replace(`/${codes[0]}`);
  };

  const next = () => (last ? finish() : setIndex(index + 1));
  const back =
    index > 0
      ? () => setIndex(index - 1)
      : changing || user
        ? undefined // nowhere earlier to go: the splash is only for signed-out first visits
        : () => router.replace("/start");

  const canContinue =
    step.kind === "languages"
      ? selection.length > 0
      : step.kind === "reasons"
        ? reasons.length > 0
        : Boolean(startFor(step.code));

  const levelLanguage = step.kind === "level" ? languages.find((l) => l.code === step.code) : undefined;
  const only = selection.length === 1 ? languages.find((l) => l.code === selection[0]) : undefined;

  return (
    <FlowShell
      onBack={back}
      progress={[index + 1, steps.length]}
      aside={
        changing ? (
          <button type="button" onClick={close} aria-label="Close" className={CIRCLE}>
            <X className="size-5" />
          </button>
        ) : index > 0 ? (
          <button
            type="button"
            onClick={finish}
            className="h-11 shrink-0 px-1 text-[14px] font-semibold text-muted transition-colors hover:text-ink"
          >
            Skip
          </button>
        ) : undefined
      }
      footer={
        <button
          type="button"
          onClick={next}
          disabled={!canContinue}
          className="press h-14 w-full rounded-full bg-ink text-[16px] font-bold text-white transition-[opacity,background-color] hover:bg-ink-soft disabled:opacity-25"
        >
          {step.kind === "languages" && selection.length > 1
            ? `Continue with ${selection.length} languages`
            : "Continue"}
        </button>
      }
    >
      <div key={index} className="animate-rise">
        {step.kind === "languages" && (
          <>
            <FlowTitle
              title="Which language do you want to speak?"
              hint="Pick one or more. You can change this anytime."
            />
            <div role="group" aria-label="Languages" className="mt-8 space-y-2.5">
              {languages.map((language) => (
                <Choice
                  key={language.code}
                  multi
                  selected={selection.includes(language.code)}
                  onClick={() => toggle(language.code)}
                  lead={<Flag code={language.code} className="size-9" />}
                  title={language.nameEn}
                  hint={<span lang={language.locale}>{language.name}</span>}
                />
              ))}
            </div>
          </>
        )}

        {step.kind === "reasons" && (
          <>
            <FlowTitle
              title={only ? `Why ${only.nameEn}?` : "Why are you learning?"}
              hint="Pick as many as you like."
            />
            <div role="group" aria-label="Reasons" className="mt-8 space-y-2.5">
              {REASONS.map(({ id, label, icon: Icon }) => (
                <Choice
                  key={id}
                  multi
                  selected={reasons.includes(id)}
                  onClick={() =>
                    setReasons((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]))
                  }
                  lead={
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink-soft">
                      <Icon className="size-[18px]" strokeWidth={1.8} />
                    </span>
                  }
                  title={label}
                />
              ))}
            </div>
          </>
        )}

        {step.kind === "level" && levelLanguage && (
          <>
            <FlowTitle
              title={`How much ${levelLanguage.nameEn} do you know?`}
              hint="No pressure — you can browse any level anytime."
            />
            <div role="radiogroup" aria-label="Starting point" className="mt-8 space-y-2.5">
              {STARTS.map((s) => (
                <Choice
                  key={s.id}
                  selected={startFor(levelLanguage.code) === s.id}
                  onClick={() => setStarts((all) => ({ ...all, [levelLanguage.code]: s.id }))}
                  title={s.label}
                  hint={s.hint}
                  tag={s.level}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </FlowShell>
  );
}

/**
 * The full-screen frame shared by onboarding and sign-in: back button,
 * optional segmented progress, content, and a footer pinned to the bottom.
 */
export function FlowShell({
  onBack,
  progress,
  aside,
  children,
  footer,
}: {
  /** Omit to hide the back button (its space is kept so the bar doesn't jump). */
  onBack?: () => void;
  /** [current step (1-based), total]. */
  progress?: [number, number];
  /** Right side of the header, e.g. Skip. */
  aside?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-[calc(100dvh-24px)] max-w-[480px] flex-col">
      <header className="flex min-h-11 items-center gap-4 pt-[max(env(safe-area-inset-top),20px)]">
        {onBack ? (
          <button type="button" onClick={onBack} aria-label="Back" className={CIRCLE}>
            <ArrowLeft className="size-5" />
          </button>
        ) : (
          progress && <span className="size-11 shrink-0" aria-hidden />
        )}
        {progress && (
          <div
            className="flex flex-1 gap-1.5"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={progress[1]}
            aria-valuenow={progress[0]}
            aria-label="Setup progress"
          >
            {Array.from({ length: progress[1] }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors duration-500",
                  i < progress[0] ? "bg-brand-400" : "bg-track"
                )}
              />
            ))}
          </div>
        )}
        {aside ?? (progress && <span className="size-11 shrink-0" aria-hidden />)}
      </header>

      <div className="flex-1 pt-8 pb-6">{children}</div>

      {/* Full-bleed so the pinned layer has no edges beside the button */}
      {footer && (
        <div className="sticky bottom-0 -mx-6 bg-gradient-to-t from-white from-75% to-white/0 px-6 pt-5 pb-[max(env(safe-area-inset-bottom),8px)] sm:-mx-8 sm:px-8">
          {footer}
        </div>
      )}
    </div>
  );
}

/** Big step title with an optional one-line hint. */
export function FlowTitle({ title, hint }: { title: ReactNode; hint?: ReactNode }) {
  return (
    <div>
      <h1 className="text-[28px] leading-[1.15] font-bold tracking-[-0.03em]">{title}</h1>
      {hint && <p className="mt-2 text-[15px] leading-relaxed text-muted">{hint}</p>}
    </div>
  );
}

/** Selectable row: soft grey, lilac ring when chosen (matches lesson answers). */
function Choice({
  selected,
  onClick,
  lead,
  title,
  hint,
  tag,
  multi,
}: {
  selected: boolean;
  onClick: () => void;
  lead?: ReactNode;
  title: ReactNode;
  hint?: ReactNode;
  /** A quiet label before the mark, e.g. the level an answer leads to. */
  tag?: string;
  /** Part of a pick-several group (checkbox semantics). */
  multi?: boolean;
}) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        "press flex min-h-[64px] w-full items-center gap-4 rounded-[20px] px-4 py-3.5 text-left transition-all",
        selected ? "bg-brand-50 ring-2 ring-brand-400" : "bg-soft hover:bg-soft-hover"
      )}
    >
      {lead}
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] font-semibold">{title}</span>
        {hint && <span className="mt-0.5 block text-[13px] text-muted">{hint}</span>}
      </span>
      {tag && (
        <span className={cn("shrink-0 text-[13px] font-semibold", selected ? "text-brand-500" : "text-muted")}>
          {tag}
        </span>
      )}
      <span
        aria-hidden
        className={cn(
          "grid size-6 shrink-0 place-items-center transition-colors",
          multi ? "rounded-[8px]" : "rounded-full",
          selected ? "bg-brand-500 text-white" : "bg-white ring-1 ring-locked"
        )}
      >
        {selected && <Check className="size-3.5" strokeWidth={3} />}
      </span>
    </button>
  );
}
