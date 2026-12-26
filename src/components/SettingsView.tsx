"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Check, ChevronDown, ChevronRight, Lightbulb, Play, Sparkles } from "lucide-react";
import BottomSheet from "./BottomSheet";
import ReminderSettings, { ReminderNote } from "./ReminderSettings";
import { StudyHeading, StudyTitle } from "./StudyBlocks";
import Flag from "./shell/Flag";
import { APP_VERSION, useDisplayName, useStudyLevel } from "./shell/MenuDrawer";
import { languages } from "@/content";
import { signOut, useSession } from "@/lib/auth";
import { cn } from "@/lib/cn";
import { feedbackCorrect } from "@/lib/feedback";
import { useHydrated, useSelectedLanguages } from "@/lib/hooks";
import { resetProgress } from "@/lib/progress";
import { updateSettings, useSettings, type Settings, type VoiceId } from "@/lib/settings";
import { deviceVoiceFor, loadVoices, neuralVoicesAvailable, speak, stopSpeaking, voicesFor } from "@/lib/speech";
import type { LanguageConfig } from "@/lib/types";
import { VOICES, type VoiceCharacter } from "@/lib/voices";

/** Each character introduces themselves in the language being learnt. */
const INTRO: Record<string, (name: string) => string> = {
  nl: (n) => `Hallo! Ik heet ${n}.`,
  fr: (n) => `Bonjour ! Je m’appelle ${n}.`,
  es: (n) => `¡Hola! Me llamo ${n}.`,
  de: (n) => `Hallo! Ich heiße ${n}.`,
  it: (n) => `Ciao! Mi chiamo ${n}.`,
  sw: (n) => `Jambo! Jina langu ni ${n}.`,
};

const GOALS: { value: Settings["dailyGoal"]; label: string }[] = ([5, 10, 15, 20] as const).map((value) => ({
  value,
  label: `${value} min`,
}));

const SPEEDS: { value: Settings["audioSpeed"]; label: string }[] = [
  { value: "slower", label: "Slower" },
  { value: "normal", label: "Normal" },
  { value: "faster", label: "Faster" },
];

/** Row that leads somewhere: the whole row is the target, with a chevron. */
const ROW_LINK = "flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-soft";

/**
 * Settings — how Lingo fits the learner on this device: the daily goal and
 * language, who reads phrases aloud and how (with the sounds and vibration
 * that answer a tap), the daily reminder, the account, and help. Preferences
 * are stored per device, apart from learning progress; the reminder is a real
 * push subscription for the signed-in account.
 */
