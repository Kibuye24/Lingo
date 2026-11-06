/**
 * Mock account — UI only for now. "Signed in" just means this device has been through sign up
 * or sign in; nothing is sent anywhere. Real auth plugs in here (signUp / signIn / signOut).
 */
export interface Account {
  name: string
  email: string
  /** How they signed in */
  provider: 'email' | 'apple' | 'google'
}

/** Kept from the first splash build so existing devices stay signed in. */
const WELCOMED_KEY = 'lingo.welcomed'
const ACCOUNT_KEY = 'lingo.account.v1'
/** Answers from onboarding (reason, starting point) — saved for personalising later. */
const ONBOARDING_KEY = 'lingo.onboarding.v1'

export const isSignedIn = () => {
  try {
    return localStorage.getItem(WELCOMED_KEY) === '1'
  } catch {
    return true
  }
}

export function getAccount(): Account | null {
  try {
    const raw = localStorage.getItem(ACCOUNT_KEY)
    return raw ? (JSON.parse(raw) as Account) : null
  } catch {
    return null
  }
}

export function signIn(account: Account) {
  try {
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account))
    localStorage.setItem(WELCOMED_KEY, '1')
  } catch {
    /* storage unavailable — the app still works for this visit */
  }
}

/** Signs out on this device. Learning progress stays (it lives on the device until accounts sync). */
export function signOut() {
  try {
    localStorage.removeItem(ACCOUNT_KEY)
    localStorage.removeItem(WELCOMED_KEY)
  } catch {
    /* ignore */
  }
}

export interface OnboardingAnswers {
  reasons?: string[]
  start?: string
}

export function saveOnboarding(answers: OnboardingAnswers) {
  try {
    localStorage.setItem(ONBOARDING_KEY, JSON.stringify(answers))
  } catch {
    /* ignore */
  }
}
