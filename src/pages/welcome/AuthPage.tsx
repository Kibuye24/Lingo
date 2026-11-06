import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useLearner } from '@/state/learner'
import { signIn, type Account } from '@/lib/account'
import { cn } from '@/lib/cn'
import { FlowShell, FlowTitle, PrimaryButton } from './FlowShell'

type Mode = 'sign-up' | 'sign-in'

/**
 * Sign up / sign in — UI only. Any valid-looking details "work": nothing is sent anywhere,
 * the account is just remembered on this device (see lib/account).
 */
export function AuthPage({ mode }: { mode: Mode }) {
  const navigate = useNavigate()
  const { state, updateProfile, reset } = useLearner()
  const isUp = mode === 'sign-up'

  const [name, setName] = useState(isUp ? '' : state.name)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({})
  const [busy, setBusy] = useState(false)
  const [resetNote, setResetNote] = useState(false)

  const done = (account: Account) => {
    signIn(account)
    // A new account starts fresh — no languages or progress carried over from whoever used this device
    if (isUp) reset()
    if (account.name) updateProfile({ name: account.name })
    // New accounts go through the quick setup; returning ones go home (unless they never picked a language)
    navigate(isUp || !state.activeLanguage ? '/onboarding' : '/', { replace: true })
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (isUp && !name.trim()) next.name = 'Add your first name'
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = 'Enter a valid email address'
    if (isUp ? password.length < 8 : !password) next.password = isUp ? 'Use at least 8 characters' : 'Enter your password'
    setErrors(next)
    if (Object.keys(next).length) return
    setBusy(true)
    // Feels like a real request; swap for the auth call later
    setTimeout(() => done({ name: name.trim() || state.name, email: email.trim(), provider: 'email' }), 650)
  }

  const social = (provider: 'apple' | 'google') => done({ name: isUp ? '' : state.name, email: '', provider })


  return (
    <FlowShell onBack={() => (window.history.length > 1 ? navigate(-1) : navigate('/welcome'))}>
      <div className="animate-rise">
        <FlowTitle
          title={isUp ? 'Create your account' : 'Welcome back'}
          hint={isUp ? 'Free to start. Your streak and words stay safe on every device.' : 'Sign in to pick up where you left off.'}
        />

        <div className="mt-8 space-y-2.5">
          <SocialButton provider="apple" onClick={() => social('apple')} />
          <SocialButton provider="google" onClick={() => social('google')} />
        </div>

        <div className="my-7 flex items-center gap-4 text-[13px] text-muted">
          <span className="h-px flex-1 bg-[#EEECE8]" />
          or with email
          <span className="h-px flex-1 bg-[#EEECE8]" />
        </div>

        <form onSubmit={submit} noValidate className="space-y-4">
          {isUp && <Field label="First name" value={name} onChange={setName} autoComplete="given-name" error={errors.name} />}
          <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" inputMode="email" error={errors.email} />
          <Field
            label="Password"
            type={showPw ? 'text' : 'password'}
            value={password}
            onChange={setPassword}
            autoComplete={isUp ? 'new-password' : 'current-password'}
            error={errors.password}
            hint={isUp && !errors.password ? 'At least 8 characters' : undefined}
            trailing={
              <button type="button" onClick={() => setShowPw((v) => !v)} aria-label={showPw ? 'Hide password' : 'Show password'} className="grid size-10 place-items-center rounded-full text-muted hover:text-ink">
                {showPw ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
            }
          />

          {!isUp && (
            <div>
              <button type="button" onClick={() => setResetNote(true)} className="text-[14px] font-semibold text-brand-600 hover:text-brand-700">
                Forgot password?
              </button>
              {resetNote && <p className="mt-1 animate-rise text-[13px] text-muted">Password reset isn’t connected yet — coming soon.</p>}
            </div>
          )}

          <div className="pt-3">
            <PrimaryButton type="submit" disabled={busy}>
              {busy ? (isUp ? 'Creating your account…' : 'Signing in…') : isUp ? 'Create account' : 'Sign in'}
            </PrimaryButton>
          </div>
        </form>

        {isUp && (
          <p className="mt-4 text-center text-[12px] leading-relaxed text-muted">
            By continuing you agree to Lingo’s Terms and Privacy Policy.
          </p>
        )}

        <p className="mt-8 pb-[max(env(safe-area-inset-bottom),24px)] text-center text-[14px] text-muted">
          {isUp ? 'Already have an account? ' : 'New to Lingo? '}
          <Link to={isUp ? '/sign-in' : '/sign-up'} replace className="font-semibold text-ink underline-offset-4 hover:underline">
            {isUp ? 'Sign in' : 'Create an account'}
          </Link>
        </p>
      </div>
    </FlowShell>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  autoComplete,
  inputMode,
  error,
  hint,
  trailing,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  autoComplete?: string
  inputMode?: 'email' | 'text'
  error?: string
  hint?: string
  trailing?: ReactNode
}) {
  const id = useId()
  const note = error ?? hint
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[14px] font-semibold">
        {label}
      </label>
      <div
        className={cn(
          'flex items-center rounded-[16px] bg-[#F5F4F1] pr-2 transition-shadow focus-within:bg-white focus-within:ring-2',
          error ? 'ring-2 ring-[#F3A29E] focus-within:ring-[#F3A29E]' : 'focus-within:ring-brand-300',
        )}
      >
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          inputMode={inputMode}
          aria-invalid={!!error}
          aria-describedby={note ? `${id}-note` : undefined}
          className="h-14 min-w-0 flex-1 bg-transparent px-4 text-[16px] outline-none"
        />
        {trailing}
      </div>
      {note && (
        <p id={`${id}-note`} className={cn('mt-1.5 text-[13px]', error ? 'text-[#C4282D]' : 'text-muted')}>
          {note}
        </p>
      )}
    </div>
  )
}

function SocialButton({ provider, onClick }: { provider: 'apple' | 'google'; onClick: () => void }) {
  const apple = provider === 'apple'
  return (
    <button
      type="button"
      onClick={onClick}
      className="press flex h-14 w-full items-center justify-center gap-3 rounded-full bg-[#F5F4F1] text-[16px] font-semibold text-ink transition-colors hover:bg-[#EEECE8]"
    >
      {apple ? (
        <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
          <path d="M16.37 12.73c-.02-2.25 1.84-3.33 1.92-3.38-1.05-1.53-2.68-1.74-3.26-1.76-1.39-.14-2.71.82-3.42.82-.7 0-1.79-.8-2.94-.78-1.51.02-2.91.88-3.69 2.24-1.57 2.73-.4 6.77 1.13 8.98.75 1.08 1.64 2.3 2.81 2.25 1.13-.05 1.55-.73 2.92-.73 1.36 0 1.75.73 2.94.71 1.21-.02 1.98-1.1 2.72-2.19.86-1.25 1.21-2.47 1.23-2.53-.03-.01-2.36-.91-2.36-3.63ZM14.13 6.12c.62-.75 1.04-1.8.93-2.84-.9.04-1.98.6-2.62 1.35-.58.66-1.08 1.73-.94 2.75 1 .08 2.01-.51 2.63-1.26Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden className="size-5">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.24 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
          <path fill="#FBBC05" d="M5.84 14.11A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.11V7.05H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.95l3.66-2.84Z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z" />
        </svg>
      )}
      Continue with {apple ? 'Apple' : 'Google'}
    </button>
  )
}