export default function SettingsView({ language }: { language: LanguageConfig }) {
  const settings = useSettings();
  const hydrated = useHydrated();
  const router = useRouter();
  const { user, configured, ready } = useSession();
  const selected = useSelectedLanguages();
  const name = useDisplayName();
  const level = useStudyLevel(language);
  const [sheet, setSheet] = useState<"language" | "name" | "reset" | null>(null);
  const [draftName, setDraftName] = useState("");
  /** null until the server has said whether neural voices are switched on. */
  const [neural, setNeural] = useState<boolean | null>(null);
  /** Device voices load asynchronously; false until they have. */
  const [voicesLoaded, setVoicesLoaded] = useState(false);

  const mine = hydrated ? languages.filter((l) => selected.includes(l.code)) : [];
  const close = () => setSheet(null);
  const saveName = () => {
    updateSettings({ name: draftName.trim() || undefined });
    close();
  };

  useEffect(() => {
    let alive = true;
    void neuralVoicesAvailable().then((available) => alive && setNeural(available));
    void loadVoices().then(() => alive && setVoicesLoaded(true));
    return () => {
      alive = false;
      stopSpeaking();
    };
  }, []);

  const deviceReady = voicesLoaded && voicesFor(language.locale).length > 0;
  const canPreview = neural === true || deviceReady;

  return (
    <div className="pb-6">
      <StudyTitle context="Lingo" title="Settings" blurb="Make Lingo fit the way you learn." />

      <Group id="settings-learning" title="Learning">
        <Row title="Daily goal" hint="How long you’d like to practise each day." stacked>
          <Segmented
            label="Daily goal"
            value={settings.dailyGoal}
            options={GOALS}
            onChange={(dailyGoal) => updateSettings({ dailyGoal })}
          />
        </Row>
        {mine.length > 1 ? (
          <button type="button" onClick={() => setSheet("language")} className={ROW_LINK}>
            <LanguageRow language={language} level={level} />
          </button>
        ) : (
          <Link href="/welcome" className={ROW_LINK}>
            <LanguageRow language={language} level={level} />
          </Link>
        )}
      </Group>

      <Group id="settings-audio" title="Audio">
        <Row
          title="Voice"
          hint={canPreview ? "Who reads phrases out loud. Tap one to hear them." : "Who reads phrases out loud."}
          stacked
        >
          <VoicePicker
            value={settings.voice}
            onChange={(voice) => updateSettings({ voice })}
            language={language}
            canPreview={canPreview}
            neural={neural === true}
            deviceReady={deviceReady}
          />
          {neural === true ? (
            <p className="flex items-start gap-2 text-[13px] leading-snug text-ink-soft">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-brand-500" />
              Natural voices are on. Each phrase is saved on this device after its first play, so it
              replays instantly — even offline.
            </p>
          ) : (
            neural === false &&
            voicesLoaded && <DeviceVoiceTip language={language} available={deviceReady} />
          )}
        </Row>
        <Row title="Auto-play pronunciation" hint="Hear each new phrase as soon as it appears in a lesson.">
          <Toggle
            label="Auto-play pronunciation"
            checked={settings.autoplay}
            onChange={(autoplay) => updateSettings({ autoplay })}
          />
        </Row>
        <Row
          title="Audio speed"
          hint="Slower helps you catch new sounds; faster gets you ready for real conversation."
          stacked
        >
          <Segmented
            label="Audio speed"
            value={settings.audioSpeed}
            options={SPEEDS}
            onChange={(audioSpeed) => updateSettings({ audioSpeed })}
          />
        </Row>
        <Row title="Sound effects" hint="A chime for a right answer, a buzz for a wrong one.">
          <Toggle
            label="Sound effects"
            checked={settings.soundEffects}
            onChange={(soundEffects) => {
              updateSettings({ soundEffects });
              if (soundEffects) feedbackCorrect();
            }}
          />
        </Row>
        <Row
          title="Haptics"
          hint="A short vibration with each answer. iPhone browsers don’t support vibration, so there you’ll only hear the sounds."
        >
          <Toggle
            label="Haptics"
            checked={settings.haptics}
            onChange={(haptics) => {
              updateSettings({ haptics });
              if (haptics) feedbackCorrect();
            }}
          />
        </Row>
      </Group>

      {/* A real push subscription: it needs an account and this device's permission */}
      <Group id="settings-reminders" title="Reminders">
        {user ? (
          <ReminderSettings userId={user.id} rows />
        ) : !ready ? (
          <ReminderNote>Checking this device…</ReminderNote>
        ) : configured ? (
          <Link href="/login" className={ROW_LINK}>
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] font-semibold">Daily reminder</span>
              <span className="mt-0.5 block text-[13px] leading-snug text-muted">
                Sign in to get a gentle nudge on days you haven’t practised.
              </span>
            </span>
            <ChevronRight className="size-4 shrink-0 text-muted" />
          </Link>
        ) : (
          <ReminderNote>Reminders need an account, and this version of Lingo runs without sign-in.</ReminderNote>
        )}
      </Group>

      <Group id="settings-account" title="Account">
        <button
          type="button"
          onClick={() => {
            setDraftName(name);
            setSheet("name");
          }}
          className={ROW_LINK}
        >
          <span className="flex-1 text-[16px] font-semibold">Name</span>
          <span className="max-w-[50%] truncate text-[14px] text-muted">{(hydrated && name) || "Not set"}</span>
          <ChevronRight className="size-4 shrink-0 text-muted" />
        </button>
        {/* Only without an account: signed-in progress also lives in the cloud, where a local wipe would be undone */}
        {ready && !user && (
          <button type="button" onClick={() => setSheet("reset")} className={ROW_LINK}>
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] font-semibold">Reset progress</span>
              <span className="mt-0.5 block text-[13px] text-muted">Start over on this device.</span>
            </span>
            <ChevronRight className="size-4 shrink-0 text-muted" />
          </button>
        )}
        {user ? (
          <div className="px-5 py-4">
            {user.email && <p className="mb-2 truncate text-[13px] text-muted">Signed in as {user.email}</p>}
            <button
              type="button"
              onClick={async () => {
                await signOut();
                router.replace("/login");
              }}
              className="text-[16px] font-semibold text-bad"
            >
              Sign out
            </button>
          </div>
        ) : (
          configured &&
          ready && (
            <Link href="/login" className={ROW_LINK}>
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] font-semibold">Sign in</span>
                <span className="mt-0.5 block text-[13px] text-muted">Keep your progress on every device.</span>
              </span>
              <ChevronRight className="size-4 shrink-0 text-muted" />
            </Link>
          )
        )}
      </Group>

      <Group id="settings-about" title="About">
        <Link href={`/${language.code}/help`} className={ROW_LINK}>
          <span className="flex-1 text-[16px] font-semibold">Help &amp; support</span>
          <ChevronRight className="size-4 shrink-0 text-muted" />
        </Link>
        <div className="flex items-center justify-between px-5 py-4">
          <span className="text-[16px] font-semibold">Version</span>
          <span className="text-[14px] text-muted">{APP_VERSION}</span>
        </div>
      </Group>

      <BottomSheet
        open={sheet === "language"}
        onClose={close}
        title="Learning language"
        description="Switch to another language you’re learning, or change the list."
      >
        <ul className="space-y-2">
          {mine.map((other) => {
            const on = other.code === language.code;
            return (
              <li key={other.code}>
                <Link
                  href={`/${other.code}/settings`}
                  replace
                  onClick={close}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "press flex items-center gap-3 rounded-[18px] px-4 py-3.5 transition-colors",
                    on ? "bg-brand-50 ring-1 ring-brand-100" : "bg-soft hover:bg-soft-hover"
                  )}
                >
                  <Flag code={other.code} className="size-8" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16px] font-bold">{other.nameEn}</span>
                    <span lang={other.locale} className="block text-[13px] text-muted">
                      {other.name}
                    </span>
                  </span>
                  {on && (
                    <span aria-hidden className="grid size-5 place-items-center rounded-full bg-brand-500 text-white">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/welcome"
          className="press mt-4 grid h-14 w-full place-items-center rounded-full bg-ink text-[16px] font-bold text-white hover:bg-ink-soft"
        >
          Change languages or level
        </Link>
      </BottomSheet>

      <BottomSheet
        open={sheet === "name"}
        onClose={close}
        title="Your name"
        description="What Lingo calls you on Home and your profile. Saved on this device."
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            saveName();
          }}
          className="space-y-2.5"
        >
          <input
            type="text"
            value={draftName}
            onChange={(event) => setDraftName(event.target.value)}
            maxLength={40}
            autoFocus
            autoComplete="given-name"
            aria-label="Your name"
            placeholder="Your name"
            className="h-14 w-full rounded-[18px] bg-soft px-5 text-[16px] font-semibold outline-none placeholder:font-normal placeholder:text-muted focus:ring-2 focus:ring-brand-200"
          />
          <button type="submit" className="press h-14 w-full rounded-full bg-ink text-[16px] font-bold text-white hover:bg-ink-soft">
            Save
          </button>
        </form>
      </BottomSheet>

      <BottomSheet
        open={sheet === "reset"}
        onClose={close}
        title="Reset all progress?"
        description="This clears your lessons, module tests, streak and practised phrases on this device, in every language. Your languages and settings stay as they are."
      >
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => {
              resetProgress();
              close();
              router.push(`/${language.code}`);
            }}
            className="press h-14 w-full rounded-full bg-bad text-[16px] font-bold text-white"
          >
            Reset progress
          </button>
          <button
            type="button"
            onClick={close}
            className="press h-14 w-full rounded-full bg-soft text-[16px] font-semibold text-ink hover:bg-soft-hover"
          >
            Cancel
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}

