import { useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { LANGUAGES, type LanguageCode } from '@/data/languages'
import { currentLevel } from '@/lib/progress'
import { useSettings, type Settings } from '@/lib/settings'
import { getAccount, signOut } from '@/lib/account'
import { useSpeech } from '@/lib/speech'
import { DeviceVoiceTip, VoicePicker } from '@/components/learning/VoicePicker'
import { useLearner } from '@/state/learner'
import { cn } from '@/lib/cn'
import { Flag } from '@/components/ui/Flag'
import { BottomSheet } from '@/components/ui/BottomSheet'
import { JourneySheet } from '@/components/learning/JourneySheet'
import { StudyHeading, StudyShell, StudyTitle } from '@/components/brand/StudyShell'

/** iOS-style switch. */
function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn('relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300', checked ? 'bg-brand-500' : 'bg-[#DDD9D3]')}
    >
      <span className={cn('absolute top-0.5 left-0.5 size-6 rounded-full bg-white shadow-soft transition-transform duration-300 ease-[var(--ease-out-soft)]', checked && 'translate-x-5')} />
    </button>
  )
}

/** Small segmented control for short option sets. */
function Segmented<T extends string | number>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-full bg-white p-1">
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn('h-9 flex-1 rounded-full px-3 text-[14px] font-semibold transition-colors', value === o.value ? 'bg-ink text-white' : 'text-muted hover:text-ink')}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

/** A row inside a settings group. */
function Row({ title, hint, children, stacked }: { title: string; hint?: string; children?: ReactNode; stacked?: boolean }) {
  return (
    <div className={cn('px-5 py-4', stacked ? 'space-y-3' : 'flex items-center justify-between gap-4')}>
      <div className="min-w-0">
        <p className="text-[16px] font-semibold">{title}</p>
        {hint && <p className="mt-0.5 text-[13px] leading-snug text-muted">{hint}</p>}
      </div>
      {children}
    </div>
  )
}

function Group({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-12">
      <StudyHeading id={id}>{title}</StudyHeading>
      <div className="divide-y divide-[#EEE9E3] overflow-hidden rounded-[22px] bg-[#FBF7F4]">{children}</div>
    </section>
  )
}

