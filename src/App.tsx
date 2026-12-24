/*
 * All the screens in the app and their web addresses.
 * Add a new screen by adding a <Route> below.
 */
import { HashRouter, Navigate, Route, Routes } from 'react-router';
import { Toaster } from '@/components/ui/sonner';
import { AppStateProvider } from '@/state/AppState';
import { AppShell } from '@/layout/AppShell';
import { ScrollToTop } from '@/layout/ScrollToTop';
import { Today } from '@/screens/Today';
import { Classes } from '@/screens/Classes';
import { Meals } from '@/screens/Meals';
import { Account } from '@/screens/Account';
import { ManageSubscription } from '@/cancellation-flow/ManageSubscription';
import { PauseSubscription } from '@/cancellation-flow/PauseSubscription';
import { CancelStepPage } from '@/cancellation-flow/CancelStepPage';
import { OutcomePage } from '@/cancellation-flow/OutcomePage';
import { OnboardingLayout } from '@/onboarding/OnboardingLayout';
import { Welcome } from '@/onboarding/Welcome';
import { SignUpEmail } from '@/onboarding/SignUpEmail';
import { ChoosePlan } from '@/onboarding/ChoosePlan';
import { Payment } from '@/onboarding/Payment';
import { SetupQuiz } from '@/onboarding/SetupQuiz';
import { ClassPlayer } from '@/engagement/ClassPlayer';
import { ClassComplete } from '@/engagement/ClassComplete';
import { CoachingPage } from '@/coaching/CoachingPage';

export default function App() {
  return (
    // HashRouter keeps addresses like /#/account working on any free host, with no extra setup.
    <HashRouter>
      <AppStateProvider>
        <ScrollToTop />
        <Routes>
          {/* Sign-up and the free trial (Vertical 1). No tabs: the user isn't a member yet. */}
          <Route path="welcome" element={<OnboardingLayout />}>
            <Route index element={<Welcome />} />
            <Route path="email" element={<SignUpEmail />} />
            <Route path="plan" element={<ChoosePlan />} />
            <Route path="payment" element={<Payment />} />
            <Route path="setup/:number" element={<SetupQuiz />} />
          </Route>

          <Route element={<AppShell />}>
            <Route index element={<Today />} />
            <Route path="classes" element={<Classes />} />
            <Route path="classes/:classId" element={<ClassPlayer />} />
            <Route path="classes/:classId/done" element={<ClassComplete />} />
            <Route path="meals" element={<Meals />} />
            <Route path="account" element={<Account />} />
            {/* Coaching (Vertical 3): only reachable from Account */}
            <Route path="account/coaching" element={<CoachingPage />} />
            <Route path="coach" element={<Navigate to="/account/coaching" replace />} />

            {/* The subscription / cancellation flow */}
            <Route path="account/subscription" element={<ManageSubscription />} />
            <Route path="account/subscription/pause" element={<PauseSubscription />} />
            <Route path="account/subscription/cancel/:stepId" element={<CancelStepPage />} />
            <Route path="account/subscription/done/:outcome" element={<OutcomePage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
        <Toaster position="top-center" />
      </AppStateProvider>
    </HashRouter>
  );
}
