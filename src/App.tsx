import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { HomePage } from '@/pages/home/HomePage'
import { LearnPage } from '@/pages/learn/LearnPage'
import { ModulePage } from '@/pages/learn/ModulePage'
import { StudyPage } from '@/pages/learn/StudyPage'
import { VocabularyPage } from '@/pages/vocabulary/VocabularyPage'
import { ThemePage } from '@/pages/vocabulary/ThemePage'
import { LessonPage } from '@/pages/lesson/LessonPage'
import { SpeakPage } from '@/pages/speak/SpeakPage'
import { ComingSoon } from '@/pages/ComingSoon'
import { ProfilePage } from '@/pages/profile/ProfilePage'
import { SettingsPage } from '@/pages/settings/SettingsPage'
import { NotFound } from '@/pages/NotFound'
import { SplashPage } from '@/pages/welcome/SplashPage'
import { OnboardingPage } from '@/pages/welcome/OnboardingPage'
import { AuthPage } from '@/pages/welcome/AuthPage'
import { LearnerProvider } from '@/state/learner'

/** Old /learn/:lang/unit/:n links land on the module page. */
function UnitRedirect() {
  const { lang, n } = useParams()
  return <Navigate to={`/learn/${lang}/module/${n}`} replace />
}

export default function App() {
  return (
    <LearnerProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<HomePage />} />
            <Route path="learn" element={<LearnPage />} />
            {/* Old draft links now land on Home */}
            <Route path="learn-draft" element={<Navigate to="/" replace />} />
            <Route path="learn-draft-2" element={<Navigate to="/" replace />} />
            <Route path="learn/:lang/module/:n" element={<ModulePage />} />
            {/* Old level/unit pages were replaced by Learn and the module page */}
            <Route path="learn/:lang/level/:level" element={<Navigate to="/learn" replace />} />
            {/* Themed vocabulary (static segment outranks the generic study route) */}
            <Route path="learn/:lang/study/vocabulary" element={<VocabularyPage />} />
            <Route path="learn/:lang/vocabulary/:theme" element={<ThemePage />} />
            <Route path="learn/:lang/study/:kind" element={<StudyPage />} />
            <Route path="learn/:lang/units" element={<Navigate to="/learn" replace />} />
            <Route path="learn/:lang/unit/:n" element={<UnitRedirect />} />
            <Route path="speak" element={<SpeakPage />} />
            <Route path="explore" element={<ComingSoon title="Explore" blurb="Places, food and culture — with the phrases to go with them." />} />
            <Route path="chat" element={<ComingSoon title="Chat with Lingo" blurb="A friendly AI tutor for real conversations, with gentle corrections and translations." />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="help" element={<ComingSoon title="Help & support" blurb="Answers to common questions and a way to reach us." />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          {/* First-launch splash */}
          <Route path="welcome" element={<SplashPage />} />
          <Route path="onboarding" element={<OnboardingPage />} />
          <Route path="sign-up" element={<AuthPage mode="sign-up" key="up" />} />
          <Route path="sign-in" element={<AuthPage mode="sign-in" key="in" />} />
          {/* Full-screen, distraction-free lesson player */}
          <Route path="lesson/:id" element={<LessonPage />} />
        </Routes>
      </BrowserRouter>
    </LearnerProvider>
  )
}