export function SettingsPage() {
  const navigate = useNavigate()
  const { settings, update } = useSettings()
  const { state, isEnrolled, enroll, setActiveLanguage, reset } = useLearner()
  const [langOpen, setLangOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const account = getAccount()
  const [permission, setPermission] = useState<NotificationPermission | 'unsupported'>(() =>
    typeof Notification === 'undefined' ? 'unsupported' : Notification.permission,
  )

  const lang = state.activeLanguage
  const voiceLang = lang ?? 'fr'
  const voiceReady = useSpeech(LANGUAGES[voiceLang].locale).available
  const chooseLanguage = (code: LanguageCode) => {
    if (!isEnrolled(code)) enroll([code])
    setActiveLanguage(code)
    setLangOpen(false)
  }

  const setReminder = async (on: boolean) => {
    update({ reminder: { ...settings.reminder, on } })
    // Ask the browser for permission so reminders can be delivered once they're connected.
    if (on && typeof Notification !== 'undefined' && Notification.permission === 'default') {
      setPermission(await Notification.requestPermission())
    }
  }

  const goalOptions: { value: Settings['dailyGoal']; label: string }[] = [5, 10, 15, 20].map((v) => ({ value: v as Settings['dailyGoal'], label: `${v} min` }))

  return (
    <StudyShell label="Settings">
      <StudyTitle context="Lingo" title="Settings" blurb="Make Lingo fit the way you learn." />

      <Group id="s-learning" title="Learning">
        <Row title="Daily goal" hint="How long you’d like to practise each day." stacked>
          <Segmented label="Daily goal" value={settings.dailyGoal} options={goalOptions} onChange={(v) => update({ dailyGoal: v })} />
        </Row>
        <button type="button" onClick={() => setLangOpen(true)} className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F5F2EE]">
          <span className="min-w-0 flex-1">
            <span className="block text-[16px] font-semibold">Learning language</span>
            <span className="mt-0.5 block text-[13px] text-muted">Used on Home, Learn and Speak.</span>
          </span>
          {lang ? (
            <span className="flex items-center gap-2 text-[14px] font-semibold">
              <Flag code={lang} className="size-6" />
              {LANGUAGES[lang].name} <span className="font-normal text-muted">· {currentLevel(lang, state.languages[lang]?.completedLessons ?? [])}</span>
            </span>
          ) : (
            <span className="text-[14px] text-muted">Choose</span>
          )}
          <ChevronRight className="size-4 text-muted" />
        </button>
      </Group>

      <Group id="s-audio" title="Audio">
        <Row
          title="Voice"
          hint={voiceReady ? 'Who reads phrases out loud. Tap one to hear them.' : 'Who reads phrases out loud.'}
          stacked
        >
          <VoicePicker value={settings.voice} onChange={(v) => update({ voice: v })} lang={voiceLang} available={voiceReady} />
          <DeviceVoiceTip lang={voiceLang} available={voiceReady} />
        </Row>
        <Row title="Auto-play pronunciation" hint="Hear each new phrase as soon as it appears in a lesson.">
          <Toggle label="Auto-play pronunciation" checked={settings.autoplay} onChange={(v) => update({ autoplay: v })} />
        </Row>
        <Row title="Audio speed" hint="Slower helps you catch new sounds; faster gets you ready for real conversation." stacked>
          <Segmented
            label="Audio speed"
            value={settings.audioSpeed}
            options={[
              { value: 'slower', label: 'Slower' },
              { value: 'normal', label: 'Normal' },
              { value: 'faster', label: 'Faster' },
            ]}
            onChange={(v) => update({ audioSpeed: v })}
          />
        </Row>
      </Group>

      <Group id="s-reminders" title="Reminders">
        <Row title="Daily reminder" hint="A gentle nudge to practise out loud.">
          <Toggle label="Daily reminder" checked={settings.reminder.on} onChange={setReminder} />
        </Row>
        {settings.reminder.on && (
          <Row title="Remind me at" hint={permission === 'denied' ? 'Notifications are blocked in your browser settings.' : permission === 'unsupported' ? 'This browser doesn’t support notifications.' : undefined}>
            <input
              type="time"
              value={settings.reminder.time}
              onChange={(e) => update({ reminder: { ...settings.reminder, time: e.target.value } })}
              className="h-10 rounded-full bg-white px-4 text-[15px] font-semibold outline-none focus:ring-2 focus:ring-brand-200"
            />
          </Row>
        )}
      </Group>

      <Group id="s-account" title="Account">
        <Link to="/profile" className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-[#F5F2EE]">
          <span className="flex-1 text-[16px] font-semibold">Name</span>
          <span className="text-[14px] text-muted">{state.name || 'Not set'}</span>
          <ChevronRight className="size-4 text-muted" />
        </Link>
        <button type="button" onClick={() => setResetOpen(true)} className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F5F2EE]">
          <span className="min-w-0 flex-1">
            <span className="block text-[16px] font-semibold">Reset progress</span>
            <span className="mt-0.5 block text-[13px] text-muted">Start over on this device.</span>
          </span>
          <ChevronRight className="size-4 text-muted" />
        </button>
        <div className="px-5 py-4">
          {account?.email && <p className="mb-2 text-[13px] text-muted">Signed in as {account.email}</p>}
          <button
            type="button"
            onClick={() => {
              signOut()
              navigate('/welcome', { replace: true })
            }}
            className="text-[16px] font-semibold text-[#C4282D]"
          >
            Sign out
          </button>
        </div>
      </Group>

      <Group id="s-about" title="About">
        <Link to="/help" className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-[#F5F2EE]">
          <span className="flex-1 text-[16px] font-semibold">Help & support</span>
          <ChevronRight className="size-4 text-muted" />
        </Link>
        <div className="flex items-center justify-between px-5 py-4">
          <span className="text-[16px] font-semibold">Version</span>
          <span className="text-[14px] text-muted">0.1</span>
        </div>
      </Group>

      <JourneySheet open={langOpen} onClose={() => setLangOpen(false)} lang={lang ?? 'fr'} onLanguage={chooseLanguage} />

      <BottomSheet open={resetOpen} onClose={() => setResetOpen(false)} title="Reset all progress?" description="This clears your lessons, streak, word bank and languages on this device. Your settings stay as they are.">
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => {
              reset()
              setResetOpen(false)
              navigate('/')
            }}
            className="press h-14 w-full rounded-full bg-[#C4282D] text-[16px] font-bold text-white"
          >
            Reset progress
          </button>
          <button type="button" onClick={() => setResetOpen(false)} className="press h-14 w-full rounded-full bg-[#F5F4F1] text-[16px] font-semibold text-ink hover:bg-[#EEECE8]">
            Cancel
          </button>
        </div>
      </BottomSheet>
    </StudyShell>
  )
}