/** The Learning language row's contents: what it is for, then flag, name and level. */
function LanguageRow({ language, level }: { language: LanguageConfig; level: string }) {
  return (
    <>
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] font-semibold">Learning language</span>
        <span className="mt-0.5 block text-[13px] text-muted">Used on Home, Learn and Speak.</span>
      </span>
      <span className="flex shrink-0 items-center gap-2 text-[14px] font-semibold">
        <Flag code={language.code} className="size-6" />
        {language.nameEn} <span className="font-normal text-muted">· {level}</span>
      </span>
      <ChevronRight className="size-4 shrink-0 text-muted" />
    </>
  );
}

function Group({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-12">
      <StudyHeading id={id}>{title}</StudyHeading>
      <div className="divide-y divide-line overflow-hidden rounded-[22px] bg-cream">{children}</div>
    </section>
  );
}

/** A row inside a settings group: title and hint, with a control beside or (stacked) under them. */
function Row({ title, hint, children, stacked }: { title: string; hint?: string; children?: ReactNode; stacked?: boolean }) {
  return (
    <div className={cn("px-5 py-4", stacked ? "space-y-3" : "flex items-center justify-between gap-4")}>
      <div className="min-w-0">
        <p className="text-[16px] font-semibold">{title}</p>
        {hint && <p className="mt-0.5 text-[13px] leading-snug text-muted">{hint}</p>}
      </div>
      {children}
    </div>
  );
}

