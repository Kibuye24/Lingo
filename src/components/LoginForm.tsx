"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState, type ReactNode } from "react";
import { Eye, EyeOff, MailCheck } from "lucide-react";
import { FlowShell } from "./Onboarding";
import { signInWithPassword, signUpWithPassword } from "@/lib/auth";

/**
 * The login screen. Email and password, with a quiet link to switch between
 * signing in and creating an account. It opens on "Welcome back" unless the
 * address says `?mode=sign-up`, which is how onboarding hands over a new
 * learner to create their account.
 *
 * On a successful session the AuthGate takes over and routes onward (into the
 * app when languages were already chosen, otherwise to onboarding), so this
 * screen only owns the credential step and its error and confirmation states.
 */
export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [mode, setMode] = useState<"in" | "up">(
    params.get("mode") === "sign-up" ? "up" : "in",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim() || !password) return;
    setBusy(true);
    setError("");

    const result =
      mode === "up"
        ? await signUpWithPassword(email.trim(), password)
        : await signInWithPassword(email.trim(), password);

    setBusy(false);
    if (result.error) {
      setError(result.error);
    } else if (
      mode === "up" &&
      "needsConfirmation" in result &&
      result.needsConfirmation
    ) {
      setConfirm(true);
    }
    // On success with a session, AuthGate redirects; nothing to do here.
  };

  // Back to wherever they came from: the splash, or the end of onboarding.
  const back = () =>
    window.history.length > 1 ? router.back() : router.replace("/start");

  if (confirm) {
    return (
      <FlowShell>
        <div className="animate-rise pt-11">
          <span className="grid size-14 place-items-center rounded-full bg-brand-100 text-brand-500">
            <MailCheck className="size-6" strokeWidth={1.8} />
          </span>
          <h1 className="mt-6 text-[28px] leading-[1.15] font-bold tracking-[-0.03em]">
            Confirm your email
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            We sent a confirmation link to{" "}
            <span className="font-semibold break-all text-ink">{email}</span>.
            Open it, then come back and sign in.
          </p>
          <button
            type="button"
            onClick={() => {
              setConfirm(false);
              setMode("in");
            }}
            className="press mt-8 h-14 w-full rounded-full bg-ink text-[16px] font-bold text-white transition-colors hover:bg-ink-soft"
          >
            Back to sign in
          </button>
        </div>
      </FlowShell>
    );
  }

  const isUp = mode === "up";

  return (
    <FlowShell onBack={back}>
      <div key={mode} className="animate-rise">
        <h1 className="text-[28px] leading-[1.15] font-bold tracking-[-0.03em]">
          {isUp ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          {isUp
            ? "Free to start. Your streak and words stay safe on every device."
            : "Sign in to pick up where you left off."}
        </p>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <Field label="Email">
            {(id) => (
              <input
                id={id}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                inputMode="email"
                className="h-14 min-w-0 flex-1 bg-transparent px-4 text-[16px] outline-none"
              />
            )}
          </Field>

          <Field
            label="Password"
            hint={isUp ? "At least 6 characters" : undefined}
          >
            {(id) => (
              <>
                <input
                  id={id}
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete={isUp ? "new-password" : "current-password"}
                  aria-describedby={isUp ? `${id}-hint` : undefined}
                  className="h-14 min-w-0 flex-1 bg-transparent px-4 text-[16px] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((shown) => !shown)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:text-ink"
                >
                  {showPassword ? (
                    <EyeOff className="size-5" />
                  ) : (
                    <Eye className="size-5" />
                  )}
                </button>
              </>
            )}
          </Field>

          {error && (
            <p
              role="alert"
              className="rounded-[16px] bg-bad-soft px-4 py-3 text-[14px] leading-snug text-bad"
            >
              {error}
            </p>
          )}

          <div className="pt-3">
            <button
              type="submit"
              disabled={busy}
              className="press h-14 w-full rounded-full bg-ink text-[16px] font-bold text-white transition-colors hover:bg-ink-soft disabled:opacity-40"
            >
              {busy
                ? isUp
                  ? "Creating your account…"
                  : "Signing in…"
                : isUp
                  ? "Create account"
                  : "Sign in"}
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-[14px] text-muted">
          {isUp ? "Already have an account? " : "New to Lingo? "}
          <button
            type="button"
            onClick={() => {
              setMode(isUp ? "in" : "up");
              setError("");
            }}
            className="font-semibold text-ink underline-offset-4 hover:underline"
          >
            {isUp ? "Sign in" : "Create an account"}
          </button>
        </p>
      </div>
    </FlowShell>
  );
}

/** A labelled soft field; the children draw the input (and any trailing button) inside it. */
function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[14px] font-semibold">
        {label}
      </label>
      <div className="flex items-center rounded-[16px] bg-soft pr-2 transition-shadow focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-300">
        {children(id)}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-[13px] text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