/** iOS-style switch. */
function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300",
        checked ? "bg-brand-500" : "bg-locked"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 size-6 rounded-full bg-white shadow-soft transition-transform duration-300 ease-[var(--ease-out-soft)]",
          checked && "translate-x-5"
        )}
      />
    </button>
  );
}

/** Small segmented control for short option sets. */
function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-full bg-white p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={value === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "h-9 flex-1 rounded-full px-3 text-[14px] font-semibold transition-colors",
            value === option.value ? "bg-ink text-white" : "text-muted hover:text-ink"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Pick who reads aloud. Tapping a character selects it and plays a short
 * hello; the play button previews without choosing; the chevron shows who the
 * voice suits and which device voice stands in when neural voices are off.
 */
function VoicePicker({
  value,
  onChange,
  language,
  canPreview,
  neural,
  deviceReady,
}: {
  value: VoiceId;
  onChange: (voice: VoiceId) => void;
  language: LanguageConfig;
  canPreview: boolean;
  neural: boolean;
  deviceReady: boolean;
}) {
  const [playing, setPlaying] = useState<VoiceId | null>(null);
  const [expanded, setExpanded] = useState<VoiceId | null>(null);

  const preview = (voice: VoiceCharacter) => {
    if (!canPreview) return;
    const intro = INTRO[language.code]?.(voice.name) ?? language.lessons[0]?.phrases[0]?.target ?? voice.name;
    // speak() first: it ends the previous preview, which clears that row's state.
    let ended = false;
    speak(intro, {
      locale: language.locale,
      voice: voice.id,
      onEnd: () => {
        ended = true;
        setPlaying((current) => (current === voice.id ? null : current));
      },
    });
    if (!ended) setPlaying(voice.id);
  };

  /** Which voice on this device stands in — honest when it can't match. */
  const deviceLine = (voice: VoiceCharacter) => {
    if (neural) return "Natural voice — sounds the same on every device.";
    if (!deviceReady) return null;
    const device = deviceVoiceFor(language.locale, voice.id);
    if (!device) return null;
    const region = device.lang.split(/[-_]/)[1];
    const accent = region && !language.locale.endsWith(region) ? ` · ${region} accent` : "";
    return device.matches
      ? `Voice: ${device.name}${accent}`
      : `No ${voice.gender} ${language.nameEn} voice on this device — using ${device.name}`;
  };

  return (
    <ul role="radiogroup" aria-label="Voice" className="divide-y divide-line overflow-hidden rounded-[18px] bg-white ring-1 ring-black/[0.04]">
      {VOICES.map((voice) => {
        const on = value === voice.id;
        const isOpen = expanded === voice.id;
        const isPlaying = playing === voice.id;
        const device = isOpen ? deviceLine(voice) : null;
        return (
          <li key={voice.id}>
            <div className="flex items-center">
              <button
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => {
                  onChange(voice.id);
                  preview(voice);
                }}
                className="flex min-w-0 flex-1 items-center gap-3 py-3 pl-3.5 text-left"
              >
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full font-display text-[15px] font-extrabold",
                    voice.tint
                  )}
                >
                  {voice.name[0]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-bold">{voice.name}</span>
                  <span className="block truncate text-[13px] text-muted">{voice.vibe}</span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full transition-colors",
                    on ? "bg-brand-500 text-white" : "ring-1 ring-locked"
                  )}
                >
                  {on && <Check className="size-3" strokeWidth={3} />}
                </span>
              </button>
              <button
                type="button"
                onClick={() => preview(voice)}
                disabled={!canPreview}
                aria-label={`Hear ${voice.name}`}
                className={cn(
                  "press ml-2 grid size-9 shrink-0 place-items-center rounded-full transition-colors disabled:opacity-40",
                  isPlaying ? "bg-brand-100 text-brand-500" : "bg-soft text-ink hover:bg-soft-hover"
                )}
              >
                {isPlaying ? (
                  <span aria-hidden className="flex h-3 items-end gap-[2px]">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-full w-[3px] origin-bottom animate-[eq_0.9s_ease-in-out_infinite] rounded-full bg-current"
                        style={{ animationDelay: `${i * 0.12}s` }}
                      />
                    ))}
                  </span>
                ) : (
                  <Play className="size-3.5 fill-current" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? null : voice.id)}
                aria-expanded={isOpen}
                aria-label={`${isOpen ? "Hide" : "Show"} details for ${voice.name}`}
                className="grid size-11 shrink-0 place-items-center text-muted transition-colors hover:text-ink"
              >
                <ChevronDown className={cn("size-4 transition-transform duration-300", isOpen && "rotate-180")} />
              </button>
            </div>
            {isOpen && (
              <div className="animate-rise pr-4 pb-3.5 pl-[60px] text-[13px] leading-snug">
                <p className="text-ink-soft">{voice.blurb}</p>
                {device && <p className="mt-1 text-[12px] text-muted">{device}</p>}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

type Platform = "ios" | "android" | "mac" | "windows" | "other";

function platform(): Platform {
  if (typeof navigator === "undefined") return "other";
  const ua = navigator.userAgent;
  // iPadOS reports itself as a Mac, but has touch.
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/.test(ua)) return "android";
  if (/Macintosh/.test(ua)) return "mac";
  if (/Windows/.test(ua)) return "windows";
  return "other";
}

/** Where to download better voices on this device. */
const STEPS: Record<Platform, (language: string) => string[]> = {
  ios: (l) => ["Settings", "Accessibility", "Spoken Content", "Voices", l, "Pick one marked Enhanced or Premium"],
  android: (l) => ["Settings", "Accessibility", "Text-to-speech output", "Speech Services by Google ⚙", "Install voice data", l],
  mac: (l) => ["System Settings", "Accessibility", "Spoken Content", "System voice", "Manage Voices…", l],
  windows: (l) => ["Settings", "Time & language", "Speech", "Add voices", l],
  other: (l) => ["Your device’s speech or text-to-speech settings", `Add a ${l} voice`],
};

/**
 * Shown when phrases are read by the device's own voices: a quiet link that
 * unfolds the steps for installing a better one on this kind of device.
 */
function DeviceVoiceTip({ language, available }: { language: LanguageConfig; available: boolean }) {
  const [open, setOpen] = useState(false);
  const name = language.nameEn;

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="press inline-flex items-center gap-1.5 rounded-full py-1 text-left text-[13px] font-semibold text-ink-soft transition-colors hover:text-ink"
      >
        <Lightbulb className="size-4 shrink-0 text-peach-600" />
        {available ? "Make the voices sound more natural" : `Add a ${name} voice to hear them`}
        <ChevronDown className={cn("size-4 shrink-0 text-muted transition-transform duration-300", open && "rotate-180")} />
      </button>
      {open && (
        <div className="animate-rise mt-2 rounded-[18px] bg-white p-4 ring-1 ring-black/[0.04]">
          <p className="text-[13px] leading-snug text-muted">
            These voices come from your device. Download a better one here:
          </p>
          <ol className="mt-3 space-y-1.5">
            {STEPS[platform()](name).map((step, i) => (
              <li key={step} className="flex items-center gap-3 text-[14px]">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-[12px] font-bold text-brand-600">
                  {i + 1}
                </span>
                <span className="min-w-0">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[12px] leading-snug text-muted">
            Then come back to Lingo — reopen it if the new voice doesn’t show up.
          </p>
        </div>
      )}
    </div>
  );
}
